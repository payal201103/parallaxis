import { motion } from 'framer-motion';
import { Linkedin, MessageSquareShare, PhoneCall, Mail } from 'lucide-react';

export const SocialLinks = ({ socialLinks }) => {
  // Clean phone number - remove all non-numeric characters
  const cleanPhone = socialLinks.whatsapp?.replace(/\D/g, '') || '';
  const cleanCallPhone = socialLinks.phone?.replace(/\D/g, '') || '';

  const socialItems = [
    {
      name: 'LinkedIn',
      url: socialLinks.linkedin,
      icon: <Linkedin className="w-6 h-6" />,
      handle: 'Connect with me',
      color: '#0077b5'
    },
    {
      name: 'WhatsApp',
      url: `https://api.whatsapp.com/send?phone=91${cleanPhone}`,
      icon: <MessageSquareShare className="w-6 h-6" />,
      handle: 'Chat with me',
      color: '#25D366'
    },
    {
      name: 'Call',
      url: `tel:+91${cleanCallPhone}`,
      icon: <PhoneCall className="w-6 h-6" />,
      handle: socialLinks.phone,
      color: '#1da1f2'
    },
    {
      name: 'Email',
      url: `mailto:${socialLinks.email}`,
      icon: <Mail className="w-6 h-6" />,
      handle: socialLinks.email,
      color: '#EA4335'
    }
  ];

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
          className="social-card group relative overflow-hidden bg-white/90 border border-gray-200 rounded-2xl p-6 text-center transition-all duration-300 backdrop-blur-sm flex flex-col items-center justify-center focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-transparent"
          variants={itemVariants}
          whileHover={{
            y: -5,
            scale: 1.01,
          }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Fixed gradient animation - now runs once per hover */}
          <motion.div
            className="absolute inset-0 -translate-x-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.1), transparent)'
            }}
            initial={{ translateX: '-100%' }}
            whileHover={{
              translateX: '200%',
              transition: { duration: 0.6, ease: "easeInOut" }
            }}
          />

          <motion.div
            className="social-icon mb-3 text-black/80 group-hover:text-black transition-colors duration-100"
            whileHover={{
              scale: 1.1,
              rotate: [0, -10, 10, 0],
              transition: { duration: 0.3 }
            }}
          >
            {social.icon}
          </motion.div>

          <div className="social-title font-bold text-black text-sm mb-1">
            {social.name}
          </div>
          <div className="social-handle text-black/60 text-xs">
            {social.handle}
          </div>

          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <motion.div
              className="absolute inset-0 bg-black/10 rounded-full scale-0"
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