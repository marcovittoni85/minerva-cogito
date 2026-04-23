"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { GlobeMethods } from "react-globe.gl";

const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

function arc() {
  return {
    startLat: Math.random() * 140 - 70,
    startLng: Math.random() * 360 - 180,
    endLat: Math.random() * 140 - 70,
    endLng: Math.random() * 360 - 180,
  };
}

export default function GlobeSoft() {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [arcs, setArcs] = useState(() => Array.from({ length: 5 }, arc));

  useEffect(() => {
    const controls = globeRef.current?.controls();
    if (controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.18;
    }
  }, []);

  useEffect(() => {
    const i = setInterval(() => {
      setArcs((prev) => {
        const next = [...prev];
        next[Math.floor(Math.random() * next.length)] = arc();
        return next;
      });
    }, 4000);
    return () => clearInterval(i);
  }, []);

  return (
    <Globe
      ref={globeRef}
      width={420}
      height={420}
      backgroundColor="rgba(0,0,0,0)"
      arcsData={arcs}
      arcColor={() => "#D4AF37"}
      arcStroke={0.15}
      arcDashLength={0.35}
      arcDashGap={0.9}
      arcDashAnimateTime={7000}
    />
  );
}
