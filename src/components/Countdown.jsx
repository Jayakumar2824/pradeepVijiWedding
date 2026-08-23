import { useEffect, useState } from "react";
import "./Countdown.css";

export default function Countdown() {
  const weddingDate = new Date("2026-09-17T07:30:00");

  const getTimeLeft = () => {
    const difference = weddingDate - new Date();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown">
      <h2 className="title">Countdown To Our Wedding</h2>

      <div className="timer">
        <div className="box">
          <h1>{timeLeft.days}</h1>
          <span>Days</span>
        </div>

        <div className="box">
          <h1>{timeLeft.hours}</h1>
          <span>Hours</span>
        </div>

        <div className="box">
          <h1>{timeLeft.minutes}</h1>
          <span>Minutes</span>
        </div>

        <div className="box">
          <h1>{timeLeft.seconds}</h1>
          <span>Seconds</span>
        </div>
      </div>
    </section>
  );
}