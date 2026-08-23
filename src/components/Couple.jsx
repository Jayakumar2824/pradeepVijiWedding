import "./Couple.css";
import weddingData from "../data/weddingData";
import { motion } from "framer-motion";

export default function Couple() {
  return (
    <section id="couple" className="coupleSection">

      <motion.h2
        className="title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        The Wedding Couple
      </motion.h2>

      <motion.div
        className="photoFrame"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/wed_2.JPG"
          alt="Bride and Groom"
        />
      </motion.div>

      <h1 className="goldName">
        {weddingData.groom}
      </h1>

      <div className="heartIcon">
        ❤️
      </div>

      <h1 className="goldName">
        {weddingData.bride}
      </h1>

      <p className="coupleText">
        Together with our beloved families,
        we warmly invite you to celebrate
        the beginning of our beautiful journey.
      </p>

    </section>
  );
}