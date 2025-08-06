import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Calendar, ArrowRight, Sparkles } from 'lucide-react';

export const FinalCTASection = ({ email }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.section 
      ref={ref}
      className="scroll-section final-cta bg-black/50 text-center py-24 lg:py-32 backdrop-blur-sm relative overflow-hidden"
      id="contact"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
      
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      <div className="cta-content max-w-4xl mx-auto px-4 sm:px-8 relative z-10">
        <motion.div
          className="flex items-center justify-center gap-2 mb-6"
          variants={itemVariants}
        >
          <Sparkles className="w-6 h-6 text-white/60" />
          <span className="text-white/60 text-sm uppercase tracking-wider">Ready to get started?</span>
          <Sparkles className="w-6 h-6 text-white/60" />
        </motion.div>
        
        <motion.h2 
          className="cta-title text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent leading-tight"
          variants={itemVariants}
        >
          Ready to Build Something Amazing?
        </motion.h2>
        
        <motion.p 
          className="cta-subtitle text-lg sm:text-xl lg:text-2xl text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Let's discuss your project and turn your vision into reality. 
          Book a free 30-minute strategy call today.
        </motion.p>
        
        <motion.div 
          className="cta-buttons flex flex-col sm:flex-row gap-6 justify-center items-center"
          variants={itemVariants}
        >
          <motion.a
            href={`mailto:${email}`}
            className="btn-primary bg-white text-black px-10 py-5 rounded-full font-bold text-lg inline-flex items-center justify-center gap-3 transition-all duration-300 hover:bg-white/90 backdrop-blur-sm group shadow-2xl shadow-white/10 min-w-[280px]"
            whileHover={{ 
              y: -3, 
              scale: 1.05,
              boxShadow: "0 25px 50px rgba(255, 255, 255, 0.15)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail className="w-5 h-5" />
            <span>Book Strategy Call</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.a>
          
          <motion.a
            href="https://calendly.com/alexjohnson"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary bg-white/5 text-white px-10 py-5 rounded-full font-bold text-lg border-2 border-white/30 inline-flex items-center justify-center gap-3 transition-all duration-300 hover:bg-white/10 hover:border-white/50 backdrop-blur-sm group min-w-[280px]"
            whileHover={{ 
              y: -3, 
              scale: 1.05,
              borderColor: "rgba(255, 255, 255, 0.6)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            <Calendar className="w-5 h-5" />
            <span>View Calendar</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
        
        <motion.p 
          className="text-white/40 text-sm mt-8"
          variants={itemVariants}
        >
          No commitment required • Free consultation • Response within 24 hours
        </motion.p>
      </div>
      
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white/40 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </motion.section>
  );
};
