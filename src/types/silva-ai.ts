export type SilvaAiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

export type SilvaAiAction = {
  title: string;
  prompt: string;
  icon: string;
};
