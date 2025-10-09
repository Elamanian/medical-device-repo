import { useState, useEffect } from "react";
import "./Home.css";

const images = [
  "/devices/device1.webp",
  "/devices/device2.png",
  "/devices/device3.webp",
  "/devices/device4.webp",
  "/devices/device5.webp",
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="home">
        {/* Banner Section */}
        <div className="home-banner">
          <div className="banner-overlay">
            <h1>Welcome to Medics Inventory</h1>
            <p>Manage and monitor your medical devices efficiently.</p>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="carousel-container">
          <button className="carousel-btn prev" onClick={prevSlide}>
            &#10094;
          </button>
          <div className="carousel-slide">
            <img src={images[current]} alt={`Device ${current + 1}`} />
          </div>
          <button className="carousel-btn next" onClick={nextSlide}>
            &#10095;
          </button>
        </div>
        {/* Footer */}
        {/* <footer className="home-footer">
          <p>Contact us: kibr5418@gmail.com | +251 918 992 763</p>
          <p>&copy; 2025 Medics Inventory. All rights reserved.</p>
        </footer> */}
      </div>
    </>
  );
}
