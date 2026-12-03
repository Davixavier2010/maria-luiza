import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_TOPICS = new Set(["acolhimento", "projetos", "estagios", "outros"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const topic = typeof body?.topic === "string" ? body.topic.trim() : "acolhimento";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Por favor, informe um nome válido (entre 2 e 120 caracteres)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      return NextResponse.json(
        { error: "Por favor, informe um e-mail válido." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TOPICS.has(topic)) {
      return NextResponse.json(
        { error: "Assunto selecionado inválido." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { error: "Sua mensagem deve ter entre 10 e 2000 caracteres." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    if (!supabase) {
      // Graceful fallback when Supabase environment variables are not yet configured
      return NextResponse.json({
        ok: true,
        persisted: false,
        message: "Mensagem recebida! (Configure o Supabase no .env.local para persistência em banco.)",
      });
    }

    const { error } = await supabase.from("contact_messages").insert({
      name,
      email,
      topic,
      message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Não foi possível registrar sua mensagem no momento. Tente novamente." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      persisted: true,
      message: "Mensagem enviada com carinho. Em breve entrarei em contato.",
    });
  } catch {
    return NextResponse.json(
      { error: "Requisição inválida." },
      { status: 400 }
    );
  }
}
