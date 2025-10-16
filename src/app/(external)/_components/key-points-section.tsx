"use client";

import Image, { type StaticImageData } from "next/image";

import { motion } from "framer-motion";
import { Award, Briefcase, Droplets, Leaf, ShieldCheck } from "lucide-react";

import bottolWithBox from "@/assets/bottol-with-box.png";
import icon1 from "@/assets/icon-1.png";
import icon2 from "@/assets/icon-2.png";
import icon3 from "@/assets/icon-3.png";
import icon4 from "@/assets/icon-4.png";
import icon5 from "@/assets/icon-5.png";
import icon6 from "@/assets/icon-6.png";

// Replace with the actual path to your image
const featuresLeft = [
  {
    title: "Preserves Purity",
    description: "Protects natural essence — completely free from toxins, fillers, and additives.",
    icon: icon1,
  },
  {
    title: "Travel Friendly",
    description: "Compact, spill-proof design crafted for durability on every journey.",
    icon: icon2,
  },
  {
    title: "Long Shelf Life",
    description: "Engineered packaging ensures freshness and extended usability.",
    icon: icon3,
  },
];

const featuresRight = [
  {
    title: "100% Pure Oils",
    description: "Cold-pressed and unrefined to preserve the full therapeutic value.",
    icon: icon4,
  },
  {
    title: "Eco Friendly",
    description: "Produced sustainably with a zero-waste approach for a greener planet.",
    icon: icon5,
  },
  {
    title: "Trusted by Experts",
    description: "Endorsed by aromatherapists and wellness professionals worldwide.",
    icon: icon6,
  },
];

const LeftColumn = () => (
  <div>
    {featuresLeft.map((feature, index) => (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="flex"
      >
        {/* ✅ Responsive layout: icon left (mobile), icon right (md+) */}
        <div className="mb-8 flex gap-4 space-y-10 text-left md:flex-row-reverse md:text-right">
          <div className="flex size-16 flex-shrink-0 items-center justify-center rounded-full bg-[#b88a2b]">
            <Image src={feature.icon} alt={feature.title} width={32} height={32} className="object-contain" />
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{feature.description}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);

const RightColumn = () => (
  <div>
    {featuresRight.map((feature, index) => (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className="mb-8 flex items-center gap-4 space-y-10">
          <div className="relative size-16 flex-shrink-0 rounded-full bg-[#b88a2b]">
            <Image src={feature.icon} alt={feature.title} fill className="object-contain p-2" />
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);

const KeyPointsSection = () => {
  return (
    <section className="bg-[#FAF8F2]">
      <div className="container mx-auto px-6 py-20 lg:py-32">
        {/* Heading */}
        <div className="mb-16 text-center lg:mb-20">
          <p className="mb-3 text-sm tracking-wide text-[#b88a2b] italic">Our Key Points</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold">
            Superior design, precision <br className="hidden sm:block" />
            <span className="font-serif text-[#1B2A1F] italic">drop lasting quality</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-600">
            Crafted with superior design, engineered with precision, and built with dedication — every detail reflects
            our commitment to purity, performance, and perfection.
          </p>
        </div>

        {/* Features + Image */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <LeftColumn />

          {/* Center image for large screen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:hidden lg:block"
          >
            <Image
              src={bottolWithBox}
              alt="Oil dropper bottle with golden packaging box"
              width={446}
              height={552}
              className="rounded-2xl"
            />
          </motion.div>

          <RightColumn />

          {/* Secondary image only visible for medium screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto hidden md:block lg:hidden"
          >
            <Image
              src="https://demo.awaikenthemes.com/sellsmart/cbd-oil/wp-content/uploads/2025/05/key-points-image.png"
              alt="Oil dropper bottle with golden packaging box"
              width={446}
              height={552}
              className="rounded-2xl shadow-lg"
            />
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-700">
          Let’s make something great work together.{" "}
          <a href="#" className="text-[#C18F2C] underline transition-colors hover:text-[#A57825]">
            Get Free Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default KeyPointsSection;
