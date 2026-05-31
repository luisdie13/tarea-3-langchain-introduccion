import { ChatOllama } from '@langchain/ollama';

// Creates and configures a ChatOllama model instance
// This function encapsulates the model setup and makes it reusable across the application
// The model reads configuration from environment variables to avoid hardcoding sensitive data
export function createChatModel(): ChatOllama {
  const baseURL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
  const model = process.env.OLLAMA_MODEL || 'llama3.2';

  return new ChatOllama({
    baseUrl: baseURL,
    model: model,
    temperature: 0.7,
  });
}
