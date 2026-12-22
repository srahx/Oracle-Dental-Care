import { blogPosts } from "../data";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "../Blog.module.css";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className={styles.articleMain}>
      <div className={`container ${styles.articleContainer}`}>
        <Link href="/blog" className={styles.backBtn}>← Back to Blog</Link>
        <article className={styles.article}>
          <header className={styles.articleHeader}>
            <span className={styles.date}>{post.date}</span>
            <h1 className={styles.title}>{post.title}</h1>
          </header>
          <div className={styles.content}>
            <p>{post.content}</p>
          </div>
        </article>
      </div>
    </main>
  );
}
