import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="navbar"
    >
      <h1 className="logo">HavenCraft</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;