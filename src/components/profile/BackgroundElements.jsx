import { motion, useScroll, useTransform } from 'framer-motion';

export const BackgroundElements = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '70%']);

  return (
    <div className="background-container fixed inset-0 pointer-events-none">
      <div className="grid-pattern absolute inset-0 opacity-50" 
           style={{
             backgroundImage: `
               linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
               linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
             `,
             backgroundSize: '50px 50px'
           }} />
      
      <motion.div 
        className="light-rays absolute inset-0"
        style={{ y: y1 }}
        animate={{ 
          background: [
            'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.08) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="floating-orbs absolute inset-0">
        <motion.div 
          className="orb absolute w-[200px] h-[200px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
            top: '20%',
            left: '10%',
            y: y2
          }}
          animate={{
            x: [0, 10, -5, 10, 0],
            y: [0, -20, -10, -30, 0],
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 0
          }}
        />
        
        <motion.div 
          className="orb absolute w-[150px] h-[150px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
            top: '60%',
            right: '15%',
            y: y1
          }}
          animate={{
            x: [0, -15, 10, -15, 0],
            y: [0, -15, -25, -10, 0],
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        <motion.div 
          className="orb absolute w-[100px] h-[100px] rounded-full hidden md:block"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
            bottom: '20%',
            left: '60%',
            y: y3
          }}
          animate={{
            x: [0, 5, -10, 15, 0],
            y: [0, -25, -5, -20, 0],
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 4
          }}
        />
      </div>
    </div>
  );
};
