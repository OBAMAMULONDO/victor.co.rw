"use client";
import dynamic from "next/dynamic";
import { UserCheckIcon, ClockIcon, ShieldCheckIcon, PhoneCallIcon, CalendarIcon } from "./icons";

const VantaGlobeDynamic = dynamic(() => import("../cdn/vanta_three/globe"), {
  ssr: false,
});

export default function Home() {
  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-white px-4 py-12 dark:bg-black sm:px-8 md:px-12 lg:px-16"
      id="home"
    >
      {/* Left-mirrored Vanta Globe */}
      <div className="pointer-events-none absolute inset-0 z-0 flex h-full w-full items-center justify-center opacity-70 dark:opacity-95">
        <VantaGlobeDynamic />
      </div>

      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            THE FASTER THE BETTER
          </span>

          <h1 className="text-4xl font-black leading-[1.15] tracking-tight text-zinc-900 [-webkit-text-stroke:0.5px_currentColor] dark:text-white sm:text-5xl">
            FAST, SAFE AND SECURE DEVELOPMENT
          </h1>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            Entrust us with the development of your product to make it more efficient, scalable, and reliant. We build modern products that outperform others on the market through years of engineering experience and dedication to our customers.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-3.5 font-black text-black shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 sm:px-8 md:px-12 lg:px-16"
            >
              <CalendarIcon className="h-4 w-4" />
              <span>Check Schedule</span>
            </a>
            <a
              href="tel:0786621037"
              className="flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-3.5 font-bold text-zinc-800 transition hover:border-amber-500 dark:border-zinc-700 dark:text-zinc-200 sm:px-8 md:px-12 lg:px-16"
            >
              <PhoneCallIcon className="h-4 w-4" />
              <span>Direct Contact</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-zinc-200 pt-6 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:text-zinc-300 sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-500/10 p-2 text-amber-600 dark:text-amber-400">
                <UserCheckIcon className="h-4 w-4" />
              </span>
              <span>Customer-driven</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-500/10 p-2 text-amber-600 dark:text-amber-400">
                <ClockIcon className="h-4 w-4" />
              </span>
              <span>Time-bound</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-500/10 p-2 text-amber-600 dark:text-amber-400">
                <ShieldCheckIcon className="h-4 w-4" />
              </span>
              <span>Safety</span>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
            <img
              src="/head_out_portrait.png"
              alt="Victor Dev Portrait"
              className="h-full w-full object-cover"
              width={512}
              height={512}
              decoding="async"
            />
          </div>
        </div>
      </div>
    </main>
  );
}