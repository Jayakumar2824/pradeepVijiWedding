import { FaChevronDown } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ScrollDown() {
  return (
    <motion.div
      animate={{
        y: [0, 15, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.2,
      }}
      style={{
        position: "absolute",
        bottom: 25,
        left: "50%",
        transform: "translateX(-50%)",
        color: "white",
        fontSize: 26,
      }}
    >
      <FaChevronDown />
    </motion.div>
  );
}