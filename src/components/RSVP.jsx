import "./RSVP.css";
import { FaHeart } from "react-icons/fa";

export default function RSVP() {
  return (
    <section id="rsvp">

      <h2 className="title">
        Your Presence Is Our Gift
      </h2>

      <div className="rsvpCard">

        <FaHeart
          size={50}
          color="#FFD54F"
        />

        <p>
          We would be delighted to celebrate
          this joyful occasion with you.
        </p>

        <button className="gold-btn">
          See You There ❤️
        </button>

      </div>

    </section>
  );
}