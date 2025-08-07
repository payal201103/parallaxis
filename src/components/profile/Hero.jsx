import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { SocialLinks } from './SocialLinks';
import { ArrowUpRight, Phone } from 'lucide-react';

export const ProfileHero = ({ profileData, photoAlt }) => {
  const [currentSubtitle, setCurrentSubtitle] = useState(0);
  const { ref: statsRef, inView: statsInView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const subtitles = [
    'Transforming businesses through innovative technology',
    'Building scalable solutions for tomorrow',
    'Turning ideas into successful products',
    'Creating digital experiences that matter'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSubtitle((prev) => (prev + 1) % subtitles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [subtitles.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section className="hero min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center px-4 sm:px-8 lg:px-16 gap-8 lg:gap-16 relative z-10 backdrop-blur-sm py-16 md:py-0 container max-w-7xl mx-auto">
      <div className="order-1 lg:order-2">
        <motion.div 
          className="hero-visual flex flex-col items-center space-y-8 max-h-[634px] justify-between"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="profile-container flex flex-col items-center gap-4 w-full"
            variants={itemVariants}
          >
            <motion.img
              src={profileData.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"}
              alt={photoAlt}
              className="profile-image w-48 h-48 lg:w-64 lg:h-64 rounded-3xl object-cover border-2 border-white/10 transition-all duration-500 hover:border-white/30 backdrop-blur-sm"
              onError={(e) => {
                const target = e.target;
                target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            />
            
            {/* <motion.div 
              className="hero-badge inline-block px-6 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/80 backdrop-blur-sm"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              Yatharth Thaker, Director
            </motion.div> */}
            <motion.h1 
            className="text-4xl font-black leading-tight tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            Yatharth Thaker,
          </motion.h1>
            <motion.h2 
              className="text-3xl font-semibold text-white/80 text-left"
              variants={itemVariants}
            >
               Co-Founder
            </motion.h2>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <SocialLinks socialLinks={profileData.socialLinks} />
          </motion.div>
        </motion.div>
      </div>

      <div className="order-2 lg:order-1">
        <motion.div 
          className="hero-content flex flex-col justify-between h-full max-h-[634px] text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            Building Tomorrow's Digital Solutions
          </motion.h1>
          
          <motion.div 
            className="hero-subtitle text-xl sm:text-2xl text-white/70 mb-6 font-normal min-h-[2rem]"
            variants={itemVariants}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentSubtitle}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {subtitles[currentSubtitle]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          
          <motion.p 
            className="value-proposition text-base sm:text-lg text-white/60 mb-12 leading-relaxed max-w-[500px] mx-auto lg:mx-0"
            variants={itemVariants}
          >
            I help companies scale from idea to millions of users by building robust, 
            scalable technology solutions. With 8+ years of experience, I've led teams 
            that delivered products used by over 100K+ users worldwide.
          </motion.p>
          
          <motion.div 
            className="hero-cta flex flex-col sm:flex-row gap-4 mb-12 justify-center lg:justify-start"
            variants={itemVariants}
          >
            <motion.a
              href="#services"
              className="btn-primary bg-white text-black px-8 py-4 rounded-full font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 backdrop-blur-sm group"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.a>
            
            <motion.a
              href="#contact"
              className="btn-secondary bg-white/5 text-white px-8 py-4 rounded-full font-semibold border-2 border-white/30 inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/10 hover:border-white/50 backdrop-blur-sm group"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="w-4 h-4" />
              <span>Schedule a Call</span>
            </motion.a>
          </motion.div>
          
          <motion.div 
            ref={statsRef}
            className="quick-stats flex flex-wrap gap-8 justify-center lg:justify-start"
            variants={itemVariants}
          >
            <div className="stat text-center lg:text-left">
              <div className="stat-number text-2xl sm:text-3xl font-bold text-white mb-1">
                {statsInView && <CountUp end={100} suffix="K+" duration={2} />}
              </div>
              <div className="stat-label text-sm text-white/60">Users Impacted</div>
            </div>
            
            <div className="stat text-center lg:text-left">
              <div className="stat-number text-2xl sm:text-3xl font-bold text-white mb-1">
                {statsInView && <CountUp end={50} suffix="+" duration={2} />}
              </div>
              <div className="stat-label text-sm text-white/60">Projects Delivered</div>
            </div>
            
            <div className="stat text-center lg:text-left">
              <div className="stat-number text-2xl sm:text-3xl font-bold text-white mb-1">
                {statsInView && <CountUp end={8} suffix="+" duration={2} />}
              </div>
              <div className="stat-label text-sm text-white/60">Years Experience</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
