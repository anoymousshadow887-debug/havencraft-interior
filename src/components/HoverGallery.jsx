import React, { useState } from "react";
import GalleryCard from "./GalleryCard";

import living from "../assets/living.jpeg";
import bedroom from "../assets/bedroom.jpeg";
import kitchen from "../assets/kitchen.jpeg";

const HoverGallery = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="hover-gallery">
      <GalleryCard
        image={living}
        title="Luxury Living"
        description="Elegant living spaces with warm textures."
        active={active}
        setActive={setActive}
        index={0}
      />

      <GalleryCard
        image={bedroom}
        title="Luxury Bedroom"
        description="Comfort and sophistication combined."
        active={active}
        setActive={setActive}
        index={1}
      />

      <GalleryCard
        image={kitchen}
        title="Modern Kitchen"
        description="Timeless craftsmanship and premium finishes."
        active={active}
        setActive={setActive}
        index={2}
      />
    </section>
  );
};

export default HoverGallery;