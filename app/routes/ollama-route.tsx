import type { Route } from "./+types/home";
import OllamaChat from "~/components/ollama";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Chat | React Router App" },
    { name: "description", content: "สนทนากับ Ollama AI" },
  ];
}

export default function Chat() {
  return <OllamaChat />;
}