import weddingData from "../data/weddingData";
import "./Location.css";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function Location() {
  return (
    <section id="location">

      <h2 className="title">
        Venue
      </h2>

      <div className="locationCard">

        <FaMapMarkerAlt size={45} />

        <h2>{weddingData.venue.name}</h2>

        <p>{weddingData.venue.address}</p>

        <a
          href={weddingData.venue.map}
          target="_blank"
          rel="noreferrer"
        >
          <button className="gold-btn">
            Navigate
          </button>
        </a>

      </div>

    </section>
  );
}