import React from "react";
import { motion } from "motion/react";
import OrbitImages from "./OrbitImages";

const Hero = () => {
  return (
    <section className="hero">

      {/* LEFT CONTENT */}

      <motion.div
        className="hero-left"
        initial={{
          x: -100,
          opacity: 0,
        }}
        animate={{
          x: 0,
          opacity: 1,
        }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
      >

        <motion.p
          className="small-text"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
        >
          Luxury Interior Studio
        </motion.p>

        {/* TITLE */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.6,
            duration: 1,
          }}
        >
          Interiors in{" "}
          <span className="luxury-text">motion</span>,
          <br />
          crafted with{" "}
          <span className="luxury-text">care</span>
        </motion.h1>

        {/* PARAGRAPH */}

        <motion.p
          className="hero-para"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1,
            duration: 0.8,
          }}
        >
          Timeless spaces designed with warmth,
          elegance, and cinematic modern aesthetics.
        </motion.p>

        {/* BUTTON */}

        <motion.button
          whileHover={{
            scale: 1.05,
            y: -4,
          }}
          whileTap={{
            scale: 0.96,
          }}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.2,
            duration: 0.7,
          }}
        >
          Explore Designs
        </motion.button>

      </motion.div>

      {/* RIGHT SIDE */}

      <OrbitImages />

    </section>
  );
};

export default Hero;