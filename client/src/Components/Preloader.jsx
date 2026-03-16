import { useState, useEffect } from "react";
import "./Preloader.css";

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // 2.5 seconds for a premium feel
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="preloader-overlay">
      <div className="preloader-content">
        <h1 className="preloader-logo">
          EDUCATION<span>HUB</span>
        </h1>
        <div className="loader-line"></div>
        <p>Empowering Your Future...</p>
      </div>
    </div>
  );
};

export default Preloader;
