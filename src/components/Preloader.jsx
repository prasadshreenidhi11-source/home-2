import { useEffect, useState } from "react";
import "./Preloader.css";

function Preloader({ onFinish }) {
  const [fading, setFading] = useState(false);

  const handleComplete = () => {
    setFading(true);
  };

  useEffect(() => {
    if (!fading) return;
    const timer = setTimeout(() => {
      onFinish();
    }, 300);
    return () => clearTimeout(timer);
  }, [fading, onFinish]);

  return (
    <div
      className={`pp-preloader${fading ? " is-fading" : ""}`}
      aria-hidden="true"
    >
      <video
        className="pp-preloader-video"
        src="/videos/preloader.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleComplete}
        onError={handleComplete}
      />
    </div>
  );
}

export default Preloader;
