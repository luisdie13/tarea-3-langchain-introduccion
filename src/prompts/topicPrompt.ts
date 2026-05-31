import { ChatPromptTemplate } from '@langchain/core/prompts';

// Creates a reusable prompt template with dynamic variables
// This template is parameterized to accept different topics, student levels, and use cases
// The template instructs the model to provide structured output in JSON format
export const topicPrompt = ChatPromptTemplate.fromTemplate(`
You are an expert technical instructor specializing in databases and artificial intelligence.

Analyze the following technical topic and provide a comprehensive response in JSON format.

Topic: {topic}
Student Level: {studentLevel}
Expected Use Case: {expectedUseCase}

Please analyze this topic and respond with a JSON object containing:
1. title: The name of the topic
2. summary: A brief explanation of what this topic is about (2-3 sentences)
3. problemSolved: The main problem or challenge this topic addresses
4. realUseCase: A practical real-world example of how this is used
5. learningSteps: An array of 4-5 recommended steps to learn this topic
6. commonMistakes: An array of 3-4 common errors or pitfalls to avoid

Ensure your response is valid JSON and nothing else. Do not include any text before or after the JSON object.
`);
