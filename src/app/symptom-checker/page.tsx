"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./SymptomChecker.module.css";

// Note: Navbar and Footer are automatically handled by RootLayout globally now!

// Quiz Logic
const questions = [
  {
    id: 1,
    question: "Are you experiencing any tooth pain?",
    options: [
      { text: "Yes, constant severe pain", nextId: 2 },
      { text: "Yes, only when eating sweet/cold", nextId: 3 },
      { text: "No pain", nextId: 4 }
    ]
  },
  {
    id: 2,
    question: "Does the pain keep you awake at night?",
    options: [
      { text: "Yes", result: "high_urgency_root_canal" },
      { text: "No, but it's bad", result: "med_urgency_decay" }
    ]
  },
  {
    id: 3,
    question: "How long has the sensitivity lasted?",
    options: [
      { text: "Just started recently", result: "low_urgency_cavity" },
      { text: "More than a few weeks", result: "med_urgency_decay" }
    ]
  },
  {
    id: 4,
    question: "Do your gums bleed when you brush?",
    options: [
      { text: "Yes, frequently", result: "med_urgency_gums" },
      { text: "Rarely or Never", result: "all_good" }
    ]
  }
];

const results = {
  high_urgency_root_canal: {
    title: "High Urgency: Possible Infection",
    description: "Severe, constant pain that keeps you awake is a strong sign of a deep infection that may require a Root Canal Treatment. Please contact us immediately for pain relief.",
    color: "#ff3b30"
  },
  med_urgency_decay: {
    title: "Moderate Urgency: Possible Deep Cavity",
    description: "Prolonged sensitivity or moderate pain usually indicates a cavity that has reached the sensitive layer of your tooth. Book an appointment soon before it worsens.",
    color: "#ff9500"
  },
  low_urgency_cavity: {
    title: "Low Urgency: Early Cavity or Enamel Wear",
    description: "Mild, recent sensitivity can be caused by enamel wear or an early cavity. Use a desensitizing toothpaste and schedule a routine checkup.",
    color: "#ffcc00"
  },
  med_urgency_gums: {
    title: "Moderate Urgency: Gum Inflammation (Gingivitis)",
    description: "Bleeding gums are the first sign of gum disease. You likely need a professional scaling and cleaning to prevent bone loss.",
    color: "#ff9500"
  },
  all_good: {
    title: "Looking Good!",
    description: "It sounds like you don't have any severe active symptoms. Remember to maintain your 6-month routine checkups to keep it that way!",
    color: "#34c759"
  }
};

export default function SymptomChecker() {
  const [currentQuestionId, setCurrentQuestionId] = useState(1);
  const [resultId, setResultId] = useState<string | null>(null);

  const currentQuestion = questions.find(q => q.id === currentQuestionId);

  const handleOptionClick = (option: any) => {
    if (option.result) {
      setResultId(option.result);
    } else if (option.nextId) {
      setCurrentQuestionId(option.nextId);
    }
  };

  const restart = () => {
    setResultId(null);
    setCurrentQuestionId(1);
  };

  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.quizCard}>
          <h1 className={styles.title}>Dental Symptom Checker</h1>
          <p className={styles.subtitle}>Answer a few quick questions to understand your symptoms. (Note: This is not a formal medical diagnosis)</p>
          
          {!resultId && currentQuestion && (
            <div className={styles.questionBox}>
              <h2 className={styles.questionText}>{currentQuestion.question}</h2>
              <div className={styles.optionsList}>
                {currentQuestion.options.map((opt, i) => (
                  <button 
                    key={i} 
                    className={styles.optionBtn}
                    onClick={() => handleOptionClick(opt)}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {resultId && (
            <div className={styles.resultBox} style={{ borderTop: `5px solid ${results[resultId as keyof typeof results].color}` }}>
              <h2 className={styles.resultTitle}>{results[resultId as keyof typeof results].title}</h2>
              <p className={styles.resultDesc}>{results[resultId as keyof typeof results].description}</p>
              
              <div className={styles.actionButtons}>
                <Link href="/#contact" className="btn-primary">Book Appointment</Link>
                <button onClick={restart} className={styles.restartBtn}>Start Over</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
