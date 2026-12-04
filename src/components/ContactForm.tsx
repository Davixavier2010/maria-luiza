"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const WHATSAPP_NUMBER = "5512997759150";

const TOPIC_LABELS: Record<string, string> = {
  acolhimento: "Conversa sobre psicologia e escuta",
  projetos: "Projetos acadêmicos e educação infantil",
  estagios: "Trocas sobre estágios e formação",
  outros: "Outros assuntos",
};

export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("acolhimento");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const topicText = TOPIC_LABELS[topic] ?? topic;
    const formattedText = [
      `Olá, Maria Luiza!`,
      ``,
      `*Nome:* ${name.trim()}`,
      `*Assunto:* ${topicText}`,
      `*Mensagem:* ${message.trim()}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedText
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFFFF] border border-[#E8E6E1] rounded-2xl p-6 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-[#222222] mb-2"
          >
            Seu nome
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como gostaria de ser chamado(a)?"
            className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E8E6E1] text-sm text-[#222222] placeholder:text-[#8B8B85] focus:outline-none focus:border-[#222222] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-medium text-[#222222] mb-2"
          >
            Assunto
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E8E6E1] text-sm text-[#222222] focus:outline-none focus:border-[#222222] transition-colors"
          >
            <option value="acolhimento">Conversa sobre psicologia e escuta</option>
            <option value="projetos">Projetos acadêmicos e educação infantil</option>
            <option value="estagios">Trocas sobre estágios e formação</option>
            <option value="outros">Outros assuntos</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-[#222222] mb-2"
        >
          Sua mensagem
        </label>
        <textarea
          id="contact-message"
          required
          minLength={5}
          maxLength={2000}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Escreva aqui o que gostaria de compartilhar..."
          className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E8E6E1] text-sm text-[#222222] placeholder:text-[#8B8B85] focus:outline-none focus:border-[#222222] transition-colors resize-none"
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#222222] text-[#F7F6F2] text-sm font-medium hover:bg-[#222222]/90 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" strokeWidth={1.6} />
        <span>Enviar no WhatsApp</span>
      </motion.button>
    </form>
  );
}
