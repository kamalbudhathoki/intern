'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaNewspaper, FaCalendar, FaUser } from 'react-icons/fa';
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';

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
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">Latest News</h1>
          <p className="text-lg">Stay updated with our latest news and announcements</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          {news.length === 0 ? (
            <div className="text-center py-20">
              <FaNewspaper size={80} className="mx-auto text-gray-300 mb-5" />
              <p className="text-gray-500 text-lg">No news articles available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {news.map((article: any) => (
                <Card key={article._id} className="hover:shadow-xl transition-shadow flex flex-col">
                  <div className="w-full h-48 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white rounded-t-lg">
                    <FaNewspaper size={60} />
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex gap-5 mb-4 text-sm text-gray-600">
                      <span className="flex items-center gap-2">
                        <FaCalendar /> {format(new Date(article.createdAt), 'MMM dd, yyyy')}
                      </span>
                      <span className="flex items-center gap-2">
                        <FaUser /> {article.author}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-4">{article.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-5 flex-1">{article.excerpt}</p>
                    <Link href={`/news/${article._id}`} className="text-secondary font-medium hover:underline">
                      Read More →
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
