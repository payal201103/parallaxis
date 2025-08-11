import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const DotGridLoader = ({ onComplete, companyLogo }) => {
    const [animationStage, setAnimationStage] = useState('logo');
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const updateSize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    useEffect(() => {
        const sequence = async () => {
            // Stage 1: Logo appears and dot grid expands from center (0-0.1s)
            await new Promise(resolve => setTimeout(resolve, 300));
            setAnimationStage('logoWithGrid');

            // Stage 2: Wait for dot grid to complete and stay visible (0.1-0.7s)
            await new Promise(resolve => setTimeout(resolve, 1200));
            setAnimationStage('logoExpand');

            // Stage 3: Logo expands and everything disappears (0.7-1s)
            await new Promise(resolve => setTimeout(resolve, 800));
            onComplete();
        };

        sequence();
    }, [onComplete]);

    const gridProps = useMemo(() => {
        const isMobile = windowSize.width < 768;
        const dotSize = isMobile ? 2 : 3;
        const spacing = isMobile ? 30 : 40;
        
        const cols = Math.min(Math.ceil(windowSize.width / spacing) + 2, 50);
        const rows = Math.min(Math.ceil(windowSize.height / spacing) + 2, 35);

        return { dotSize, spacing, cols, rows };
    }, [windowSize]);

    const dots = useMemo(() => {
        if (!windowSize.width || !windowSize.height) return [];
        
        const { spacing, cols, rows } = gridProps;
        const dotArray = [];

        const centerX = windowSize.width / 2;
        const centerY = windowSize.height / 2;
        
        const maxDistance = Math.sqrt(
            Math.pow(Math.max(centerX, windowSize.width - centerX), 2) + 
            Math.pow(Math.max(centerY, windowSize.height - centerY), 2)
        );

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = col * spacing;
                const y = row * spacing;
                
                const distance = Math.sqrt(
                    Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
                );
                
                const delay = (distance / maxDistance) * 1;

                dotArray.push({
                    id: `${row}-${col}`,
                    x,
                    y,
                    delay,
                    distance
                });
            }
        }

        return dotArray;
    }, [gridProps, windowSize.width, windowSize.height]);

    const containerVariants = {
        logo: {
            opacity: 1,
            transition: { duration: 0.1 }
        },
        logoWithGrid: {
            opacity: 1,
            transition: { duration: 0.8 }
        },
        logoExpand: {
            opacity: 1,
            transition: { duration: 0.4 }
        },
        fadeOut: {
            opacity: 0,
            transition: {
                duration: 0.8,
                ease: "easeInOut"
            }
        }
    };

    const dotVariants = {
        hidden: {
            scale: 0,
            opacity: 0,
        },
        expanding: (delay) => ({
            scale: 1,
            opacity: 0.6,
            transition: {
                duration: 0.3,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }),
        visible: {
            scale: 1,
            opacity: 0.6,
            transition: {
                duration: 0.15,
                ease: "easeInOut"
            }
        },
        fadeOut: {
            scale: 1,
            opacity: 0,
            transition: {
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const logoVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        },
        expand: {
            opacity: 0,
            scale: 8,
            transition: {
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const getCurrentDotAnimation = useCallback(() => {
        switch (animationStage) {
            case 'logoWithGrid':
                return 'expanding';
            case 'logoExpand':
                return 'fadeOut'; // Fade out dots when logo scales up
            default:
                return 'hidden';
        }
    }, [animationStage]);

    if (windowSize.width === 0) {
        return (
            <div className="fixed inset-0 bg-black z-50 flex items-center justify-center"></div>
        );
    }

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black z-50 overflow-hidden"
                variants={containerVariants}
                initial="logo"
                animate={animationStage}
                exit="fadeOut"
                onAnimationComplete={(definition) => {
                    if (definition === 'fadeOut') {
                        onComplete();
                    }
                }}
            >
                <div 
                    className="absolute inset-0 will-change-transform" 
                    style={{ transform: 'translateZ(0)' }}
                >
                    {dots.map((dot) => (
                        <motion.div
                            key={dot.id}
                            className="absolute rounded-full bg-white"
                            style={{
                                left: dot.x,
                                top: dot.y,
                                width: gridProps.dotSize,
                                height: gridProps.dotSize,
                                willChange: 'transform, opacity',
                                transform: 'translateZ(0)',
                            }}
                            variants={dotVariants}
                            initial="hidden"
                            animate={getCurrentDotAnimation()}
                            custom={dot.delay}
                        />
                    ))}
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        variants={logoVariants}
                        initial="hidden"
                        animate={
                            animationStage === 'logo' || animationStage === 'logoWithGrid'
                                ? 'visible' 
                                : animationStage === 'logoExpand' 
                                    ? 'expand' 
                                    : 'hidden'
                        }
                        className="relative will-change-transform"
                        style={{ transform: 'translateZ(0)' }}
                    >
                        <div className="relative">
                            {(animationStage === 'logo' || animationStage === 'logoWithGrid') && (
                                <motion.div
                                    className="absolute inset-0 rounded-2xl will-change-transform"
                                    style={{
                                        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                                        filter: 'blur(20px)',
                                        transform: 'scale(2) translateZ(0)'
                                    }}
                                    animate={{
                                        opacity: [0, 0.6, 0.8, 0.6],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        repeatType: "reverse",
                                        ease: "easeInOut"
                                    }}
                                />
                            )}

                            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                                {companyLogo ? (
                                    <img
                                        src={companyLogo}
                                        alt="Company Logo"
                                        className="w-36 h-36 rounded-2xl object-contain"
                                        style={{ willChange: 'transform' }}
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'flex';
                                        }}
                                    />
                                ) : null}
                                <div 
                                    className="w-36 h-36 hidden items-center justify-center text-white/80 text-xl font-bold"
                                    style={{ display: companyLogo ? 'none' : 'flex' }}
                                >
                                    LOGO
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <motion.div
                        className="flex space-x-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                            opacity: animationStage === 'logoExpand' ? 0 : 1, 
                            y: 0 
                        }}
                        transition={{ delay: 0.05 }}
                        style={{ willChange: 'transform, opacity' }}
                    >
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 bg-white/40 rounded-full"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.4, 1, 0.4],
                                }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: i * 0.15,
                                    ease: "easeInOut"
                                }}
                                style={{ willChange: 'transform, opacity' }}
                            />
                        ))}
                    </motion.div>
                </div>

                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.015]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }}
                />
            </motion.div>
        </AnimatePresence>
    );
};