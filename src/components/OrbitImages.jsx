import React from "react";
import { motion } from "motion/react";

import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
];

const OrbitImages = () => {
  return (
    <div className="carousel-section">

      <div className="carousel">

        <motion.div
          className="carousel-track"
          animate={{
            rotateX: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {images.map((img, index) => {

            const angle = (360 / images.length) * index;

            return (
              <div
                key={index}
                className="carousel-card"
                style={{
                  transform: `
                    rotateX(${angle}deg)
                    translateZ(320px)
                  `,
                }}
              >
                <img src={img} alt="" />
              </div>
            );
          })}
        </motion.div>

      </div>

    </div>
  );
};

export default OrbitImages;