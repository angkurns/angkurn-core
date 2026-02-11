
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { fetchFeaturedCaseStudies, fetchFeaturedBrainGardenArticles } from '@/lib/api';

const HomePage = () => {
  const [projects, setProjects] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const [caseStudiesData, postsData] = await Promise.all([
          fetchFeaturedCaseStudies(),
          fetchFeaturedBrainGardenArticles()
        ]);
        setProjects(caseStudiesData);
        setPosts(postsData);
      } catch (error) {
        console.error("Failed to load content:", error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  const operatingSystem = [
    {
      number: "01",
      title: "Logic-First Architecture",
      description: "I map systems before pixels. Every interface decision starts with understanding the underlying logic, data flows, and edge cases."
    },
    {
      number: "02",
      title: "AI-Augmented Workflow",
      description: "I use AI as a thought partner—syncing with Claude, GPT, and Gemini to accelerate research, documentation, and prototyping."
    },
    {
      number: "03",
      title: "Sync-Driven Collaboration",
      description: "I document relentlessly. Design decisions, technical constraints, and rationale are always captured and shared for alignment."
    }
  ];

  return (
    <div className="bg-charcoal-dark min-h-screen">
      <Helmet>
        <title>Angkurn - Logic-First Designer</title>
        <meta name="description" content="I design logic first, then I build the interface. Translating deep technical logic into intuitive, high-impact systems." />
      </Helmet>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <p className="text-orange-accent text-sm md:text-base mb-6">
            Currently solving complexity at Autobahn Security GmbH
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-warm-white mb-8 leading-tight">
            I design logic first,<br />
            then I build the interface.
          </h1>
          <p className="text-xl md:text-2xl text-warm-white/80 mb-12 max-w-3xl">
            Translating deep technical logic into intuitive, high-impact systems.
          </p>
          <div className="text-warm-white/60 text-sm md:text-base">
            <span className="font-semibold text-warm-white">Focus Areas:</span>
            <span className="ml-2">
              Design Strategy · Systems Thinking · AI-Augmented Engineering Alignment · Rapid Prototyping · Design Governance
            </span>
          </div>
        </motion.div>
      </section>

      {/* Selected Systems Section */}
      <section className="container mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-warm-white mb-16">
            Selected Systems
          </h2>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="text-orange-accent animate-spin w-10 h-10" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.length > 0 ? (
                projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={`/systems/${project.slug}`}>
                      <ProjectCard
                        category={project.category}
                        title={project.title}
                        description={project.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + "..."}
                        image={project.thumbnail_url}
                      />
                    </Link>
                  </motion.div>
                ))
              ) : (
                <p className="text-warm-white/60">No systems found at the moment.</p>
              )}
            </div>
          )}
        </motion.div>
      </section>

      {/* My Operating System Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-warm-white leading-tight">
              My Operating<br />System
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            {operatingSystem.map((item, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-4 -top-4 text-8xl md:text-9xl font-bold text-warm-white/5">
                  {item.number}
                </div>
                <div className="relative z-10">
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="text-orange-accent font-bold text-xl">{item.number}</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-warm-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-warm-white/70 text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Preview of "The Brain Garden" Section */}
      <section className="container mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-warm-white mb-8 md:mb-0">
              The Brain Garden
            </h2>
            <Link 
              to="/the-brain-garden"
              className="text-orange-accent font-semibold hover:text-orange-accent/80 transition-colors flex items-center gap-2"
            >
              View All Posts
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="space-y-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border-l-2 border-orange-accent/30 pl-8 py-4 hover:border-orange-accent transition-colors"
              >
                <Link to={`/brain-garden/${post.slug}`} className="block group">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-orange-accent font-bold text-lg">{post.number}</span>
                    <h3 className="text-2xl font-bold text-warm-white group-hover:text-orange-accent transition-colors">
                      {post.title}
                    </h3>
                  </div>
                  <p className="text-warm-white/70 ml-12">
                    {post.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
