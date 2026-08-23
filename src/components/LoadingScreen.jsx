import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.5, duration: 1 }}
      style={{
        position: "fixed",
        inset: 0,
        background: "#111",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <motion.h1
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          color: "#FFD700",
          fontSize: "42px",
          letterSpacing: "5px",
        }}
      >
        P ❤️ V
      </motion.h1>
    </motion.div>
  );
}