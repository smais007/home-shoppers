import React from "react";

import AboutSection from "./_components/about-section";
import { AnnouncementBar } from "./_components/announcement-bar";
import { CountdownBar } from "./_components/countdown-bar";
import Footer from "./_components/footer";
import HeroSection from "./_components/hero-section";
import { HeroVideo } from "./_components/hero-video";
import KeyPointsSection from "./_components/key-points-section";
import OrderForm from "./_components/order-form";
import ProductsSection from "./_components/products-section";
import WhyChooseSection from "./_components/why-choose-section";

const LandingPage = () => {
  return (
    <div className="">
      <AnnouncementBar />
      <CountdownBar />
      <HeroSection />
      <HeroVideo />
      <AboutSection />
      <WhyChooseSection />
      <ProductsSection />
      <KeyPointsSection />
      <OrderForm />
      <Footer />
    </div>
  );
};

export default LandingPage;
