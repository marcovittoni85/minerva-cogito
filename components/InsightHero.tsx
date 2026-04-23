"use client";

import { motion } from "framer-motion";

export default function InsightHero({ insight }: any) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.4 }}
      className="relative mx-20 my-12 rounded-2xl overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${insight.image})` }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="relative z-10 p-16 max-w-3xl">
        <p className="text-xs tracking-[0.25em] text-[#D4AF37]">
          MAIN INSIGHT
        </p>

        <h2 className="mt-4 text-[54px] leading-tight">{insight.title}</h2>

        <p className="mt-4 text-gray-300">{insight.subtitle}</p>

        <div className="mt-8 h-10 bg-gradient-to-b from-transparent to-black/80" />

        <div className="mt-6 text-[#D4AF37] text-xs tracking-widest">
          READ INSIGHT →
        </div>
      </div>
    </motion.section>
  );
}
