import styles from "./FAQ.module.css";

const faqs = [
  {
    question: "Is root canal treatment painful?",
    answer: "Not at all! With modern anesthesia and advanced techniques, root canal treatments are practically painless and usually completed in just one or two sittings."
  },
  {
    question: "How long do dental implants last?",
    answer: "With proper care and good oral hygiene, dental implants can last a lifetime. They are the most durable and natural-looking solution for missing teeth."
  },
  {
    question: "Are braces permanent?",
    answer: "No, braces are temporary! Depending on your case, you may need to wear them for 6 months to 2 years. After they are removed, you'll have a permanently beautiful smile."
  },
  {
    question: "How often should I get my teeth cleaned (scaling)?",
    answer: "We recommend professional scaling and polishing every 6 months to prevent plaque buildup, cavities, and gum diseases."
  }
];

export default function FAQ() {
  return (
    <section className={`section ${styles.faqSection}`}>
      <div className="container">
        <div className={styles.header}>
          <h2>Frequently Asked <span className={styles.highlight}>Questions</span></h2>
          <p>Common questions from our patients, answered.</p>
        </div>
        
        <div className={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <details key={index} className={styles.details}>
              <summary className={styles.summary}>
                {faq.question}
                <span className={styles.icon}>+</span>
              </summary>
              <div className={styles.content}>
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
