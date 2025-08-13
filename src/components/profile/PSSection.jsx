// components/Profile/ProblemSolutionSection.tsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, CheckCircle } from 'lucide-react';

export const ProblemSolutionSection = ({ profileData }) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  // Use dynamic problems from profileData, fallback to default
  const problems = profileData.problems && profileData.problems.length > 0
    ? profileData.problems
    : [
      'Poor technical architecture that doesn\'t scale',
      'Lack of proper product-market fit validation',
      'Inefficient development processes',
      'Wrong technology choices early on',
      'No clear path from MVP to scale',
      'Inadequate performance optimization',
      'Poor user experience design'
    ];

  // Use dynamic solutions from profileData, fallback to default
  const solutions = profileData.solutions && profileData.solutions.length > 0
    ? profileData.solutions
    : [
      { number: '01', title: 'Discovery', text: 'Understand your vision, market, and constraints' },
      { number: '02', title: 'Strategy', text: 'Create scalable architecture and roadmap' },
      { number: '03', title: 'Build', text: 'Rapid MVP development with future in mind' },
      { number: '04', title: 'Scale', text: 'Optimize, iterate, and grow to millions' }
    ];

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.section
      ref={ref}
      className="scroll-section problem-solution bg-zinc-950/80 border-t border-white/10 backdrop-blur-sm py-16 lg:py-24"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        <motion.h2
          className="section-title text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          variants={stepVariants}
        >
          The Real Challenge for Most Startups
        </motion.h2>

        <div className="problem-grid grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="problem-content flex flex-col justify-between h-full"
            variants={containerVariants}
          >
            {/* <motion.h3
              className="text-2xl sm:text-3xl text-white mb-8"
              variants={stepVariants}
            >
              The Real Challenge for Most Startups
            </motion.h3> */}
            <motion.h2
              className="text-lg sm:text-xl text-white mb-8"
            >
              Many promising ideas fail - not because the market rejects them, but because teams struggle to work as one.
            </motion.h2>

            <motion.ul
              className="problem-list space-y-4 mb-8"
              variants={containerVariants}
            >
              {problems.map((problem, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3 py-3 text-white/70 border-b border-white/5 last:border-b-0"
                  variants={itemVariants}
                  whileHover={{
                    x: 10,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <ArrowRight className="w-5 h-5 text-white/40 mt-0.5 flex-shrink-0" />
                  <span>{problem}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.a
              href="#services"
              className="btn-primary bg-white text-black px-8 py-4 rounded-full font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 backdrop-blur-sm group self-start"
              variants={stepVariants}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Learn How I Help</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          <motion.div
            className="solution-visual bg-white/[0.02] border border-white/10 rounded-3xl p-8 lg:p-12 text-center backdrop-blur-sm"
            variants={stepVariants}
          >
            <motion.h4
              className="text-white mb-8 text-xl sm:text-2xl font-semibold"
              variants={stepVariants}
            >
              My Proven Process
            </motion.h4>

            <motion.div
              className="solution-steps space-y-6"
              variants={containerVariants}
            >
              {solutions.map((step, index) => (
                <motion.div
                  key={index}
                  className="step bg-white/[0.03] p-6 rounded-2xl border-l-4 border-white/30 text-left group hover:bg-white/[0.05] transition-all duration-100"
                  variants={stepVariants}
                  whileHover={{
                    x: 5,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="step-number font-bold text-white text-lg">
                      {step.number}. {step.title}
                    </span>
                    <CheckCircle className="w-5 h-5 text-white/40 group-hover:text-white/60 transition-colors" />
                  </div>
                  <div className="step-text text-white/70 text-sm leading-relaxed">
                    {step.text}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};