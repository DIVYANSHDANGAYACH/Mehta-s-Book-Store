import { motion } from "framer-motion";

const PageShell = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.35 }}
  >
    {children}
  </motion.main>
);

export default PageShell;

