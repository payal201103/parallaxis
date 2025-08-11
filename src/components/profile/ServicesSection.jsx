import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { LayoutDashboard, ScrollText, TrendingUp, Check, ArrowRight } from 'lucide-react';

// Icon mapping for dynamic icons
const iconMap = {
  'layout-dashboard': <LayoutDashboard className="w-6 h-6" />,
  'scroll-text': <ScrollText className="w-6 h-6" />,
  'trending-up': <TrendingUp className="w-6 h-6" />,
  'check': <Check className="w-6 h-6" />,
  'arrow-right': <ArrowRight className="w-6 h-6" />
};

export const ServicesSection = ({ profileData }) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  // Use dynamic services from profileData, fallback to default
  const services = profileData.services && profileData.services.length > 0
    ? profileData.services.map(service => ({
      ...service,
      icon: iconMap[service.iconName] || <LayoutDashboard className="w-6 h-6" />
    }))
    : [
      {
        title: 'Product Strategy',
        description: 'Turn your idea into a winning product strategy with proper market validation, competitive analysis, and technical roadmap.',
        features: [
          'Market research & validation',
          'Technical feasibility analysis',
          'Product roadmap creation',
          'Go-to-market strategy'
        ],
        icon: <LayoutDashboard className="w-6 h-6" />,
        cta: 'Get Started'
      },
      {
        title: 'MVP Development',
        description: 'Build your Minimum Viable Product with modern tech stack, designed to scale from day one without technical debt.',
        features: [
          'Full-stack development',
          'Scalable architecture',
          'Mobile-first approach',
          'CI/CD implementation'
        ],
        icon: <ScrollText className="w-6 h-6" />,
        cta: 'Build MVP'
      },
      {
        title: 'Scale & Optimize',
        description: 'Already have a product? Let\'s optimize it for growth, improve performance, and prepare it for millions of users.',
        features: [
          'Performance optimization',
          'Infrastructure scaling',
          'Code refactoring',
          'Team augmentation'
        ],
        icon: <TrendingUp className="w-6 h-6" />,
        cta: 'Scale Now'
      }
    ];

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
      className="scroll-section services bg-black/50 backdrop-blur-sm py-16 lg:py-24"
      id="services"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        <motion.h2
          className="section-title text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          variants={cardVariants}
        >
          How I Can Help Your Business
        </motion.h2>

        <motion.div
          className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card bg-white/[0.02] border border-white/10 rounded-3xl p-8 lg:p-10 relative overflow-hidden backdrop-blur-sm group hover:bg-white/[0.05] hover:border-white/20 transition-all duration-100 h-full flex flex-col"
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 300, damping: 10 }
              }}
            >
              <motion.div
                className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{
                  x: "100%",
                  transition: { duration: 0.6 }
                }}
              />

              <div className="service-header flex items-center gap-4 mb-6">
                <motion.div
                  className="service-icon w-16 h-16 bg-white/[0.05] rounded-2xl flex items-center justify-center text-white/80 group-hover:text-white group-hover:bg-white/[0.1] transition-all duration-300"
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="service-title text-xl sm:text-2xl font-bold text-white">
                  {service.title}
                </h3>
              </div>

              <div className='flex flex-col justify-between flex-1'>
                <div>
                  <p className="service-description text-white/70 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="service-features space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-center gap-3 text-white/60 text-sm"
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                        transition={{
                          delay: index * 0.2 + featureIndex * 0.1,
                          duration: 0.3
                        }}
                      >
                        <Check className="w-4 h-4 text-white/40 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="service-cta mt-auto">
                  <motion.a
                    href="#contact"
                    className="btn-secondary bg-white/5 text-white px-6 py-3 rounded-full font-semibold border border-white/20 inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm group w-full"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};