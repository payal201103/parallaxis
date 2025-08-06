import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, Star } from 'lucide-react';

export const TestimonialsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Alex transformed our startup idea into a product that now serves 50K+ users. His technical expertise and business understanding are unmatched.",
      author: "Sarah Chen",
      title: "CEO, TechFlow Solutions",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      quote: "Working with Alex was game-changing. He not only built our platform but helped us secure $2M in funding with his strategic insights.",
      author: "Michael Rodriguez",
      title: "Founder, StartupHub",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      quote: "The technical architecture Alex designed scaled seamlessly from 1K to 100K users. Best investment we made for our company.",
      author: "Emily Watson",
      title: "CTO, GrowthCorp",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.section 
      ref={ref}
      className="scroll-section testimonials bg-zinc-950/80 border-t border-white/10 backdrop-blur-sm py-16 lg:py-24"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        <motion.h2 
          className="section-title text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          variants={cardVariants}
        >
          What Clients Say
        </motion.h2>
        
        <motion.div 
          className="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className={`testimonial-card bg-white/[0.02] border border-white/10 rounded-2xl p-8 relative backdrop-blur-sm transition-all duration-500 ${
                index === activeTestimonial 
                  ? 'scale-105 bg-white/[0.05] border-white/30 shadow-2xl shadow-white/5' 
                  : 'hover:bg-white/[0.03] hover:border-white/15'
              }`}
              variants={cardVariants}
              whileHover={{ 
                y: index === activeTestimonial ? -5 : -3,
                transition: { type: "spring", stiffness: 300, damping: 10 }
              }}
            >
              <motion.div 
                className="absolute top-4 right-4 text-white/20"
                animate={{ 
                  scale: index === activeTestimonial ? 1.2 : 1,
                  rotate: index === activeTestimonial ? [0, 5, -5, 0] : 0
                }}
                transition={{ duration: 0.3 }}
              >
                <Quote className="w-8 h-8" />
              </motion.div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + i * 0.1, duration: 0.3 }}
                  >
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>
              
              <blockquote className="testimonial-quote text-white/80 italic mb-6 text-lg leading-relaxed">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="testimonial-author flex items-center gap-4">
                <motion.img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="author-avatar w-12 h-12 rounded-full object-cover border-2 border-white/10"
                  whileHover={{ scale: 1.1 }}
                  onError={(e) => {
                    const target = e.target;
                    target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.author)}&background=random&color=fff&size=48`;
                  }}
                />
                <div className="author-info flex-1">
                  <div className="author-name font-semibold text-white mb-1">
                    {testimonial.author}
                  </div>
                  <div className="author-title text-sm text-white/60">
                    {testimonial.title}
                  </div>
                </div>
              </div>
              
              <AnimatePresence>
                {index === activeTestimonial && (
                  <motion.div
                    className="absolute bottom-0 left-1/2 w-12 h-1 bg-gradient-to-r from-white/50 to-white/80 rounded-full"
                    initial={{ opacity: 0, scale: 0, x: "-50%" }}
                    animate={{ opacity: 1, scale: 1, x: "-50%" }}
                    exit={{ opacity: 0, scale: 0, x: "-50%" }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="flex justify-center gap-3 mt-12"
          variants={cardVariants}
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeTestimonial 
                  ? 'bg-white/80 scale-125' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
