
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const coreFocus = [
    {
      number: "01",
      title: "Product Design",
      description: "Crafting intuitive experiences rooted in deep user research and technical understanding."
    },
    {
      number: "02",
      title: "AI Workflows",
      description: "Building AI-augmented processes that amplify individual capability and team efficiency."
    },
    {
      number: "03",
      title: "System Architecture",
      description: "Designing scalable information architectures and design systems that grow with products."
    },
    {
      number: "04",
      title: "Design Ops",
      description: "Establishing governance, documentation standards, and processes that enable design at scale."
    }
  ];

  const beliefs = [
    "Documentation is Empathy—clear specs bridge design and engineering",
    "AI is a Partner—not a replacement, but a force multiplier for human creativity",
    "Logic Before Pixels—understanding systems deeply before crafting interfaces",
    "Solo Can Scale—with the right workflows, one designer can produce lead-level impact"
  ];

  return (
    <div className="bg-charcoal-dark min-h-screen">
      <Helmet>
        <title>About - Angkurn</title>
        <meta name="description" content="Hi, I'm Angga. A Jakarta-based designer who turns complex cybersecurity logic into human experiences." />
      </Helmet>

      {/* Hero Title */}
      <section className="container mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-warm-white mb-12 leading-tight">
            Designing for People,<br />
            Drafting with Teams
          </h1>

          {/* Intro Text */}
          <div className="max-w-4xl space-y-6">
            <p className="text-xl md:text-2xl text-warm-white/90">
              Hi, I'm Angga. I'm a Jakarta-based designer who spent years obsessing over pixel-perfect systems, only to realize the most important thing we build is understanding. I turn complex cybersecurity logic into human experiences.
            </p>

            <p className="text-lg md:text-xl text-orange-accent font-semibold">
              AI-Augmented workflows that allow for 'Lead' level output within a 'Solo' setup.
            </p>
          </div>
        </motion.div>

        {/* Reference Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          <img 
            src="https://horizons-cdn.hostiner.com/54306898-65fe-4dad-8799-91f04ae907f9/73fe8e3b40989c86ca7a06f5db75cf77.jpg"
            alt="About Angkurn portfolio design"
            className="w-full rounded-3xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Core Focus Section */}
      <section className="container mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-warm-white mb-16">
            Core Focus
          </h2>

          {/* 4-Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreFocus.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-charcoal-light rounded-3xl p-8 hover:scale-105 transition-transform duration-300"
              >
                <div className="text-orange-accent font-bold text-2xl mb-4">
                  {item.number}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-warm-white mb-4">
                  {item.title}
                </h3>
                <p className="text-warm-white/70 text-lg">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* The Lead Designer of One Story Section */}
      <section className="container mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-charcoal-light rounded-3xl p-8 md:p-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-warm-white mb-12">
            The Lead Designer of One
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Story Text */}
            <div className="space-y-6">
              <p className="text-warm-white/80 text-lg leading-relaxed">
                I operate as a solo designer with the impact of a design lead. Through AI-augmented workflows and relentless documentation, I've built systems that scale beyond my individual capacity.
              </p>

              <p className="text-warm-white/80 text-lg leading-relaxed">
                My approach combines deep technical empathy with strategic thinking—translating complex backend logic into interfaces that developers can build and users can understand.
              </p>

              {/* Key Beliefs */}
              <div className="mt-8 space-y-4">
                <h3 className="text-xl font-bold text-warm-white mb-4">Key Beliefs:</h3>
                {beliefs.map((belief, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-accent mt-2 flex-shrink-0" />
                    <p className="text-warm-white/70">{belief}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Circular Profile Image Placeholder */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-orange-accent/20 to-charcoal-dark border-4 border-orange-accent/30 flex items-center justify-center shadow-2xl">
                <div className="text-orange-accent text-6xl font-bold">A</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bottom CTA Section */}
      <section className="container mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-warm-white mb-6">
            Let's build something logical together
          </h2>
          <a 
            href="mailto:angkurns@gmail.com"
            className="inline-block bg-orange-accent text-charcoal-dark px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
