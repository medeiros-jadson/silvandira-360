"use client";

import { FormEvent, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { silvaAiActions } from "@/data/silva-ai";
import type { SilvaAiMessage } from "@/types/silva-ai";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const initialMessages: SilvaAiMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Olá, sou a Silva IA. Posso consultar dados escolares, apoiar relatórios, criar comunicados e sugerir intervenções pedagógicas.",
    createdAt: new Date().toISOString()
  }
];

export function SilvaAssistant() {
  const [messages, setMessages] = useState<SilvaAiMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(message: string) {
    const text = message.trim();

    if (!text || loading) {
      return;
    }

    const userMessage: SilvaAiMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: new Date().toISOString()
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/silva-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = (await response.json()) as { answer?: string };

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.answer ?? "Não consegui gerar uma resposta agora.",
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 15</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Icons.Sparkles className="size-4" />
                Assistente Silva IA
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Assistente virtual para consultas, relatórios, comunicados e intervenções.
            </h2>
          </div>
          <Badge variant="outline">IA generativa preparada</Badge>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Ações rápidas</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            {silvaAiActions.map((action) => {
              const Icon = iconLibrary[action.icon] ?? iconLibrary.Circle;

              return (
                <button
                  key={action.title}
                  type="button"
                  onClick={() => void sendMessage(action.prompt)}
                  className="flex items-center gap-3 rounded-md border bg-zinc-50 px-3 py-3 text-left text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                >
                  <Icon className="size-4 text-primary" />
                  {action.title}
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Conversa</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-[440px] overflow-y-auto rounded-lg border bg-zinc-50 p-4">
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`max-w-[88%] rounded-lg px-4 py-3 text-sm leading-6 ${
                      message.role === "assistant"
                        ? "bg-white text-zinc-800 shadow-sm"
                        : "ml-auto bg-primary text-primary-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                ))}
                {loading ? <div className="rounded-lg bg-white px-4 py-3 text-sm text-muted-foreground shadow-sm">Silva IA pensando...</div> : null}
              </div>
            </div>

            <form className="flex gap-2" onSubmit={handleSubmit}>
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Pergunte sobre calendário, estudante, turma, frequência ou aprendizagem"
              />
              <Button type="submit" disabled={loading}>
                <Icons.Send className="size-4" />
                Enviar
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
