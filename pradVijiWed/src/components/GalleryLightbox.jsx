import { useState } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  "/gallery/1.jpg",
  "/gallery/2.jpg",
  "/gallery/3.jpg",
  "/gallery/4.jpg",
];

export default function GalleryLightbox() {
  const [currentIndex, setCurrentIndex] = useState(null);

  const close = () => setCurrentIndex(null);

  const next = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <section className="section" id="gallery">
      <h2>Our Gallery</h2>

      <div className="gallery">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      {currentIndex !== null && (
        <div className="lightbox" onClick={close}>
          <button className="closeBtn" onClick={close}>
            <FaTimes />
          </button>

          <button className="leftBtn" onClick={prev}>
            <FaChevronLeft />
          </button>

          <img
            src={images[currentIndex]}
            alt=""
            className="lightboxImage"
          />

          <button className="rightBtn" onClick={next}>
            <FaChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}