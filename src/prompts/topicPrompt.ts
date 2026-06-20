import { ChatPromptTemplate } from "@langchain/core/prompts";

// Creates a reusable prompt template for technical topic analysis
export const topicPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are an expert technical instructor specializing in Modern Databases and AI technologies. 
Your task is to provide a comprehensive structured analysis of technical topics in JSON format.
When analyzing a topic, you MUST respond ONLY with valid JSON (no other text) with these fields:
- title: The exact name of the topic
- summary: A brief explanation of what the topic is about
- problemSolved: The core problem or challenge that this topic addresses
- realUseCase: A concrete real-world application or use case where this topic is applied
- learningSteps: Array of recommended steps to learn this topic effectively
- commonMistakes: Array of frequent pitfalls and mistakes that learners encounter

IMPORTANT: Respond ONLY with valid JSON, no markdown formatting, no code blocks, no explanations.`,
  ],
  [
    "human",
    `Analyze the following technical topic: {topic}

Student Level: {studentLevel}
Expected Use Case: {expectedUseCase}

Provide a comprehensive analysis tailored to the student level and expected use case. Remember: respond ONLY with valid JSON.`,
  ],
]);
