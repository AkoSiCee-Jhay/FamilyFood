export const pageVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
};

export const pageTransition = {
  duration: 0.4,
  ease: [0.25, 0.1, 0.25, 1.0]
};