"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
// @ts-expect-error vanta has incomplete TS declarations for dist builds
import GLOBE from "vanta/dist/vanta.globe.min";

type VantaEffect = {
  destroy: () => void;
  setOptions?: (opts: Record<string, unknown>) => void;
};

function isDarkDocument(root: HTMLElement): boolean {
  return (
    root.classList.contains("dark") ||
    root.getAttribute("data-theme") === "dark" ||
    (!root.classList.contains("light") &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  );
}

function getThemeOptions(isDark: boolean) {
  return isDark
    ? {
        color: 0x4f4d4d,          // White lines in dark mode
        color2: 0x744400,         // Bright zinc secondary lines
        backgroundColor: 0x000000, // Pure black background
      }
    : {
        color: 0xb3aeae,
        color2: 0xffab00,
        backgroundColor: 0xffffff,
      };
}

export default function VantaGlobe() {
  const vantaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = vantaRef.current;
    if (!el) return;

    const root = document.documentElement;
    const threeWithLegacy = { ...THREE, VertexColors: true };
    let cancelled = false;
    let effect: VantaEffect | null = null;

    const createEffect = () => {
      effect?.destroy();
      effect = GLOBE({
        el,
        THREE: threeWithLegacy,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        ...getThemeOptions(isDarkDocument(root)),
      });
    };

    createEffect();

    const syncTheme = () => {
      if (cancelled) return;
      const next = getThemeOptions(isDarkDocument(root));

      if (effect && typeof effect.setOptions === "function") {
        effect.setOptions(next);
      } else {
        createEffect();
      }
    };

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    return () => {
      cancelled = true;
      observer.disconnect();
      effect?.destroy();
      effect = null;
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      className="h-full w-full -scale-x-100 bg-black  opacity-70"
    />
  );
}