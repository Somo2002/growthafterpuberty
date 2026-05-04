import { motion } from "motion/react";

export const DoodleLine = ({ className }: { className?: string }) => (
  <motion.svg
    width="120"
    height="20"
    viewBox="0 0 120 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    initial={{ pathLength: 0, opacity: 0 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 1, ease: "easeInOut" }}
  >
    <path
      d="M2 10C2 10 30 2 60 10C90 18 118 10 118 10"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </motion.svg>
);
