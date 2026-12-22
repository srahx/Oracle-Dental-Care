import Link from "next/link";
import { blogPosts } from "./data";
import styles from "./Blog.module.css";

export default function BlogIndex() {
  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.header}>
          <h1>Dental Health <span className={styles.highlight}>Blog</span></h1>
          <p>Expert advice and tips from our specialized doctors.</p>
        </div>

        <div className={styles.grid}>
          {blogPosts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className={styles.card}>
              <div className={styles.cardContent}>
                <span className={styles.date}>{post.date}</span>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <span className={styles.readMore}>Read Article →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
