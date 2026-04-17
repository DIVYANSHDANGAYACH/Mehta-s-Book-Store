import { motion } from "framer-motion";

const LoaderScreen = ({ progress }) => (
  <motion.div
    className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-hero"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.5 } }}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="text-center"
    >
      <p className="font-title text-4xl font-bold tracking-wide text-white sm:text-6xl">
        Mehta&apos;s <span className="gold-text">Book Store</span>
      </p>
      <p className="mt-4 text-sm tracking-[0.3em] text-white/70">PREMIUM READING EXPERIENCE</p>
    </motion.div>
    <div className="mt-12 w-[280px] rounded-full border border-white/20 bg-black/30 p-1 sm:w-[360px]">
      <motion.div
        className="h-2 rounded-full bg-gradient-to-r from-yellow-200 via-gold to-yellow-500"
        animate={{ width: `${progress}%` }}
        transition={{ ease: "easeOut", duration: 0.3 }}
      />
    </div>
    <p className="mt-4 text-sm text-white/80">{progress}%</p>
  </motion.div>
);

export default LoaderScreen;

