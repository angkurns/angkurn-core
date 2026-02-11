
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { fetchBrainGardenBySlug } from '@/lib/api';

const BrainGardenDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchBrainGardenBySlug(slug);
        if (!data) {
          setError("Article not found");
        } else {
          setArticle(data);
        }
      } catch (err) {
        setError("Failed to load article");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-charcoal-dark min-h-screen flex items-center justify-center">
        <Loader2 className="text-orange-accent animate-spin w-12 h-12" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="bg-charcoal-dark min-h-screen flex flex-col items-center justify-center text-warm-white">
        <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
        <p className="text-warm-white/60 mb-8">{error || "This thought seems to have withered."}</p>
        <Link 
          to="/the-brain-garden" 
          className="text-orange-accent hover:text-orange-accent/80 flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Back to Brain Garden
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-charcoal-dark min-h-screen">
      <Helmet>
        <title>{article.title} - The Brain Garden</title>
        <meta name="description" content={article.description} />
      </Helmet>

      <div className="container mx-auto px-6 py-12 md:py-20">
        <Link 
          to="/the-brain-garden" 
          className="inline-flex items-center gap-2 text-warm-white/60 hover:text-orange-accent transition-colors mb-12"
        >
          <ArrowLeft size={20} />
          Back to Brain Garden
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="inline-block text-orange-accent text-lg font-bold mb-4">
              {article.number || '#'}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-warm-white mb-6 leading-tight">
              {article.title}
            </h1>
            <p className="text-xl text-warm-white/60 max-w-2xl mx-auto">
              {article.description}
            </p>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-charcoal-light rounded-3xl p-8 md:p-12 border-l-2 border-orange-accent/20">
              <div className="prose prose-invert prose-lg prose-headings:text-warm-white prose-p:text-warm-white/80 prose-a:text-orange-accent prose-li:text-warm-white/80">
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default BrainGardenDetail;
