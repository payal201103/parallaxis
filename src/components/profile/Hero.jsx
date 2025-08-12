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

  const subtitles = profileData.subTitles && profileData.subTitles.length > 0
    ? profileData.subTitles
    : [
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


  const generateVCF = () => {
    const getSafeString = (value) => {
      if (!value) return '';
      if (typeof value === 'string') return value;
      if (typeof value === 'object') return JSON.stringify(value);
      return String(value);
    };

    const getSocialUrls = () => {
      if (!profileData.socialLinks) return [];

      const socialUrls = [];

      if (profileData.socialLinks.phone && profileData.socialLinks.phone !== '#') {
        socialUrls.push({
          type: 'PHONE',
          url: profileData.socialLinks.phone
            ? profileData.socialLinks.phone
            : `${profileData.socialLinks.phone}`
        })
      }

      if (profileData.socialLinks.email && profileData.socialLinks.email !== '#') {
        socialUrls.push({
          type: 'EMAIL',
          url: profileData.socialLinks.email
            ? profileData.socialLinks.email
            : `${profileData.socialLinks.email}`
        })
      }
      if (profileData.socialLinks.linkedin && profileData.socialLinks.linkedin !== '#') {
        socialUrls.push({
          type: 'LINKEDIN',
          url: profileData.socialLinks.linkedin.startsWith('http')
            ? profileData.socialLinks.linkedin
            : `${profileData.socialLinks.linkedin}`
        });
      }

      if (profileData.socialLinks.whatsapp && profileData.socialLinks.whatsapp !== '#') {
        socialUrls.push({
          type: 'WHATSAPP',
          url: `${profileData.socialLinks.whatsapp.replace(/\D/g, '')}`
        });
      }

      if (profileData.socialLinks.calendy && profileData.socialLinks.calendy !== '') {
        socialUrls.push({
          type: 'CALENDLY',
          url: profileData.socialLinks.calendy.startsWith('http')
            ? profileData.socialLinks.calendy
            : `${profileData.socialLinks.calendy}`
        });
      }

      return socialUrls;
    };

    const socialUrls = getSocialUrls();

    // Build VCard data array
    const vCardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${getSafeString(profileData.name) || 'Yatharth Thaker'}`,
      profileData.name ? `N:${getSafeString(profileData.name).split(' ').reverse().join(';')}` : 'N:Thaker;Yatharth',
      `TITLE:${getSafeString(profileData.jobTitle) || 'Director'}`,
    ];

    if (profileData.company) {
      vCardLines.push(`ORG:${getSafeString(profileData.company)}`);
    }

    if (profileData.website) {
      vCardLines.push(`URL;TYPE=WORK:${getSafeString(profileData.website)}`);
    }

    socialUrls.forEach((social) => {
      vCardLines.push(`URL;TYPE=${social.type}:${social.url}`);
    });

    if (profileData.address) {
      vCardLines.push(`ADR;TYPE=WORK:;;${getSafeString(profileData.address)};;;;`);
    }

    if (profileData.description) {
      vCardLines.push(`NOTE:${getSafeString(profileData.description)}`);
    } else if (profileData.bio) {
      vCardLines.push(`NOTE:${getSafeString(profileData.bio)}`);
    }

    if (profileData.photo && !profileData.photo.includes('placeholder')) {
      vCardLines.push(`PHOTO;VALUE=URI:${getSafeString(profileData.photo)}`);
    }

    if (profileData.title && profileData.title !== profileData.jobTitle) {
      vCardLines.push(`X-HERO-TITLE:${getSafeString(profileData.title)}`);
    }

    if (profileData.stats && profileData.stats.length > 0) {
      profileData.stats.forEach((stat, index) => {
        if (stat.number && stat.label) {
          vCardLines.push(`X-STAT-${index + 1}:${stat.number}${stat.suffix || ''} ${stat.label}`);
        }
      });
    }

    vCardLines.push('END:VCARD');

    const vCardData = vCardLines.join('\n');
    console.log('Generated VCard:', vCardData);

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(getSafeString(profileData.name) || 'contact').replace(/\s+/g, '_')}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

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

            <motion.div
              className="profile-name text-center"
              variants={itemVariants}
            >
              <motion.h1
                className="text-2xl font-black leading-tight tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
                variants={itemVariants}
              >
                {profileData.name && profileData.jobTitle
                  ? `${profileData.name},`
                  : 'Yatharth Thaker,'
                }
              </motion.h1>
              <motion.h2
                className="text-2xl font-black leading-tight tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
                variants={itemVariants}>
                {profileData.jobTitle || 'Director'}
              </motion.h2>
            </motion.div>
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
            {profileData.title || 'Building Tomorrow\'s Digital Solutions'}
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
            {profileData.description ||
              'I help companies scale from idea to millions of users by building robust, scalable technology solutions. With 8+ years of experience, I\'ve led teams that delivered products used by over 100K+ users worldwide.'
            }
          </motion.p>

          <motion.div
            className="hero-cta flex flex-col sm:flex-row gap-4 mb-12 justify-center lg:justify-start"
            variants={itemVariants}
          >
            <motion.button
              onClick={generateVCF}
              className="btn-primary bg-white text-black px-8 py-4 rounded-full font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 backdrop-blur-sm group"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Save Contact</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>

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

          {/* Fixed Stats Section - Changed `stats.label` to `stat.label` */}
          {profileData.stats && profileData.stats.length > 0 && (
            <motion.div
              ref={statsRef}
              className="quick-stats flex flex-wrap gap-8 justify-center lg:justify-start"
              variants={itemVariants}
            >
              {profileData.stats.map((stat, index) => (
                <div key={index} className="stat text-center lg:text-left">
                  <div className="stat-number text-2xl sm:text-3xl font-bold text-white mb-1">
                    {statsInView && (
                      <CountUp
                        end={stat.number || 0}
                        suffix={stat.suffix || ""}
                        duration={2}
                        delay={index * 0.2}
                      />
                    )}
                  </div>
                  <div className="stat-label text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};