"use client";
import React, { useRef, useEffect, useState } from "react";
import styles from "./About.module.css";
import { BsCheck2Circle } from "react-icons/bs";
import { PiShieldCheck } from "react-icons/pi";
import Faq from "../components/Faq/Faq";
import { FaChevronRight } from "react-icons/fa";
import { useRouter } from "next/navigation";

const Aboutus = () => {
  const resumeRef = useRef(null);
  const router = useRouter();
  const [animate, setAnimate] = useState(false);
  const [animateDetails, setAnimateDetails] = useState(false);
  const whyRef1 = useRef(null);
  const whyRef2 = useRef(null);
  const whyRef3 = useRef(null);
  const whyRef4 = useRef(null);
  const whyRef5 = useRef(null);

  const handleResumeButtonClick = () => {
    router.push("/plans");
  };

  const [whyVisible1, setWhy1Visible] = useState(false);
  const [whyVisible2, setWhy2Visible] = useState(false);
  const [whyVisible3, setWhy3Visible] = useState(false);
  const [whyVisible4, setWhy4Visible] = useState(false);
  const [whyVisible5, setWhy5Visible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.querySelector(`.${styles.detailedFeatures}`);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
          setAnimateDetails(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on initial render
    return () => window.removeEventListener("scroll", handleScroll);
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

    if (resumeRef.current) {
      observer.observe(resumeRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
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
  }, []);

  return (
    <div className={styles.aboutContainer}>
      <div className={styles.whyChooseUsContainer} ref={resumeRef}>
        <h1 className={animate ? styles.animatedTitle : ""}>What We Do</h1>
        <h2 className={animate ? styles.animatedSubtitle : ""}>
          “We Turn Resumes Into Interview Magnets”
        </h2>
        <p className={animate ? styles.animatedParagraph : ""}>
          We analyze every line of your resume to ensure it’s tailored for
          success. From formatting and grammar to keyword optimization and ATS
          compatibility, our platform provides a comprehensive resume
          evaluation. Our goal is simple: help you land more interviews, faster.
        </p>
        <div className={styles.whatWeDoDiv}>
          <div className={animate ? styles.animatedFeature : ""}>
            <BsCheck2Circle /> ATS optimization for job portals and HR systems
          </div>
          <div className={animate ? styles.animatedFeature : ""}>
            <BsCheck2Circle /> AI-powered scoring based on real hiring data
          </div>
          <div className={animate ? styles.animatedFeature : ""}>
            <BsCheck2Circle /> Real-time feedback for instant improvements
          </div>
          <div className={animate ? styles.animatedFeature : ""}>
            <BsCheck2Circle /> Detailed breakdowns with action tips
          </div>
        </div>

        <div className={styles.detailedFeatures}>
          <div
            className={`${styles.detailedFeature} ${
              animateDetails ? styles.animatedDetail : ""
            }`}
          >
            <div className={styles.checkmarkDiv}>
              <div className={styles.checkmark}>
                <PiShieldCheck />
              </div>{" "}
              ATS optimization for job portals and HR systems
            </div>
            <p className={styles.featureDescription}>
              Our system ensures your resume is fully compatible with Applicant
              Tracking Systems, increasing the chances it reaches human
              recruiters on platforms like LinkedIn, Indeed, and Naukri.
            </p>
          </div>

          <div
            className={`${styles.detailedFeature} ${
              animateDetails ? styles.animatedDetail : ""
            }`}
          >
            <div className={styles.checkmarkDiv}>
              <div className={styles.checkmark}>
                <PiShieldCheck />
              </div>{" "}
              AI-Powered Scoring Based on Real Hiring Data
            </div>
            <p className={styles.featureDescription}>
              We use advanced AI trained on thousands of real resumes and job
              listings to give you an accurate, recruiter-level evaluation of
              your resume’s strength.
            </p>
          </div>
          <div
            className={`${styles.detailedFeature} ${
              animateDetails ? styles.animatedDetail : ""
            }`}
          >
            <div className={styles.checkmarkDiv}>
              <div className={styles.checkmark}>
                <PiShieldCheck />
              </div>{" "}
              Real-Time Feedback for Instant Improvements
            </div>
            <p className={styles.featureDescription}>
              The moment you upload your resume, our tool provides immediate
              scoring and insights—so you can quickly identify and fix weak
              areas before applying.
            </p>
          </div>
          <div
            className={`${styles.detailedFeature} ${
              animateDetails ? styles.animatedDetail : ""
            }`}
          >
            <div className={styles.checkmarkDiv}>
              <div className={styles.checkmark}>
                <PiShieldCheck />
              </div>{" "}
              Detailed Breakdowns with Action Tips
            </div>
            <p className={styles.featureDescription}>
              Your resume score comes with a clear breakdown across key areas
              like formatting, keywords, and clarity, along with actionable tips
              to boost your performance.
            </p>
          </div>
        </div>
      </div>

      <div className={styles.whyChooseUsContainer}>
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

      <div className={styles.resumeCheckerCta}>
        <button
          className={styles.resumeCheckerButton}
          onClick={handleResumeButtonClick}
        >
          Build your High Salary Resume <FaChevronRight />
        </button>
      </div>

      <Faq />
    </div>
  );
};

export default Aboutus;
