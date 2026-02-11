
import React from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';

const ProjectCard = ({ category, title, description, image }) => {
  const { toast } = useToast();

  const handleViewLogic = () => {
    toast({
      title: "🚧 Project Details Coming Soon",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="bg-charcoal-light rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      {/* Thumbnail Image Placeholder */}
      <div className="relative h-64 bg-gradient-to-br from-charcoal-dark to-charcoal-light/50 flex items-center justify-center">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="text-warm-white/30 text-6xl font-bold">
            {title.charAt(0)}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Category Tag */}
        <span className="inline-block bg-orange-accent/20 text-orange-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-2xl font-bold text-warm-white mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-warm-white/70 mb-6 line-clamp-2">
          {description}
        </p>

        {/* View Logic Button */}
        <button
          onClick={handleViewLogic}
          className="text-orange-accent font-semibold hover:text-orange-accent/80 transition-colors flex items-center gap-2"
        >
          View Logic
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
