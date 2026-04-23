"use client";

import GlobeSoft from "@/components/GlobeSoft";
import InsightHero from "@/components/InsightHero";
import Cards from "@/components/Cards";
import Process from "@/components/Process";
import CookieBar from "@/components/CookieBar";
import { insights } from "@/data/insights";

export default function Page() {
  return (
    <main>
      <section className="relative px-20 pt-28 pb-24">
        <h1 className="text-[80px] leading-tight">
          <span className="text-[#D4AF37]">Cogito</span> ergo sum
        </h1>

        <p className="mt-6 text-lg text-gray-300">
          We filter signals from across the world.
        </p>

        <div className="absolute right-10 top-10 opacity-50">
          <GlobeSoft />
        </div>
      </section>

      <InsightHero insight={insights[0]} />
      <Cards />

      <div className="flex justify-center py-20">
        <button className="border border-[#D4AF37] px-10 py-4 text-[#D4AF37]">
          RICHIEDI ACCESSO
        </button>
      </div>

      <Process />
      <CookieBar />
    </main>
  );
}
