"use client";
import React, { useRef, useEffect, useState, useContext } from "react";
import styles from "./Home.module.css";
import { FaChevronRight } from "react-icons/fa";
import { PiShieldCheck } from "react-icons/pi";
import { BsCheck2Circle } from "react-icons/bs";
import { RiArrowLeftWideFill, RiArrowRightWideFill } from "react-icons/ri";
import { FaStar } from "react-icons/fa";
import { BsBoxArrowRight } from "react-icons/bs";
import { LuBadgeDollarSign } from "react-icons/lu";
import { useRouter } from "next/navigation";
import Faq from "../components/Faq/Faq";
import { FiUser, FiPhone, FiMail, FiUpload } from "react-icons/fi";
import { UserContext } from "../context/UserContext";
import { FaCaretRight } from "react-icons/fa6";
import API_URL from "../config";

const HomePage = () => {
  const { login, user } = useContext(UserContext);
  const router = useRouter();
  const subtitleRef = useRef(null);
  const sectionRef = useRef(null);
  const robotRef = useRef(null);
  const resumeRef = useRef(null);
  const matterRef = useRef(null);
  const matter2Ref = useRef(null);
  const chooseRef = useRef(null);
  const downloadRef = useRef(null);
  const downloadRef2 = useRef(null);
  const whyRef1 = useRef(null);
  const whyRef2 = useRef(null);
  const whyRef3 = useRef(null);
  const whyRef4 = useRef(null);
  const whyRef5 = useRef(null);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [robotVisible, setRobotVisible] = useState(false);
  const [resumeVisible, setResumeVisible] = useState(false);
  const [matterVisible, setMatterVisible] = useState(false);
  const [matter2Visible, setMatter2Visible] = useState(false);
  const [chooseVisible, setChooseVisible] = useState(false);
  const [downloadVisible, setDownloadVisible] = useState(false);
  const [downloadVisible2, setDownloadVisible2] = useState(false);
  const [whyVisible1, setWhy1Visible] = useState(false);
  const [whyVisible2, setWhy2Visible] = useState(false);
  const [whyVisible3, setWhy3Visible] = useState(false);
  const [whyVisible4, setWhy4Visible] = useState(false);
  const [whyVisible5, setWhy5Visible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // For subtitle
      if (subtitleRef.current) {
        const subtitleTop = subtitleRef.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !subtitleVisible) {
          setSubtitleVisible(true);
        }
      }

      // For content section
      if (sectionRef.current) {
        const sectionTop = sectionRef.current.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 200 && !sectionVisible) {
          setSectionVisible(true);
        }
      }

      // For robot section
      if (robotRef.current) {
        const robotTop = robotRef.current.getBoundingClientRect().top;
        if (robotTop < window.innerHeight - 200 && !robotVisible) {
          setRobotVisible(true);
        }
      }

      // For resume section
      if (resumeRef.current) {
        const resumeTop = resumeRef.current.getBoundingClientRect().top;
        if (resumeTop < window.innerHeight - 200 && !resumeVisible) {
          setResumeVisible(true);
        }
      }

      if (matterRef.current) {
        const subtitleTop = matterRef.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !matterVisible) {
          setMatterVisible(true);
        }
      }
      if (matter2Ref.current) {
        const subtitleTop = matter2Ref.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !matter2Visible) {
          setMatter2Visible(true);
        }
      }
      if (downloadRef.current) {
        const subtitleTop = downloadRef.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !downloadVisible) {
          setDownloadVisible(true);
        }
      }
      if (downloadRef2.current) {
        const subtitleTop = downloadRef2.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !downloadVisible2) {
          setDownloadVisible2(true);
        }
      }
      if (chooseRef.current) {
        const subtitleTop = chooseRef.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !chooseVisible) {
          setChooseVisible(true);
        }
      }
      if (whyRef1.current) {
        const subtitleTop = whyRef1.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !whyVisible1) {
          setWhy1Visible(true);
        }
      }
      if (whyRef2.current) {
        const subtitleTop = whyRef2.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !whyVisible2) {
          setWhy2Visible(true);
        }
      }
      if (whyRef3.current) {
        const subtitleTop = whyRef3.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !whyVisible3) {
          setWhy3Visible(true);
        }
      }
      if (whyRef4.current) {
        const subtitleTop = whyRef4.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !whyVisible4) {
          setWhy4Visible(true);
        }
      }
      if (whyRef5.current) {
        const subtitleTop = whyRef5.current.getBoundingClientRect().top;
        if (subtitleTop < window.innerHeight - 100 && !whyVisible5) {
          setWhy5Visible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [subtitleVisible, sectionVisible, robotVisible]);

  const resumeRef2 = useRef(null);
  const resumeRef3 = useRef(null);
  const resumeRef4 = useRef(null);
  const resumeRef5 = useRef(null);
  const [animate, setAnimate] = useState(false);
  const [animate1, setAnimate1] = useState(false);
  const [animate2, setAnimate2] = useState(false);
  const [animate3, setAnimate3] = useState(false);
  const [apiTestimonials, setApiTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setTestimonialsLoading(true);
        const response = await fetch(`${API_URL}/api/testimonial`);
        const data = await response.json();

        if (data.success) {
          setApiTestimonials(data.data);
        } else {
          console.error("Failed to fetch testimonials:", data.message);
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setTestimonialsLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (resumeRef2.current) {
      observer.observe(resumeRef2.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate1(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (resumeRef3.current) {
      observer.observe(resumeRef3.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate2(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (resumeRef4.current) {
      observer.observe(resumeRef4.current);
    }

    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate3(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (resumeRef5.current) {
      observer.observe(resumeRef5.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleResumeButtonClick = () => {
    router.push("/plans");
  };
  const handleScoreButtonClick = () => {
    if (!user) {
      setShowUploadModal(true);
      return;
    }

    if (user.overallScore !== undefined && user.analysisScores?.length > 0) {
      router.push("/score");
    } else {
      setShowUploadModal(true);
    }
  };

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (apiTestimonials.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % apiTestimonials.length);
  };

  const prevSlide = () => {
    if (apiTestimonials.length === 0) return;
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + apiTestimonials.length) % apiTestimonials.length
    );
  };

  const currentTestimonial =
    apiTestimonials.length > 0
      ? apiTestimonials[currentIndex]
      : {
          id: 0,
          name: "No testimonials",
          title: "",
          contentTitle: "",
          content: "No testimonials available yet.",
          beforeCheck: "",
          afterCheck: "",
          skills: "",
          image: "",
        };

  const [isUploading, setIsUploading] = useState(false);
  const [isTextUploading, setIsTextUploading] = useState(false);
  const [showTextResumeModal, setShowTextResumeModal] = useState(false);
  const [textResumeData, setTextResumeData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    textResume: "",
  });
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await fetch(`${API_URL}/api/resume`);
        const data = await response.json();

        if (data.success) {
          setResumes(data.data);
        } else {
          console.err(data.message || "Failed to fetch resumes");
        }
      } catch (err) {
        console.err(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, []);

  const handleDownload = (pdfLink, filename) => {
    const link = document.createElement("a");
    link.href = `${API_URL}${pdfLink}`;
    link.download = filename || `resume-template-${Date.now()}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (user) {
      setTextResumeData((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
        textResume: user.resumeDescription || "",
      }));
    }
  }, [user]);

  const handleTextResumeChange = (e) => {
    setTextResumeData((prev) => ({ ...prev, textResume: e.target.value }));
  };

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    resume: null,
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, resume: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("firstName", formData.firstName);
      formDataToSend.append("lastName", formData.lastName);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      if (formData.resume) {
        formDataToSend.append("resumeLink", formData.resume);
      }

      const response = await fetch(`${API_URL}/api/individual`, {
        method: "POST",
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      const data = await response.json();
      login(data.data);

      // alert(
      //   user
      //     ? "Resume updated successfully!"
      //     : "Registration successful! Check your email for login credentials."
      // );

      setShowUploadModal(false);
      router.push("/score");
    } catch (error) {
      alert("Registration failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleTextResumeSubmit = async (e) => {
    e.preventDefault();
    setIsTextUploading(true);

    try {
      const response = await fetch(`${API_URL}/api/individual`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: textResumeData.firstName,
          lastName: textResumeData.lastName,
          email: textResumeData.email,
          phone: textResumeData.phone,
          resumeDescription: textResumeData.textResume,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      login(data.data);

      alert(
        user
          ? "Resume text updated successfully!"
          : "Registration successful! Check your email for login credentials."
      );

      setShowTextResumeModal(false);
      window.location.reload();
    } catch (error) {
      alert(error.message || "Operation failed. Please try again.");
    } finally {
      setIsTextUploading(false);
    }
  };

  return (
    <section className={styles.resumeChecker}>
      {showUploadModal && (
        <>
          <div
            className={`${styles.backdrop} ${
              showUploadModal ? styles.show : ""
            }`}
            onClick={() => setShowUploadModal(false)}
          />

          <div
            className={`${styles.bottomSheetModal} ${
              showUploadModal ? styles.show : ""
            }`}
          >
            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <h2>ENTER YOUR DETAILS</h2>
                <button
                  className={styles.closeButton}
                  onClick={() => setShowUploadModal(false)}
                >
                  x
                </button>
              </div>

              <form onSubmit={handleSubmit} className={styles.loginForm}>
                <div className={styles.formGroupDiv}>
                  <div className={styles.formGroup}>
                    <FiUser />
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <FiUser />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroupDiv}>
                  <div className={styles.formGroup}>
                    <FiMail />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email ID"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <FiPhone />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone no"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.fileUploadGroup}>
                  <FiUpload />
                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    required
                  />
                  <label htmlFor="resume-upload">
                    {formData?.resume
                      ? formData?.resume?.name
                      : "Upload Resume"}
                  </label>
                  {formData.resume && (
                    <div className={styles.filePreview}>
                      <small>{formData?.resume?.name}</small>
                      <small>
                        {Math?.round(formData?.resume?.size / 1024)} KB
                      </small>
                    </div>
                  )}
                </div>

                <div className={styles.buttonContainer}>
                  <button
                    type="submit"
                    className={styles.loginButton}
                    disabled={isUploading}
                  >
                    {isUploading ? "Uploading..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      {showTextResumeModal && (
        <>
          <div
            className={`${styles.backdrop} ${
              showTextResumeModal ? styles.show : ""
            }`}
            onClick={() => setShowTextResumeModal(false)}
          />

          <div
            className={`${styles.bottomSheetModal} ${
              showTextResumeModal ? styles.show : ""
            }`}
          >
            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <h2>ENTER YOUR DETAILS</h2>
                <button
                  className={styles.closeButton}
                  onClick={() => setShowTextResumeModal(false)}
                >
                  x
                </button>
              </div>

              <form
                onSubmit={handleTextResumeSubmit}
                className={styles.loginForm}
              >
                <div className={styles.formGroupDiv}>
                  <div className={styles.formGroup}>
                    <FiUser />
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={textResumeData.firstName}
                      onChange={(e) =>
                        setTextResumeData((prev) => ({
                          ...prev,
                          firstName: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <FiUser />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={textResumeData.lastName}
                      onChange={(e) =>
                        setTextResumeData((prev) => ({
                          ...prev,
                          lastName: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroupDiv}>
                  <div className={styles.formGroup}>
                    <FiMail />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email ID"
                      value={textResumeData.email}
                      onChange={(e) =>
                        setTextResumeData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <FiPhone />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone no"
                      value={textResumeData.phone}
                      onChange={(e) =>
                        setTextResumeData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className={styles.textResumeGroup}>
                  <textarea
                    value={textResumeData.textResume}
                    onChange={handleTextResumeChange}
                    required
                    className={styles.textResumeTextarea}
                    placeholder="Text Resume"
                  />
                </div>

                <div className={styles.buttonContainer}>
                  <button
                    type="submit"
                    className={styles.loginButton}
                    disabled={isTextUploading}
                  >
                    {isTextUploading ? "Processing..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      <div className={styles.resumeCheckerContent}>
        <h1 className={`${styles.resumeCheckerTitle} ${styles.firstTitle}`}>
          Your resume deserves more than a guess
        </h1>
        <h1 className={`${styles.resumeCheckerTitle} ${styles.secondTitle}`}>
          Let AI tell you what works.
        </h1>

        <p className={styles.resumeCheckerDescription}>
          Most job seekers never hear back—not because they're not qualified,
          but because their resumes don't pass the first digital scan. Our
          AI-powered resume checker evaluates your resume against industry
          benchmarks, recruiter preferences, and Applicant Tracking Systems
          (ATS), helping you take control of your job search.
        </p>

        <div className={styles.resumeCheckerCta}>
          <button
            className={`${styles.resumeCheckerButton} ${styles.slideFromTop}`}
            onClick={handleResumeButtonClick}
          >
            Build your High Salary Resume <FaChevronRight />
          </button>
        </div>

        {/* <div className={styles.resumeCheckerActions}>
          <button
            className={`${styles.resumeCheckerButton} ${styles.slideFromLeft}`}
            onClick={() => setShowUploadModal(true)}
          >
            Upload Resume
          </button>
          <button
            className={`${styles.resumeCheckerButton} ${styles.slideFromRight}`}
            onClick={() => setShowTextResumeModal(true)}
          >
            Upload Resume Text
          </button>
        </div> */}

        <div className={styles.resumeCheckerCta}>
          <button
            className={`${styles.resumeCheckerButton} ${styles.slideFromBottom}`}
            // onClick={handleScoreButtonClick}
            onClick={() => setShowUploadModal(true)}
          >
            Check Your ATS Score For Free <FaChevronRight />
          </button>
        </div>
        <h1
          ref={subtitleRef}
          className={`${styles.resumeCheckerSubTitle} ${
            subtitleVisible ? styles.slideUp : ""
          }`}
        >
          Did you know? Your resume doesn't just get you a job-it decides your
          salary too!
        </h1>
      </div>

      <section className={styles.section}>
        <h1 className={styles.title}>Lets Get in</h1>

        <div className={styles.content}>
          <div
            ref={sectionRef}
            className={`${styles.leftContent} ${
              sectionVisible ? styles.slideInLeft : ""
            }`}
          >
            <h2 className={styles.subtitle}>What We Do</h2>
            <h3 className={styles.tagline}>
              "We Turn Resumes Into Interview Magnets"
            </h3>

            <p className={styles.description}>
              We analyze every line of your resume to ensure it's tailored for
              success. From formatting and grammar to keyword optimization and
              ATS compatibility, our platform provides a comprehensive resume
              evaluation. Our goal is simple: help you land more interviews,
              faster.
            </p>

            <ul className={styles.featureList}>
              <li className={styles.featureItem}>
                <div className={styles.checkmark}>
                  <BsCheck2Circle />
                </div>
                ATS optimization for job portals and HR systems
              </li>
              <li className={styles.featureItem}>
                <div className={styles.checkmark}>
                  <BsCheck2Circle />
                </div>
                AI-powered scoring based on real hiring data
              </li>
              <li className={styles.featureItem}>
                <div className={styles.checkmark}>
                  <BsCheck2Circle />
                </div>
                Real-time feedback for instant improvements
              </li>
              <li className={styles.featureItem}>
                <div className={styles.checkmark}>
                  <BsCheck2Circle />
                </div>
                Detailed breakdowns with action tips
              </li>
            </ul>
          </div>

          <div
            ref={sectionRef}
            className={`${styles.rightContent} ${
              sectionVisible ? styles.slideInRight : ""
            }`}
          >
            <p className={styles.scrollPrompt}>
              <strong>Scroll to see the content in detail</strong>
            </p>

            <div className={styles.detailedFeatures}>
              <div className={styles.detailedFeature}>
                <div className={styles.checkmarkDiv}>
                  <div className={styles.checkmark}>
                    <PiShieldCheck />
                  </div>{" "}
                  ATS optimization for job portals and HR systems
                </div>
                <p className={styles.featureDescription}>
                  Our system ensures your resume is fully compatible with
                  Applicant Tracking Systems, increasing the chances it reaches
                  human recruiters on platforms like LinkedIn, Indeed, and
                  Naukri.
                </p>
              </div>

              <div className={styles.detailedFeature}>
                <div className={styles.checkmarkDiv}>
                  <div className={styles.checkmark}>
                    <PiShieldCheck />
                  </div>{" "}
                  AI-Powered Scoring Based on Real Hiring Data
                </div>
                <p className={styles.featureDescription}>
                  We use advanced AI trained on thousands of real resumes and
                  job listings to give you an accurate, recruiter-level
                  evaluation of
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.robotsection}>
        <div
          ref={robotRef}
          className={`${styles.robotsectionImage} ${
            robotVisible ? styles.slideInLefts : ""
          }`}
        >
          <img src="/robot.png" alt="robot" className={styles.robotImage} />
        </div>
        <div
          ref={robotRef}
          className={`${styles.robotsectionContent} ${
            robotVisible ? styles.slideInRights : ""
          }`}
        >
          <h2>AI is Screening Resumes—Is Yours Ready?</h2>
          <p>
            Companies now use AI tools to filter resumes in seconds. If your
            resume isn’t AI-friendly, you’re already losing high-paying jobs.
            SmartResume.pro fixes that! We use AI-powered optimization to:
          </p>
          <div className={styles.robotsectionPoint}>
            <BsBoxArrowRight /> Beat ATS systems & rank #1 in recruiter searches
          </div>
          <div className={styles.robotsectionPoint}>
            <BsBoxArrowRight /> Highlight skills the way AI & hiring managers
            want
          </div>
          <div className={styles.robotsectionPoint}>
            <BsBoxArrowRight /> Land interviews at top companies with higher
            salary offers
          </div>
          <div className={styles.robotsectionSubPoint}>
            <LuBadgeDollarSign /> 5 LPA or 15 LPA? Your Resume Decides!
          </div>
          <p>
            Why settle for average packages when you can 10X your starting
            salary?
          </p>
          <button onClick={handleScoreButtonClick}>
            Check Your ATS Score Free <FaChevronRight />
          </button>
        </div>
      </div>
      <div ref={resumeRef2} className={styles.resumeCompareSection}>
        <h1 className={animate ? styles.animatedTitle : ""}>
          Your Resume = Your Salary Package!
        </h1>
        <h2 className={animate ? styles.animatedSubtitle : ""}>
          Your salary decides your salary : Which side are you on?
        </h2>
        <div className={styles.resumeCompareImage}>
          <div
            ref={resumeRef}
            className={`${styles.resumeOldDiv} ${
              resumeVisible ? styles.slideInLeftss : ""
            }`}
          >
            <img src="/resumeold.png" alt="resume1" />
            <div>
              <h2>Fact:</h2>
              <p>
                75% of resumes get rejected by ATS (Applicant Tracking Systems)
                before a human even sees them.
              </p>
            </div>
          </div>
          <div className={styles.arrowCompareDiv}>
            <FaCaretRight />
          </div>
          <div
            ref={resumeRef}
            className={`${styles.resumeNewDiv} ${
              resumeVisible ? styles.slideInRightss : ""
            }`}
          >
            <img src="/resumenew.png" alt="resume2" />
            <div>
              <h2>Bigger Problem:</h2>
              <p>
                A weak resume lands you a 5 LPA job, while a smart, ATS
                optimized resume can get you 15 LPA+!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.resumeCheckerMatterContainer}>
        <h1
          ref={matterRef}
          className={`${styles.matterH1} ${
            matterVisible ? styles.slideDownFromTop : ""
          }`}
        >
          Why It Matters – Why Use Resume Score Checker?
        </h1>
        <h2
          ref={matterRef}
          className={`${styles.matterH2} ${
            matterVisible ? styles.slideDownFromTop : ""
          }`}
        >
          "Why Resume Scoring Is Your Secret Advantage"
        </h2>
        <p
          ref={matterRef}
          className={`${styles.matterp} ${
            matterVisible ? styles.slideUpFromBottom : ""
          }`}
        >
          In today's job market, 75% of resumes are never seen by human
          eyes—they get filtered out by Applicant Tracking Systems. Our tool is
          designed to reverse that. Whether you're a recent graduate, mid-level
          manager, or executive, our platform ensures your resume speaks the
          language recruiters and algorithms understand.
        </p>
        <div className={styles.resumeCheckerMatterPoints}>
          <div
            ref={matter2Ref}
            className={`${matterVisible ? styles.slideUpFromBottom : ""}`}
          >
            <img src="/matter1.png" alt="matter1" />
          </div>
          <div
            ref={matter2Ref}
            className={`${matterVisible ? styles.slideDownFromTop : ""}`}
          >
            <img src="/matter2.png" alt="matter2" />
          </div>
          <div
            ref={matter2Ref}
            className={`${matterVisible ? styles.slideUpFromBottom : ""}`}
          >
            <img src="/matter3.png" alt="matter3" />
          </div>
          <div
            ref={matter2Ref}
            className={`${matterVisible ? styles.slideDownFromTop : ""}`}
          >
            <img src="/matter4.png" alt="matter4" />
          </div>
          <div
            ref={matter2Ref}
            className={`${matterVisible ? styles.slideUpFromBottom : ""}`}
          >
            <img src="/matter5.png" alt="matter5" />
          </div>
        </div>
      </div>

      <div className={styles.whyChooseUsContainer}>
        <h1
          ref={chooseRef}
          className={`${styles.chooseH1} ${
            chooseVisible ? styles.slideDownFromTops : ""
          }`}
        >
          Why Choose Us?
        </h1>
        <h2
          ref={chooseRef}
          className={`${styles.chooseH2} ${
            chooseVisible ? styles.slideDownFromTops : ""
          }`}
        >
          Connect with the right audience through the right team.
        </h2>

        <div className={styles.whyChooseUsDiv}>
          <img
            src="choose1.png"
            alt="choose"
            ref={whyRef1}
            className={`${styles.whyChooseUsDivImage} ${
              whyVisible1 ? styles.slideInLefts1 : ""
            }`}
          />
          <div
            ref={whyRef1}
            className={`${styles.whyChooseUsDivContent} ${
              whyVisible1 ? styles.slideInRights1 : ""
            }`}
          >
            <h2>100% Personalized Resume Editing</h2>
            <p>
              Every resume we edit is custom-tailored to reflect your unique
              career story, strengths, and goals. We don't use generic
              templates—each document is carefully refined to highlight what
              makes you stand out in your industry.
            </p>
          </div>
        </div>
        <div className={styles.whyChooseUsDiv}>
          <div
            ref={whyRef2}
            className={`${styles.whyChooseUsDivImage} ${
              whyVisible2 ? styles.slideInLefts2 : ""
            }`}
          >
            <h2>AI + Human Expertise for Best Results</h2>
            <p>
              Our process blends advanced AI tools for optimization with the
              insight of experienced resume writers. This synergy ensures your
              resume is not only technically sound but also compelling, clear,
              and persuasive to human recruiters.
            </p>
          </div>
          <img
            src="choose2.png"
            alt="choose"
            ref={whyRef2}
            className={`${styles.whyChooseUsDivContent} ${
              whyVisible2 ? styles.slideInRights2 : ""
            }`}
          />
        </div>
        <div className={styles.whyChooseUsDiv}>
          <img
            src="choose3.png"
            alt="choose"
            ref={whyRef3}
            className={`${styles.whyChooseUsDivImage} ${
              whyVisible3 ? styles.slideInLefts3 : ""
            }`}
          />
          <div
            ref={whyRef3}
            className={`${styles.whyChooseUsDivContent} ${
              whyVisible3 ? styles.slideInRights3 : ""
            }`}
          >
            <h2>Quick Turnaround (24–48 Hours)</h2>
            <p>
              Need your resume fast? We deliver polished, professional results
              within 24 to 48 hours, perfect for job seekers on tight deadlines
              or preparing for sudden opportunities.
            </p>
          </div>
        </div>
        <div className={styles.whyChooseUsDiv}>
          <div
            ref={whyRef4}
            className={`${styles.whyChooseUsDivContent} ${
              whyVisible4 ? styles.slideInLefts4 : ""
            }`}
          >
            <h2>Up to 3 Revisions (Within 7 Days)</h2>
            <p>
              Your satisfaction is our priority. That’s why we offer up to three
              free revisions within seven days of delivery—so you have the
              flexibility to fine-tune the final version to perfection.
            </p>
          </div>
          <img
            src="choose4.png"
            alt="choose"
            ref={whyRef4}
            className={`${styles.whyChooseUsDivImage} ${
              whyVisible4 ? styles.slideInRights4 : ""
            }`}
          />
        </div>
        <div className={styles.whyChooseUsDiv}>
          <img
            src="choose5.png"
            alt="choose"
            ref={whyRef5}
            className={`${styles.whyChooseUsDivImage} ${
              whyVisible5 ? styles.slideInLefts5 : ""
            }`}
          />
          <div
            ref={whyRef5}
            className={`${styles.whyChooseUsDivContent} ${
              whyVisible5 ? styles.slideInRights5 : ""
            }`}
          >
            <h2>100% Private & Secure</h2>
            <p>
              Your resume is processed instantly and never stored when checking
              ATS scores. Your privacy is our priority.
            </p>
          </div>
        </div>
      </div>

      <div ref={resumeRef3} className={styles.resumeTemplateContainer}>
        <h1 className={animate1 ? styles.animatedTitle1 : ""}>
          Free Resume Templates for Graduates
        </h1>
        <h2 className={animate1 ? styles.animatedSubtitle1 : ""}>
          Click template to download
        </h2>

        <div className={styles.resumeTemplates}>
          {resumes.length > 0 ? (
            resumes.map((resume, index) => {
              const filename =
                resume.pdfLink.split("/").pop() || `resume-${index}.pdf`;
              return (
                <div
                  key={resume._id || index}
                  ref={downloadRef}
                  className={`${styles.resumeItem} ${
                    index < 4
                      ? downloadVisible
                        ? styles.slideDownFromTopD
                        : ""
                      : downloadVisible2
                      ? styles.slideUpFromBottomD
                      : ""
                  }`}
                  onClick={() => handleDownload(resume.pdfLink, filename)}
                >
                  <iframe
                    src={`${API_URL}${resume.pdfLink}#toolbar=0&navpanes=0`}
                    title={`Resume Template ${index + 1}`}
                    className={styles.resumeIframe}
                  />
                  <div className={styles.downloadOverlay}>
                    <span>Click to Download</span>
                  </div>
                </div>
              );
            })
          ) : (
            <p>No resume templates available</p>
          )}
        </div>
      </div>

      <div ref={resumeRef4} className={styles.watchVideoContainer}>
        <h1 className={animate2 ? styles.animatedTitle2 : ""}>
          Watch our videos to learn more
        </h1>
        <iframe
          width="850"
          height="500"
          src="https://www.youtube.com/embed/Ve1e1bhxzoo?si=GRJXqoPxZZ2ARZ6f"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>

      <div ref={resumeRef5} className={styles.testimonialContainer}>
        <h1 className={animate3 ? styles.animatedTitle3 : ""}>
          Real User Testimonials
        </h1>
        <h3 className={animate3 ? styles.animatedTitle3 : ""}>
          “Our Users Get Results”
        </h3>
        <h2 className={animate3 ? styles.animatedTitle3 : ""}>
          Here is what our Clients are saying About us
        </h2>
        {testimonialsLoading ? (
          <div className={styles.loading}>Loading...</div>
        ) : apiTestimonials.length === 0 ? (
          <div className={styles.noTestimonials}>
            No testimonials available yet.
          </div>
        ) : (
          <div className={styles.testimonialSection}>
            <div className={styles.testimonialSlider}>
              <button
                className={styles.sliderButton}
                onClick={prevSlide}
                aria-label="Previous testimonial"
              >
                <RiArrowLeftWideFill />
              </button>

              <div className={styles.testimonialCard}>
                <div className={styles.testimonialContent}>
                  {currentTestimonial?.image && (
                    <div className={styles.userImage}>
                      <img
                        src={`${API_URL}${currentTestimonial?.image}`}
                        alt={currentTestimonial?.name}
                        width={80}
                        height={80}
                        className={styles.userAvatar}
                      />
                    </div>
                  )}
                  <div className={styles.userDetails}>
                    <p className={styles.userName}>
                      {currentTestimonial?.name}
                    </p>
                    <p className={styles.userTitle}>
                      {currentTestimonial?.title}
                    </p>
                    <div className={styles.starContainer}>
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                  </div>
                  <p className={styles.testimonialTextHeadline}>
                    {currentTestimonial?.contentTitle}
                  </p>
                  <p className={styles.testimonialText}>
                    {currentTestimonial?.content}
                  </p>
                  {(currentTestimonial.beforeCheck ||
                    currentTestimonial.afterCheck) && (
                    <p className={styles.testimonialText}>
                      {currentTestimonial.beforeCheck &&
                        `Before: ${currentTestimonial.beforeCheck}`}
                      {currentTestimonial.beforeCheck &&
                        currentTestimonial.afterCheck &&
                        " | "}
                      {currentTestimonial.afterCheck &&
                        `After: ${currentTestimonial.afterCheck}`}
                    </p>
                  )}
                  {currentTestimonial.skills && (
                    <p className={styles.testimonialText}>
                      Key Skills: {currentTestimonial?.skills}
                    </p>
                  )}
                </div>
              </div>

              <button
                className={styles.sliderButton}
                onClick={nextSlide}
                aria-label="Next testimonial"
              >
                <RiArrowRightWideFill />
              </button>
            </div>
          </div>
        )}
      </div>
      <Faq />
    </section>
  );
};

export default HomePage;
