'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaNewspaper, FaCalendar, FaUser } from 'react-icons/fa';
import { format } from 'date-fns';
import styles from './page.module.css';

export default function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => setNews(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>Latest News</h1>
          <p>Stay updated with our latest news and announcements</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {news.length === 0 ? (
            <div className={styles.emptyState}>
              <FaNewspaper size={80} />
              <p>No news articles available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className={`grid grid2`}>
              {news.map((article: any) => (
                <div key={article._id} className={`card ${styles.newsCard}`}>
                  <div className={styles.newsImage}>
                    <FaNewspaper size={60} />
                  </div>
                  <div className={styles.newsMeta}>
                    <span><FaCalendar /> {format(new Date(article.createdAt), 'MMM dd, yyyy')}</span>
                    <span><FaUser /> {article.author}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <Link href={`/news/${article._id}`} className={styles.readMore}>
                    Read More →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
