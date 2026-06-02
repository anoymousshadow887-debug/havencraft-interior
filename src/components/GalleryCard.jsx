import React from "react";

const GalleryCard = ({
  image,
  title,
  description,
  active,
  setActive,
  index,
}) => {
  return (
    <div
      className={`gallery-card ${active === index ? "active" : ""}`}
      onMouseEnter={() => setActive(index)}
      onMouseLeave={() => setActive(null)}
    >
      <img src={image} alt="" />

      <div className="gallery-overlay">
        <h2>{title}</h2>

        <p>{description}</p>

        
      </div>
    </div>
  );
};

export default GalleryCard;