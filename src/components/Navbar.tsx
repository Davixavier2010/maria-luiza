"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { InstagramIcon } from "@/components/BrandMotifs";

const NAV_LINKS = [
  { href: "#sobre", label: "sobre" },
  { href: "#atuacao", label: "atuação" },
  { href: "#reflexoes", label: "reflexões" },
  { href: "#contato", label: "contato" },
];

export const INSTAGRAM_URL =
  "https://www.instagram.com/psicomarialuizafaio?evlk=MWlna2dhY2poZm1tdg==";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/90 backdrop-blur-md border-b border-[#E8E6E1]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        <a
          href="#"
          className="group flex flex-col items-start focus:outline-none focus-visible:ring-1 focus-visible:ring-[#222222] rounded-sm"
          aria-label="Maria Luiza Psicologia - Início"
        >
          <span className="font-serif text-lg sm:text-xl tracking-[0.14em] text-[#222222] uppercase">
            Maria Luiza
          </span>
          <span className="flex items-center gap-2 text-[10px] tracking-[0.26em] text-[#8B8B85] uppercase">
            <span className="w-4 h-px bg-[#8B8B85]/60" />
            Psicologia
            <span className="w-4 h-px bg-[#8B8B85]/60" />
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#222222]/80 hover:text-[#222222] transition-colors tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#222222] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}

          <motion.a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#222222]/25 bg-[#FFFFFF] text-xs font-medium text-[#222222] hover:border-[#222222] transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>@psicomarialuizafaio</span>
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[#222222] hover:bg-[#E8E6E1]/60 rounded-full transition-colors"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-[#E8E6E1] bg-[#F7F6F2]"
          >
            <nav className="px-6 py-6 flex flex-col gap-4" aria-label="Navegação mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base text-[#222222] py-1 border-b border-[#E8E6E1]/70"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#222222] bg-[#FFFFFF] text-sm font-medium text-[#222222]"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Seguir @psicomarialuizafaio</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
