import React, { useState, useEffect, useRef } from "react";
import "./ImageSlider.css";

export default function ImageSlider() {
  // 🖼️ Default images
  const defaultImages = [
    "https://picsum.photos/id/1018/1000/600/",
    "https://picsum.photos/id/1015/1000/600/",
    "https://picsum.photos/id/1019/1000/600/",
  ];

  const [images, setImages] = useState(defaultImages);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fileInputRef = useRef(null);

  // Handle file input change
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const urls = files.map((file) => URL.createObjectURL(file));
      setImages(urls);
      setCurrentIndex(0);
    }
  };

  // Next and Previous
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, [images]); // restart timer if images change

  return (
    <div className="slider-container">
      <h1 style={{ textAlign: "center", marginBottom: "16px" }}>
        Dynamic Image Slider
      </h1>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleImageChange}
        ref={fileInputRef}
        style={{ display: "none" }}
      />
      <button
        className="choose-file-btn"
        onClick={() => fileInputRef.current && fileInputRef.current.click()}
        style={{
          marginBottom: "16px",
          padding: "10px 24px",
          borderRadius: "6px",
          border: "none",
          background: "#333",
          color: "#fff",
          fontSize: "1rem",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          transition: "background 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#555")}
        onMouseOut={(e) => (e.currentTarget.style.background = "#333")}
      >
        Choose Images
      </button>
      <button className="arrow left" onClick={prevSlide}>
        ❮
      </button>
      <div className="slide">
        <img src={images[currentIndex]} alt={`Slide ${currentIndex}`} />
      </div>
      <button className="arrow right" onClick={nextSlide}>
        ❯
      </button>

      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={index === currentIndex ? "dot active" : "dot"}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}
