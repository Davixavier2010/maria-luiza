import type { Metadata } from "next";
import { Playfair_Display, Montserrat, Poiret_One, Satisfy } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const poiret = Poiret_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-poiret",
  display: "swap",
});

const satisfy = Satisfy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-satisfy",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maria Luiza Faio | Psicologia — Um espaço para sentir",
  description:
    "Portfólio de Maria Luiza Faio, estudante de Psicologia na Universidade Anhembi Morumbi (São José dos Campos). Psicologia Clínica, Psicanálise, Psicologia Infantil e Escuta.",
  openGraph: {
    title: "Maria Luiza Faio | Psicologia",
    description: "A Teoria & A minha prática. Escuta, cuidado e presença.",
    type: "website",
    images: [
      {
        url: "/images/og-boat.png",
        width: 1200,
        height: 630,
        alt: "Maria Luiza Faio | Psicologia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maria Luiza Faio | Psicologia",
    description: "A Teoria & A minha prática. Escuta, cuidado e presença.",
    images: ["/images/og-boat.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${montserrat.variable} ${poiret.variable} ${satisfy.variable} scroll-smooth`}
    >
      <body className="bg-[#F7F6F2] text-[#222222] font-sans antialiased selection:bg-[#E8E6E1] selection:text-[#222222]">
        {children}
      </body>
    </html>
  );
}
