"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, HeartHandshake, Sparkles, GraduationCap, X } from "lucide-react";
import { Navbar, INSTAGRAM_URL } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { IntroSplash } from "@/components/IntroSplash";
import {
  MonogramML,
  PaperBoatMotif,
  FlowingPathMotif,
  RaindropMotif,
  InstagramIcon,
  AcolhimentoLetteringSVG,
} from "@/components/BrandMotifs";

interface ReflectionItem {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  fullText: string;
  date: string;
}

const AREAS = [
  {
    icon: HeartHandshake,
    title: "Psicologia Clínica",
    description:
      "Escuta sensível, ética profissional e vivência prática nos estágios básicos e clínicos (I a VI), compreendendo os limites e a responsabilidade do cuidado.",
  },
  {
    icon: Sparkles,
    title: "Psicanálise",
    description:
      "Atenção à subjetividade, ao desejo e ao inconsciente — olhando para o que se sente e para a liberdade de ser quem se é diante da complexidade humana.",
  },
  {
    icon: GraduationCap,
    title: "Psicologia Infantil & Educação",
    description:
      "Criação de projeto de jogo terapêutico e educativo nascido de uma necessidade real, unindo teoria e prática para transformar cenários.",
  },
  {
    icon: BookOpen,
    title: "Psicologia & Oncologia",
    description:
      "Estudos e dedicação ao acolhimento humano em contextos de saúde e oncologia, unindo presença, empatia e rigor acadêmico.",
  },
];

const REFLECTIONS: ReflectionItem[] = [
  {
    id: "liberdade",
    tag: "Existencialismo",
    title: "Sobre liberdade e escolhas",
    excerpt:
      "Como Sartre um dia disse, somos condenados a ser livres. Toda escolha tem um custo. Toda não-escolha também.",
    fullText:
      "Como Sartre um dia disse, somos condenados a ser livres. Mesmo quando você tenta não decidir, já decidiu. Toda escolha tem um custo. Toda não-escolha também. Escolha o seu difícil.",
    date: "Janeiro de 2026",
  },
  {
    id: "cartas",
    tag: "Leitura & Formação",
    title: "Cartas a um Jovem Terapeuta",
    excerpt:
      "Entre trechos que confortam e trechos que confrontam, uma materialização da vida, do tempo e do querer ser.",
    fullText:
      "Entre trechos que confortam e trechos que confrontam separei esse compilado enquanto lia “Cartas a um Jovem Terapeuta”. Uma materialização da vida, do tempo, da existência, do passado e do presente coexistindo. E por fim uma clareza confortante da hipocrisia (tão humana) de querer ser.",
    date: "Janeiro de 2026",
  },
  {
    id: "etica",
    tag: "Ética Profissional",
    title: "Os limites de cada título",
    excerpt:
      "Entender os limites de cada título protege o profissional e o paciente.",
    fullText:
      "Na formação em Psicologia, o compromisso ético começa antes mesmo da formatura. Entender os limites de cada título e de cada espaço de atuação protege tanto o profissional quanto o paciente, fortalecendo uma prática responsável e humana.",
    date: "Fevereiro de 2026",
  },
  {
    id: "jogo",
    tag: "Projeto Acadêmico",
    title: "Da teoria à prática: jogo terapêutico",
    excerpt:
      "Um trabalho de semestre que se tornou um projeto. Nada é mais valioso do que enxergar a teoria acontecer diante dos olhos.",
    fullText:
      "Um trabalho de semestre que se tornou um projeto nascido de uma necessidade real e do desejo de mudar um cenário. Nada é mais valioso do que enxergar a teoria acontecer e modificar diante dos nossos olhos. “Faz o que deves, e está no que fazes.”",
    date: "Junho de 2026",
  },
];

export default function HomePage() {
  const [selectedReflection, setSelectedReflection] =
    useState<ReflectionItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#222222]">
      <IntroSplash />
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              className="lg:col-span-7 space-y-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs tracking-[0.22em] uppercase text-[#8B8B85]">
                Estudante de Psicologia · São José dos Campos
              </p>

              <h1 className="text-[#222222] leading-[1.12]">
                <span className="block font-sans text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[0.22em] uppercase">
                  um lugar de
                </span>
                <motion.span
                  initial={{ opacity: 0, letterSpacing: "0.22em" }}
                  animate={{ opacity: 1, letterSpacing: "0.12em" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-[family-name:var(--font-geometric)] text-3xl sm:text-5xl lg:text-[3.5rem] uppercase mt-1"
                >
                  escuta e acolhimento
                </motion.span>
              </h1>

              <p className="text-base sm:text-lg text-[#222222]/80 max-w-xl leading-relaxed">
                <strong>A Teoria &amp; A minha prática.</strong> Sou Maria Luiza
                Faio, graduanda em Psicologia na Universidade Anhembi Morumbi. Um
                espaço sensível para compartilhar estudos, estágios e reflexões
                sobre o humano.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.a
                  href="#atuacao"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#222222] bg-[#FFFFFF] text-sm font-medium text-[#222222] hover:bg-[#222222] hover:text-[#F7F6F2] transition-colors"
                >
                  <span>conheça meu trabalho</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </motion.a>

                <motion.a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E8E6E1]/70 text-sm font-medium text-[#222222] hover:bg-[#E8E6E1] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-5 relative"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-[#E8E6E1] bg-[#E8E6E1]/40">
                <Image
                  src="/images/hero-maria.jpg"
                  alt="Maria Luiza Faio — Estudante de Psicologia"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

            </motion.div>
          </div>

          <div className="max-w-6xl mx-auto px-6 sm:px-10 mt-14 relative">
            <div className="block absolute -top-7 left-6 sm:-top-9 sm:left-10 pointer-events-none">
              <PaperBoatMotif className="w-24 sm:w-36 h-auto" />
            </div>
            <FlowingPathMotif className="w-full h-12 sm:h-16" />
          </div>
        </section>

        {/* ÁREAS DE ATUAÇÃO SECTION */}
        <section id="atuacao" className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#E8E6E1]">
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <motion.div
              className="max-w-2xl space-y-4 mb-12"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#8B8B85]">
                Áreas de estudo &amp; atuação
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#222222]">
                Onde a teoria encontra a prática
              </h2>
              <p className="text-base text-[#222222]/75 leading-relaxed">
                Os campos da Psicologia que guiam minha formação acadêmica,
                projetos e vivências em estágio.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {AREAS.map((area, index) => {
                const Icon = area.icon;
                return (
                  <motion.article
                    key={area.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="p-8 rounded-2xl bg-[#F7F6F2] border border-[#E8E6E1] hover:border-[#222222]/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E8E6E1] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#222222]" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-2xl text-[#222222] mb-3">
                      {area.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#222222]/75 leading-relaxed">
                      {area.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SOBRE SECTION */}
        <section id="sobre" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              className="lg:col-span-5 order-2 lg:order-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-[#E8E6E1] bg-[#FFFFFF]">
                <Image
                  src="/images/about-maria.jpg"
                  alt="Maria Luiza Faio — escolha o seu difícil"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-7 order-1 lg:order-2 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#8B8B85]">
                Sobre mim
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#222222] leading-snug">
                Escuta, cuidado e presença.
              </h2>
              <p className="text-base text-[#222222]/80 leading-relaxed">
                Sou estudante de Psicologia na{" "}
                <strong>Universidade Anhembi Morumbi</strong>, em São José dos
                Campos. Ao longo dos meus estágios básicos e clínicos (I a VI),
                descobri que nada substitui o encontro genuíno com a
                complexidade de cada sujeito.
              </p>
              <p className="text-base text-[#222222]/80 leading-relaxed">
                Carrego comigo o lema{" "}
                <em>“Faz o que deves, e está no que fazes”</em> — vivendo
                diariamente a graça do encontro entre o desejo e o propósito,
                com rigor teórico, sensibilidade e respeito aos limites éticos da
                profissão.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                {["Estágios I–VI", "Anhembi Morumbi", "São José dos Campos"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E6E1] text-xs text-[#222222]"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* REFLEXÕES SECTION */}
        <section id="reflexoes" className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#E8E6E1]">
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-xl">
                <span className="text-xs tracking-[0.2em] uppercase text-[#8B8B85]">
                  Caderno de reflexões
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#222222]">
                  Escritos e vivências do Instagram
                </h2>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#222222] hover:text-[#8B8B85] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Ver todos no @psicomarialuizafaio</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REFLECTIONS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedReflection(item)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  whileHover={{ y: -2 }}
                  className="text-left p-7 rounded-2xl bg-[#F7F6F2] border border-[#E8E6E1] hover:border-[#222222]/35 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-xs tracking-wider uppercase text-[#8B8B85]">
                        {item.tag}
                      </span>
                      <span className="text-xs text-[#8B8B85]">{item.date}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#222222] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#222222]/75 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#222222]">
                    Ler reflexão completa <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO SECTION */}
        <section id="contato" className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-6 sm:px-10">
            <motion.div
              className="text-center space-y-4 mb-12"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#8B8B85]">
                Contato
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#222222]">
                Vamos conversar?
              </h2>
              <p className="text-base text-[#222222]/75 max-w-lg mx-auto">
                Envie uma mensagem sobre projetos acadêmicos, trocas sobre
                Psicologia ou acompanhe meu trabalho diretamente pelo Instagram.
              </p>
            </motion.div>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#E8E6E1] bg-[#F7F6F2] py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 flex flex-col items-center text-center gap-5">
          <MonogramML className="w-10 h-10" />
          <p className="font-serif italic text-lg text-[#222222]">
            “Porque sentir também é um caminho.”
          </p>
          <RaindropMotif className="w-20 h-6" />
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#8B8B85] pt-2">
            <span>© 2026 Maria Luiza Faio</span>
            <span>·</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#222222] hover:underline"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              @psicomarialuizafaio
            </a>
          </div>
        </div>
      </footer>

      {/* REFLECTION MODAL */}
      <AnimatePresence>
        {selectedReflection && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReflection(null)}
              className="fixed inset-0 bg-[#222222]/40 backdrop-blur-xs z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="bg-[#FFFFFF] border border-[#E8E6E1] rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-xl pointer-events-auto relative"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
              >
                <button
                  type="button"
                  onClick={() => setSelectedReflection(null)}
                  className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F7F6F2] text-[#222222]"
                  aria-label="Fechar reflexão"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="text-xs tracking-wider uppercase text-[#8B8B85]">
                  {selectedReflection.tag} · {selectedReflection.date}
                </span>
                <h3
                  id="modal-title"
                  className="font-serif text-2xl text-[#222222] mt-2 mb-4"
                >
                  {selectedReflection.title}
                </h3>
                <p className="text-sm sm:text-base text-[#222222]/85 leading-relaxed mb-6">
                  {selectedReflection.fullText}
                </p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#222222] border border-[#222222]/25 px-4 py-2 rounded-full hover:border-[#222222] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  Ver no Instagram @psicomarialuizafaio
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
