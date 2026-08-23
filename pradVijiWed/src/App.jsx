import "../src/components/styles/global.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Couple from "./components/Couple";
import Countdown from "./components/Countdown";
import Events from "./components/Events";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import FloatingFlowers from "./components/FloatingFlowers";
import Decorations from "./components/Decorations";
  
function App() {
  return (
    <div className="app">

      <FloatingFlowers />

      <MusicPlayer />

      <Navbar />

      <Decorations />

      <Hero />

      <Couple />

      <Countdown />

      <Events />

      <Gallery />

      <Location />

      <RSVP />

      <Footer />

    </div>
  );
}

export default App;