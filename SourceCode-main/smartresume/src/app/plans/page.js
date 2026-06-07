"use client";
import React, { useState, useContext, useEffect } from "react";
import styles from "./Plans.module.css";
import Faq from "../components/Faq/Faq";
import { IoMdCheckboxOutline } from "react-icons/io";
import { MdClose } from "react-icons/md";
import axios from "axios";
import API_URL from "../config";
import { UserContext } from "../context/UserContext";

const Plans = () => {
  const { user } = useContext(UserContext);
  const [showModal, setShowModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    collegeName: "",
    universityName: "",
    address: "",
    state: "",
    district: "",
    password: "",
    confirmPassword: "",
    noOfStudents: 0,
  });
  const [paymentData, setPaymentData] = useState({
    transactionId: "",
    plan: "",
    amount: 0,
    noOfResume: 0,
  });
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [collegeId, setCollegeId] = useState("");

  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const res = await fetch(`${API_URL}/api/subscription`);
      if (!res.ok) throw new Error("Failed to fetch subscriptions");
      const data = await res.json();
      setSubscriptions(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleBuyNow = (plan) => {
    if (plan.planType === "college") {
      setSelectedPlan(plan);
      setPaymentData({
        ...paymentData,
        plan: plan.planName,
        amount: plan.amount,
        noOfResume: plan.noOfResumes,
      });
      setShowModal(true);
    } else if (plan.planType === "individual") {
      if (!user) {
        alert("Please login to proceed with payment.");
        return;
      }
      setSelectedPlan(plan);
      setPaymentData({
        ...paymentData,
        plan: plan.planName,
        amount: plan.amount,
        noOfResume: plan.noOfResumes,
        individualId: user.id,
      });
      openRazorpayCheckout(plan, user.id);
    } else {
      alert("Please contact us!");
    }
  };

  const openRazorpayCheckout = (plan, individualId) => {
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
      amount: plan.amount * 100,
      currency: "INR",
      name: "Resume Service",
      description: `${plan.title} Plan`,
      handler: async function (response) {
        const { razorpay_payment_id } = response;
        try {
          await axios.post(`${API_URL}/api/payment`, {
            transactionId: razorpay_payment_id,
            plan: plan.planName,
            amount: plan.amount,
            noOfResume: plan.noOfResumes,
            paymentStatus: "completed",
            individualId,
          });
          alert(
            "Payment successful! Thank you for your payment. Our team will contact you shortly for further assistance."
          );
        } catch (error) {
          alert("Payment was successful but saving failed. Contact support.");
        }
      },
      prefill: {
        name: user.name,
        email: user.email,
        contact: user.phone,
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({
      ...paymentData,
      [name]: value,
    });
  };

  const handleNext = async () => {
    if (currentStep === 1) {
      if (
        !formData.name ||
        !formData.email ||
        !formData.phone ||
        !formData.collegeName ||
        !formData.universityName ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        alert("Please fill all required fields");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Password not matched!");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
        amount: selectedPlan.amount * selectedPlan.noOfResumes * 100,
        currency: "INR",
        name: "Resume Service",
        description: `${selectedPlan.title} Plan`,
        handler: async function (response) {
          const { razorpay_payment_id } = response;

          try {
            const collegeResponse = await axios.post(
              `${API_URL}/api/college/register`,
              {
                ...formData,
              }
            );

            const collegeId = collegeResponse.data.college.id;

            await axios.post(`${API_URL}/api/payment`, {
              transactionId: razorpay_payment_id,
              plan: selectedPlan.planName,
              amount: selectedPlan.amount,
              noOfResume: selectedPlan.noOfResumes,
              paymentStatus: "completed",
              collegeId: collegeId,
            });

            setRegistrationSuccess(true);
            setCurrentStep(3);
          } catch (error) {
            alert("Something went wrong. Please contact support.");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentStep(1);
    setFormData({
      name: "",
      email: "",
      phone: "",
      collegeName: "",
      universityName: "",
      address: "",
      state: "",
      district: "",
      password: "",
      confirmPassword: "",
      noOfStudents: 0,
    });
    setPaymentData({
      transactionId: "",
      plan: selectedPlan?.planName || "",
      amount: selectedPlan?.amount || 0,
      noOfResume: selectedPlan?.noOfResumes || 0,
    });
    setRegistrationSuccess(false);
    setCollegeId("");
  };

  return (
    <div className={styles.plansContainer}>
      <div className={styles.plansOptionsContainer}>
        <h1>Pick the perfect pricing plan</h1>
        <div className={styles.plansOptions}>
          {subscriptions?.map((plan, index) => (
            <div key={index} className={styles.planDiv}>
              <h2 className={styles.planTitle}>{plan?.planName}</h2>
              <div className={styles.planPrice}>
                <span
                  className={styles?.price}
                  style={
                    plan.amount === "Price Negotiable"
                      ? { fontSize: "26px", fontWeight: "550" }
                      : {}
                  }
                >
                  ₹{plan.amount}
                  {plan.amount !== "Price Negotiable" && <span>only</span>}
                </span>
              </div>
              <ul className={styles.planFeatures}>
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <IoMdCheckboxOutline />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className={styles.buyButtonContainer}>
                <button
                  className={styles.buyButton}
                  onClick={() => handleBuyNow(plan)}
                >
                  BUY NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Faq />

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <button className={styles.closeButton} onClick={handleCloseModal}>
              <MdClose size={24} />
            </button>

            <h2>{selectedPlan?.title} Plan Registration</h2>

            <div className={styles.stepsIndicator}>
              <div
                className={`${styles.step} ${
                  currentStep >= 1 ? styles.active : ""
                }`}
              >
                <span>1</span>
                <p>College Details</p>
              </div>
              <div
                className={`${styles.step} ${
                  currentStep >= 2 ? styles.active : ""
                }`}
              >
                <span>2</span>
                <p>Payment</p>
              </div>
              <div
                className={`${styles.step} ${
                  currentStep >= 3 ? styles.active : ""
                }`}
              >
                <span>3</span>
                <p>Confirmation</p>
              </div>
            </div>

            {currentStep === 1 && (
              <div className={styles.formStep}>
                <h3>College Information</h3>
                <div className={styles.formGrid}>
                  <div className={styles.formGroupDiv}>
                    <div className={styles.formGroup}>
                      <label>Contact Person Name*</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Email*</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroupDiv}>
                    <div className={styles.formGroup}>
                      <label>Phone*</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Number of Students</label>
                      <input
                        type="number"
                        name="noOfStudents"
                        value={formData.noOfStudents}
                        onChange={handleInputChange}
                        min="0"
                      />
                    </div>
                  </div>

                  <div className={styles.formGroupDiv}>
                    <div className={styles.formGroup}>
                      <label>College Name*</label>
                      <input
                        type="text"
                        name="collegeName"
                        value={formData.collegeName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>University Name*</label>
                      <input
                        type="text"
                        name="universityName"
                        value={formData.universityName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className={styles.formGroupDiv}>
                    <div className={styles.formGroup}>
                      <label>District</label>
                      <input
                        type="text"
                        name="district"
                        value={formData.district}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className={styles.formGroupDiv}>
                    <div className={styles.formGroup}>
                      <label>Password*</label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Confirm Password*</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* {currentStep === 2 && (
              <div className={styles.formStep}>
                <h3>Payment Information</h3>
                <div className={styles.paymentSummary}>
                  <p>
                    <strong>Plan:</strong> {selectedPlan?.planName}
                  </p>
                  <p>
                    <strong>Amount:</strong> ₹{selectedPlan?.amount}
                  </p>
                  <p>
                    <strong>Number of Resumes:</strong>{" "}
                    {selectedPlan?.noOfResumes}
                  </p>
                </div>
                <div className={styles.formGroup}>
                  <label>Transaction ID*</label>
                  <input
                    type="text"
                    name="transactionId"
                    value={paymentData.transactionId}
                    onChange={handlePaymentChange}
                    required
                    placeholder="Enter your payment transaction ID"
                  />
                </div>
                <p className={styles.paymentNote}>
                  Note: After successful payment, please enter the transaction
                  ID above. We will verify the payment and activate your
                  account.
                </p>
              </div>
            )} */}

            {currentStep === 3 && (
              <div className={styles.confirmationStep}>
                <div className={styles.successIcon}>✓</div>
                <h3>Registration Successful!</h3>
                <p>Thank you for registering with us.</p>
                <p>Our team will contact you shortly for further assistance.</p>
              </div>
            )}

            <div className={styles.modalActions}>
              {currentStep < 3 && (
                <button
                  className={styles.nextButton}
                  onClick={handleNext}
                  disabled={loading}
                >
                  {loading
                    ? "Processing..."
                    : currentStep === 1
                    ? "Register & Proceed to Payment"
                    : "Complete Payment"}
                </button>
              )}
              {currentStep === 3 && (
                <button
                  className={styles.finishButton}
                  onClick={handleCloseModal}
                >
                  Finish
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Plans;
