import { ChatOllama } from "@langchain/ollama";

// Initializes and returns a ChatOllama model instance configured with environment variables
export function createChatModel(): ChatOllama {
  const baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
  const model = process.env.OLLAMA_MODEL || "llama3.2";

  return new ChatOllama({
    baseUrl,
    model,
  });
}
