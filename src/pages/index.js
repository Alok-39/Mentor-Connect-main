import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Hero from "@/components/home/Hero";


export default function Home() {
  return (
    <div className='HomeContainer'>
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}
