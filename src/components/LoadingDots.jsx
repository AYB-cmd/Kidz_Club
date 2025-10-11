import { motion } from "framer-motion";

const LoadingDots = () => {
  const dot = {
    animate: { y: [0, -10, 0] },
    transition: { duration: 0.6, repeat: Infinity, repeatDelay: 0.2 },
  };

  return (
    <div className="flex justify-center items-center gap-2 h-full">
      <motion.div className="w-3 h-3 bg-purple-500 rounded-full" {...dot} />
      <motion.div className="w-3 h-3 bg-purple-500 rounded-full" {...dot} transition={{ ...dot.transition, delay: 0.2 }} />
      <motion.div className="w-3 h-3 bg-purple-500 rounded-full" {...dot} transition={{ ...dot.transition, delay: 0.4 }} />
    </div>
  );
};

export default LoadingDots;