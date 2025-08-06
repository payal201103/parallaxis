import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter, Globe } from 'lucide-react';

export const SocialLinks = ({ socialLinks }) => {
  const socialItems = [
    {
      name: 'LinkedIn',
      url: socialLinks.linkedin,
      icon: <Linkedin className="w-6 h-6" />,
      handle: 'Connect with me',
      color: '#0077b5'
    },
    {
      name: 'GitHub',
      url: socialLinks.github,
      icon: <Github className="w-6 h-6" />,
      handle: 'View my code',
      color: '#333'
    },
    {
      name: 'Twitter',
      url: socialLinks.twitter,
      icon: <Twitter className="w-6 h-6" />,
      handle: 'Follow updates',
      color: '#1da1f2'
    },
    {
      name: 'Website',
      url: socialLinks.website,
      icon: <Globe className="w-6 h-6" />,
      handle: 'Visit my site',
      color: '#ff6b6b'
    }
  ]
  // .filter(item => item.url && item.url !== '#');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <motion.div 
      className="social-links grid grid-cols-2 gap-4 w-full max-w-[400px]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {socialItems.map((social, index) => (
        <motion.a
          key={index}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-card group relative overflow-hidden bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-center transition-all duration-300 backdrop-blur-sm flex flex-col items-center justify-center hover:bg-white/[0.05] hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent"
          variants={itemVariants}
          whileHover={{ 
            y: -8, 
            scale: 1.02,
            transition: { type: "spring", stiffness: 400, damping: 10 }
          }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div 
            className="absolute inset-0 -translate-x-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)'
            }}
            whileHover={{
              translateX: '200%',
              transition: { duration: 0.6 }
            }}
          />
          
          <motion.div 
            className="social-icon mb-3 text-white/80 group-hover:text-white transition-colors duration-300"
            whileHover={{ 
              scale: 1.1,
              rotate: [0, -10, 10, 0],
              transition: { duration: 0.3 }
            }}
          >
            {social.icon}
          </motion.div>
          
          <div className="social-title font-semibold text-white text-sm mb-1">
            {social.name}
          </div>
          <div className="social-handle text-white/60 text-xs">
            {social.handle}
          </div>
          
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <motion.div
              className="absolute inset-0 bg-white/10 rounded-full scale-0"
              whileHover={{
                scale: 2,
                opacity: [0, 0.3, 0],
                transition: { duration: 0.6 }
              }}
              style={{ originX: 0.5, originY: 0.5 }}
            />
          </div>
        </motion.a>
      ))}
    </motion.div>
  );
};
