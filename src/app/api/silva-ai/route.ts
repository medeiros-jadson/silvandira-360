import { NextResponse } from "next/server";
import { generateSilvaFallbackResponse } from "@/data/silva-ai";

type SilvaAiRequest = {
  message?: string;
};

async function generateWithOpenAI(message: string) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "Você é o Assistente Silva IA do sistema Silvandira 360º. Responda em português do Brasil, com foco em gestão escolar, dados educacionais, comunicação, frequência, aprendizagem e intervenções pedagógicas."
        },
        {
          role: "user",
          content: message
        }
      ]
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as { output_text?: string };
  return data.output_text ?? null;
}

export async function POST(request: Request) {
  const body = (await request.json()) as SilvaAiRequest;
  const message = body.message?.trim();

  if (!message) {
    return NextResponse.json({ error: "Mensagem vazia." }, { status: 400 });
  }

  const generated = await generateWithOpenAI(message);

  return NextResponse.json({
    answer: generated ?? generateSilvaFallbackResponse(message),
    provider: generated ? "generative" : "demo"
  });
}
