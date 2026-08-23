import { useEffect, useRef } from "react";
import "./MusicPlayer.css";

export default function MusicPlayer() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playAudio = async () => {
      try {
        audio.volume = 0.28;
        await audio.play();
      } catch (error) {
        console.log("Audio autoplay was blocked until user interaction.");
      }
    };

    playAudio();
  }, []);

  return (
    <div className="musicPlayer" aria-hidden="true">
      <audio ref={audioRef} autoPlay loop preload="auto">
        <source src="/wed_audio.mpeg" type="audio/mpeg" />
      </audio>
    </div>
  );
}