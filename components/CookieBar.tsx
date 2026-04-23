"use client";
import { useState } from "react";

export default function CookieBar() {
  const [ok, setOk] = useState(false);
  if (ok) return null;

  return (
    <div className="fixed bottom-0 w-full bg-black/90 text-white px-6 py-4 flex justify-between text-xs">
      <p>Utilizziamo cookie per migliorare l&apos;esperienza.</p>
      <button
        onClick={() => setOk(true)}
        className="bg-[#D4AF37] px-4 py-2 text-black"
      >
        ACCETTA
      </button>
    </div>
  );
}
