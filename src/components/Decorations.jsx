import "./Decorations.css";

export default function Decorations() {
  return (
    <>
      {/* Top Thoranam */}
      {/* <div className="thoranam">
        {Array.from({ length: 20 }).map((_, index) => (
          <span key={index}>🥭</span>
        ))}
      </div> */}

      {/* Left Lamp */}
      <div className="lamp leftLamp">
        🪔
      </div>

      {/* Right Lamp */}
      <div className="lamp rightLamp">
        🪔
      </div>
    </>
  );
}