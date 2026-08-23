import "./Hero.css";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="overlay"></div>

      <motion.div
        className="heroContent"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        <p className="heroTag">Wedding Invitation</p>

        <h1>Pradeep Kumar</h1>

        <h1>Vijayalakshmi</h1>

        <h3>Request the honour of your presence</h3>

        <button
          className="gold-btn"
          onClick={() =>
            document
              .getElementById("events")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          View Invitation
        </button>
      </motion.div>
    </section>
  );
}