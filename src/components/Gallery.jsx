import "./Gallery.css";

const images = [
  "/wed_5.JPG",
  "/wed_1.JPG",
  "/wed_6.jpeg",
  "/wed_4.JPG"
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallerySection">
      <h2 className="title">Our Beautiful Moments</h2>

      <div className="galleryGrid">
        {images.map((image, index) => (
          <div className="galleryCard" key={index}>
            <img src={image} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}