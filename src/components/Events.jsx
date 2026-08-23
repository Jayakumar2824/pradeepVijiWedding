import "./Events.css";
import weddingData from "../data/weddingData";
import { FaGlassCheers, FaRing } from "react-icons/fa";

export default function Events() {
  return (
    <section id="events">

      <h2 className="title">Wedding Events</h2>

      <div className="events">

        {<div className="event-card">

          <FaGlassCheers size={40} />

          <h3>{weddingData.reception.title}</h3>

          <p>{weddingData.reception.date}</p>

          <p>{weddingData.reception.time}</p>

        </div>}

        <div className="event-card">

          <FaRing size={40} />

          <h3>{weddingData.wedding.title}</h3>

          <p>{weddingData.wedding.date}</p>

          <p>{weddingData.wedding.time}</p>

        </div>

        {/* <div className="event-card">

          <FaRing size={40} />

          <h3>{weddingData.haldi.title}</h3>

          <p>{weddingData.haldi.date}</p>

          <p>{weddingData.haldi.time}</p>

        </div> */}
      </div>

    </section>
  );
}