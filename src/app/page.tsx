'use client';

import React, { useEffect } from "react";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Puppies from "../components/Puppies/Puppies";
import Advantages from "../components/Advantages/Advantages"; 
import Footer from "../components/Footer/Footer";
import "../app/globals.css";

export default function Home() { 
  useEffect(() => {
    const applyBebasNeue = () => {
      const titleElements = document.querySelectorAll(".hero__title");
      titleElements.forEach((el) => {
        if (el instanceof HTMLElement) { 
          el.style.fontFamily = '"Bebas Neue", sans-serif';
          el.style.fontWeight = "700";
          el.style.fontSize = "70px";
          el.style.lineHeight = "120%";
        }
      });
    };

    setTimeout(applyBebasNeue, 100);

    console.log(
      "Bebas Neue applied to:",
      document.querySelectorAll(".hero__title").length,
      "elements"
    );
  }, []);

  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Puppies />
        <Advantages />
      </main>
      <Footer />
    </div>
  );
}