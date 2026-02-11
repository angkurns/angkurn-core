
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchFeaturedBrainGardenArticles } from '@/lib/api';

const TheBrainGarden = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedArticle, setExpandedArticle] = useState(null);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const data = await fetchFeaturedBrainGardenArticles();
        setArticles(data);
      } catch (error) {
        console.error("Failed to load articles:", error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const toggleArticle = (id) => {
    setExpandedArticle(expandedArticle === id ? null : id);
  };

  return (
    <div className="bg-charcoal-dark min-h-screen">
      <Helmet>
        <title>The Brain Garden - Angkurn</title>
        <meta name="description" content="Insights on design, AI workflows, and systems thinking from Angkurn." />
      </Helmet>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-warm-white mb-8">
            The Brain Garden
          </h1>
          <p className="text-xl md:text-2xl text-warm-white/70 max-w-3xl">
            A collection of insights on design systems, AI-augmented workflows, and bridging the gap between logic and interface.
          </p>
        </motion.div>
      </section>

      {/* Articles Section */}
      <section className="container mx-auto px-6 pb-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="text-orange-accent animate-spin w-10 h-10" />
          </div>
        ) : (
          <div className="space-y-6">
            {articles.length > 0 ? (
              articles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-charcoal-light rounded-3xl overflow-hidden"
                >
                  <div className="w-full text-left p-8 hover:bg-charcoal-dark/30 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <Link to={`/brain-garden/${article.slug}`} className="block group">
                          <div className="flex items-baseline gap-4 mb-3">
                            <span className="text-orange-accent font-bold text-xl">
                              {article.number}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-warm-white group-hover:text-orange-accent transition-colors">
                              {article.title}
                            </h2>
                          </div>
                          <p className="text-warm-white/70 text-lg mb-4">
                            {article.description}
                          </p>
                        </Link>
                        
                        {/* Quick Expand Button */}
                        <button 
                          onClick={() => toggleArticle(article.id)}
                          className="text-orange-accent text-sm font-semibold flex items-center gap-1 hover:underline"
                        >
                          {expandedArticle === article.id ? "Hide Preview" : "Quick Preview"}
                          {expandedArticle === article.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content Preview */}
                  {expandedArticle === article.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-8 pb-8"
                    >
                      <div className="border-t border-warm-white/10 pt-8 ml-12">
                        <div 
                          className="text-warm-white/80 text-lg leading-relaxed mb-6 line-clamp-6"
                          dangerouslySetInnerHTML={{ __html: article.content }} 
                        />
                        <Link 
                          to={`/brain-garden/${article.slug}`}
                          className="inline-block mt-4 text-orange-accent font-semibold hover:underline"
                        >
                          Read full article →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </motion.article>
              ))
            ) : (
              <p className="text-warm-white/60">No articles planted yet.</p>
            )}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-orange-accent/10 border border-orange-accent/30 rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-warm-white mb-6">
            Want to discuss these ideas?
          </h2>
          <p className="text-warm-white/70 text-lg mb-8 max-w-2xl mx-auto">
            I'm always eager to connect with fellow designers, developers, and thinkers who care about building better systems.
          </p>
          <a 
            href="mailto:angkurns@gmail.com"
            className="inline-block bg-orange-accent text-charcoal-dark px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Let's Build Logic Together
          </a>
        </motion.div>
      </section>
    </div>
  );
};

export default TheBrainGarden;
