"use client";
import React, { useRef, useEffect, useState } from "react";
import styles from "./HowTo.module.css";
import { MdOutlineCloudUpload } from "react-icons/md";
import { GrMemory } from "react-icons/gr";
import { TbScoreboard } from "react-icons/tb";
import { MdOutlineChat } from "react-icons/md";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import Faq from "../components/Faq/Faq";
import { FaChevronRight } from "react-icons/fa";
import { useRouter } from "next/navigation";

const HowTo = () => {
  const router = useRouter();
  const handleResumeButtonClick = () => {
    router.push("/plans");
  };
  const resumeRef = useRef(null);
  const [animate, setAnimate] = useState(false);
  const stepRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];
  const [visibleSteps, setVisibleSteps] = useState([
    false,
    false,
    false,
    false,
    false,
  ]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = stepRefs.findIndex(
              (ref) => ref.current === entry.target
            );
            if (index !== -1) {
              setVisibleSteps((prev) => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    stepRefs.forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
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

  return (
    <div className={styles.howToContainer}>
      <div ref={resumeRef} className={styles.whyChooseUsContainer}>
        <h1 className={animate ? styles.animatedTitle : ""}>
          "How Resume Scoring Works"
        </h1>
        <h2 className={animate ? styles.animatedSubtitle : ""}>
          "Simple process. Powerful insights. Real improvements."
        </h2>
      </div>
      <div className={styles.stepsHowToContainer}>
        <div
          ref={stepRefs[0]}
          className={`${styles.steps} ${
            visibleSteps[0] ? styles.slideInLeft : ""
          }`}
        >
          <div>
            <MdOutlineCloudUpload /> Step 1: Upload Your Resume
          </div>
          <p>
            Upload your resume in PDF or DOCX format—or just paste your content.
            Your data is safe and encrypted.
          </p>
        </div>
        <div className={styles.arrowDownDiv}>
          <IoIosArrowDown />
        </div>
        <div
          ref={stepRefs[1]}
          className={`${styles.steps} ${
            visibleSteps[1] ? styles.slideInRight : ""
          }`}
        >
          <div>
            <GrMemory /> Step 2: Our AI Does the Work
          </div>
          <p>
            Our system scans your resume using natural language processing and
            recruiter-backed algorithms, checking over 30+ key parameters.
          </p>
        </div>
        <div className={styles.arrowDownDiv}>
          <IoIosArrowDown />
        </div>
        <div
          ref={stepRefs[2]}
          className={`${styles.steps} ${
            visibleSteps[2] ? styles.slideInLeft : ""
          }`}
        >
          <div>
            <TbScoreboard /> Step 3: Get Your Score Instantly
          </div>
          <p>
            We provide a score out of 100, with visual indicators and clear
            explanations across categories like formatting, clarity, keyword
            density, and more.
          </p>
        </div>
        <div className={styles.arrowDownDiv}>
          <IoIosArrowDown />
        </div>
        <div
          ref={stepRefs[3]}
          className={`${styles.steps} ${
            visibleSteps[3] ? styles.slideInRight : ""
          }`}
        >
          <div>
            <MdOutlineChat /> Step 4: Fix and Improve with Actionable Feedback
          </div>
          <p>
            You'll receive specific recommendations, tips, and examples tailored
            to your industry and job level.
          </p>
        </div>
        <div className={styles.arrowDownDiv}>
          <IoIosArrowDown />
        </div>
        <div
          ref={stepRefs[4]}
          className={`${styles.steps} ${
            visibleSteps[4] ? styles.slideInLeft : ""
          }`}
        >
          <div>
            <IoCloudDownloadOutline /> Step 5: Download, Share, or Optimize More
          </div>
          <p>
            You can download your score report, email it to yourself, or head
            over to our AI Resume Builder for final polish.
          </p>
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

export default HowTo;
