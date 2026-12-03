"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function IntroSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#F7F6F2] flex flex-col items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center">
            {/* Warm glow blooming behind the bulb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 0.25, 0.85], scale: [0.6, 0.9, 1.15] }}
              transition={{ duration: 1.4, times: [0, 0.45, 1], ease: "easeOut" }}
              className="absolute w-44 h-44 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(246, 211, 101, 0.65) 0%, rgba(247, 246, 242, 0) 72%)",
              }}
            />

            {/* Hand-drawn sketch lightbulb matching the paper boat ink style */}
            <motion.svg
              viewBox="0 0 140 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-32 h-36 sm:w-36 sm:h-40 relative z-10"
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Light rays (appear as the bulb lights up) */}
              <motion.g
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: [0, 0, 1], scale: [0.85, 0.9, 1] }}
                transition={{ duration: 1.3, times: [0, 0.4, 1], ease: "easeOut" }}
                style={{ transformOrigin: "70px 66px" }}
              >
                <path
                  d="M70 12V24M70 12L71 22"
                  stroke="#222222"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M28 30L37 39"
                  stroke="#222222"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M112 30L103 39"
                  stroke="#222222"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M14 66H26"
                  stroke="#222222"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M114 66H126"
                  stroke="#222222"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M26 98L35 90"
                  stroke="#222222"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M114 98L105 90"
                  stroke="#222222"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Inner warm fill inside the glass */}
              <motion.path
                d="M70 32C49.5 32 34 47.5 34 67C34 79.5 40.5 89 48.5 96.5C52.5 100.3 54.5 104.5 55 110H85C85.5 104.5 87.5 100.3 91.5 96.5C99.5 89 106 79.5 106 67C106 47.5 90.5 32 70 32Z"
                initial={{ fill: "rgba(255, 243, 196, 0)" }}
                animate={{ fill: ["rgba(255, 243, 196, 0)", "rgba(255, 243, 196, 0.85)"] }}
                transition={{ duration: 1.2, delay: 0.45, ease: "easeOut" }}
              />

              {/* Outer hand-drawn bulb contour */}
              <path
                d="M70 32C49.5 32 34 47.5 34 67C34 79.5 40.5 89 48.5 96.5C52.5 100.3 54.5 104.5 55 110H85C85.5 104.5 87.5 100.3 91.5 96.5C99.5 89 106 79.5 106 67C106 47.5 90.5 32 70 32Z"
                stroke="#222222"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Subtle sketch shading lines on the bulb (like the paper boat) */}
              <path
                d="M44 54C46 47 51 42 57 39"
                stroke="#222222"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M42 63C42.5 60 43 58 43.5 56"
                stroke="#222222"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M93 84C96 80 98 75 99 70"
                stroke="#222222"
                strokeWidth="1.3"
                strokeLinecap="round"
              />

              {/* Filament stems */}
              <path
                d="M62 110V82M78 110V82"
                stroke="#222222"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Glowing filament coil */}
              <motion.path
                d="M62 82C62 76 66 73 70 77C74 73 78 76 78 82"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ stroke: "#222222" }}
                animate={{ stroke: ["#222222", "#D98A1C", "#E8A317"] }}
                transition={{ duration: 1.1, delay: 0.4, ease: "easeOut" }}
              />

              {/* Screw base */}
              <path
                d="M55 110H85V117C85 118.5 83.8 119.5 82.3 119.5H57.7C56.2 119.5 55 118.5 55 117V110Z"
                stroke="#222222"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M57 125H83M59 131H81"
                stroke="#222222"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M63 131L65 137C65.5 138.5 67 139.5 70 139.5C73 139.5 74.5 138.5 75 137L77 131"
                stroke="#222222"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </div>

          {/* Maria Luiza + signature wave appearing as the bulb lights up */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-col items-center"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.12em] text-[#222222]">
              Maria Luiza
            </span>
            <svg
              viewBox="0 0 240 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-44 sm:w-52 h-5 mt-1.5"
            >
              <motion.path
                d="M4 14C42 4 82 22 122 12C162 2 200 18 236 10"
                stroke="#8B8B85"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.85, delay: 0.65, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
