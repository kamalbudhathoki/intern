'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FaCalendar, FaUser, FaArrowLeft } from 'react-icons/fa';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
    return <div className="text-center py-32 text-xl text-gray-600">Loading...</div>;
  }

  if (!article) {
    return <div className="text-center py-32 text-xl text-gray-600">Article not found</div>;
  }

  return (
    <>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-5">
          <Button asChild variant="ghost" className="text-white hover:bg-white/20 mb-8">
            <Link href="/news">
              <FaArrowLeft className="mr-2" /> Back to News
            </Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">{article.title}</h1>
          <div className="flex gap-8 flex-wrap text-base">
            <span className="flex items-center gap-2">
              <FaCalendar /> {format(new Date(article.createdAt), 'MMMM dd, yyyy')}
            </span>
            <span className="flex items-center gap-2">
              <FaUser /> {article.author}
            </span>
            <span className="bg-white/20 px-4 py-1 rounded-full">{article.category}</span>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          <article className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {article.content.split('\n').map((paragraph: string, index: number) => (
                <p key={index} className="text-gray-600 leading-relaxed mb-5">{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
