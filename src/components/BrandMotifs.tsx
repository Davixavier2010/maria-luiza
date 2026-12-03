"use client";

import { motion } from "framer-motion";

export function MonogramML({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 48V18L24 35L36 18V48"
        stroke="#222222"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 48C42 48 48 45 54 47"
        stroke="#222222"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M36 18V48"
        stroke="#222222"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PaperBoatMotif({ className = "w-20 h-12" }: { className?: string }) {
  return (
    <motion.img
      src="/images/paper-boat.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain mix-blend-multiply`}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    />
  );
}

export function FlowingPathMotif({ className = "w-full h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 80"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M0 55C180 15 360 75 560 40C760 5 960 65 1200 30"
        stroke="#8B8B85"
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function RaindropMotif({ className = "w-16 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 16C16 16 24 10 34 16"
        stroke="#8B8B85"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M48 6C48 6 53 14 53 18C53 20.7614 50.7614 23 48 23C45.2386 23 43 20.7614 43 18C43 14 48 6 48 6Z"
        stroke="#222222"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M62 16C72 10 80 16 92 16"
        stroke="#8B8B85"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function AcolhimentoLetteringSVG({ className = "w-full max-w-xl h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 620 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ACOLHIMENTO"
    >
      {/* A - detached top arc + open arch */}
      <path d="M12 18C20 28 38 28 46 18" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M10 82V46C10 34 19 26 29 26C39 26 48 34 48 46V82M10 56H48" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      {/* C - detached top arc + open left curve */}
      <path d="M68 18C76 26 92 26 100 18" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M100 34C94 28 87 26 80 26C66 26 58 38 58 54C58 70 66 82 80 82C87 82 94 80 100 74" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      {/* O - detached top arc + open arch */}
      <path d="M114 18C122 28 140 28 148 18" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M112 82V52C112 38 121 28 131 28C141 28 150 38 150 52V82" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      {/* L - tall stem + slight flared foot */}
      <path d="M166 16V82H200" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
      {/* H */}
      <path d="M214 16V82M252 16V82M214 49H252" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      {/* I */}
      <path d="M270 16V82" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      {/* M */}
      <path d="M288 82V16L314 54L340 16V82" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
      {/* E */}
      <path d="M392 16H358V82H392M358 49H384" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
      {/* N */}
      <path d="M408 82V16L446 82V16" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
      {/* T */}
      <path d="M460 16H502M481 16V82" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      {/* O - detached top arc + open arch */}
      <path d="M516 18C524 28 542 28 550 18" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M514 82V52C514 38 523 28 533 28C543 28 552 38 552 52V82" stroke="#222222" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

export function GraySweepCurve({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 720"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M1040 -20 C840 95, 600 135, 745 235 C890 335, 1220 325, 1190 395 C1140 475, 580 515, 310 740"
        stroke="#8B8B85"
        strokeWidth="16"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.15 }}
        whileInView={{ pathLength: 1, opacity: 0.35 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </svg>
  );
}
