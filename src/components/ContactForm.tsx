"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

type StatusState =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("acolhimento");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<StatusState>({ type: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: "error",
          message: data.error || "Não foi possível enviar sua mensagem.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Mensagem enviada com carinho. Em breve entrarei em contato.",
      });
      setName("");
      setEmail("");
      setTopic("acolhimento");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        message: "Erro de conexão. Tente novamente em instantes.",
      });
    }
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
            htmlFor="contact-email"
            className="block text-xs font-medium text-[#222222] mb-2"
          >
            Seu e-mail
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={180}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@exemplo.com"
            className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E8E6E1] text-sm text-[#222222] placeholder:text-[#8B8B85] focus:outline-none focus:border-[#222222] transition-colors"
          />
        </div>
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
          minLength={10}
          maxLength={2000}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Escreva aqui o que gostaria de compartilhar..."
          className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E8E6E1] text-sm text-[#222222] placeholder:text-[#8B8B85] focus:outline-none focus:border-[#222222] transition-colors resize-none"
        />
      </div>

      {status.type === "success" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-[#F7F6F2] border border-[#222222]/20 text-sm text-[#222222]"
          role="status"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#222222]" />
          <span>{status.message}</span>
        </motion.div>
      )}

      {status.type === "error" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-[#F7F6F2] border border-red-800/30 text-sm text-red-900"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-800" />
          <span>{status.message}</span>
        </motion.div>
      )}

      <motion.button
        type="submit"
        disabled={status.type === "submitting"}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#222222] text-[#F7F6F2] text-sm font-medium hover:bg-[#222222]/90 disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" strokeWidth={1.6} />
        <span>
          {status.type === "submitting" ? "Enviando..." : "Enviar mensagem"}
        </span>
      </motion.button>
    </form>
  );
}
