import React from "react";
import { motion } from "motion/react";

const About = () => {
  return (
    <motion.section
      className="about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >

      <div className="about-container">

        {/* TOP */}

        <motion.p
          className="small-text"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          About Our Studio
        </motion.p>

        {/* TITLE */}

        <motion.h1
          className="about-title"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Designing spaces that feel{" "}
          <span className="luxury-text">timeless</span>
        </motion.h1>

        {/* DESCRIPTION */}

        <motion.p
          className="about-description"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          At HavenCraft Studio, we believe interiors should evoke emotion,
          warmth, and sophistication. Our approach blends cinematic lighting,
          minimal architecture, and luxury aesthetics to create spaces that
          feel both modern and deeply personal.
        </motion.p>

        <motion.p
          className="about-description"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          From elegant living spaces to refined architectural concepts,
          every project is carefully crafted with attention to detail,
          premium textures, and timeless visual harmony.
        </motion.p>

        {/* STATS */}

        <motion.div
          className="about-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >

          <div className="stat-box">
            <h2>120+</h2>
            <p>Luxury Projects</p>
          </div>

          <div className="stat-box">
            <h2>10</h2>
            <p>Years Experience</p>
          </div>

          <div className="stat-box">
            <h2>48</h2>
            <p>Design Awards</p>
          </div>

        </motion.div>

      </div>

    </motion.section>
  );
};

export default About;