'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FaCalendar, FaUser, FaArrowLeft } from 'react-icons/fa';
import { format } from 'date-fns';
import Link from 'next/link';
import styles from './page.module.css';

export default function NewsDetail() {
  const params = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetch(`/api/news/${params.id}`)
        .then(res => res.json())
        .then(data => {
          setArticle(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [params.id]);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!article) {
    return <div className={styles.error}>Article not found</div>;
  }

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <Link href="/news" className={styles.backLink}>
            <FaArrowLeft /> Back to News
          </Link>
          <h1>{article.title}</h1>
          <div className={styles.meta}>
            <span><FaCalendar /> {format(new Date(article.createdAt), 'MMMM dd, yyyy')}</span>
            <span><FaUser /> {article.author}</span>
            <span className={styles.category}>{article.category}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className={styles.article}>
            <div className={styles.content}>
              {article.content.split('\n').map((paragraph: string, index: number) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
