import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import showcase from "../assets/showcase.jpeg";

gsap.registerPlugin(ScrollTrigger);

const FurnitureSection = () => {
  const imageRef = useRef();
  const textRef = useRef();

  useGSAP(() => {

    gsap.fromTo(
      imageRef.current,
      {
        y: 80,
        opacity: 0
      },
      {
        y: -40,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      }
    );

    gsap.fromTo(
      textRef.current,
      {
        y: -80,
        opacity: 0
      },
      {
        y: 40,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      }
    );

  });

  return (
    <section className="furniture-section">

      <div
        className="furniture-image"
        ref={imageRef}
      >
        <img src={showcase} alt="" />
      </div>

      <div
        className="furniture-content"
        ref={textRef}
      >
        <p className="small-text">
          BESPOKE INTERIORS
        </p>

        <h2>
          Crafted Spaces For Modern Living
        </h2>

        <p>
          Every detail is thoughtfully designed to create
          elegant, functional, and timeless interiors.
        </p>
      </div>

    </section>
  );
};

export default FurnitureSection;