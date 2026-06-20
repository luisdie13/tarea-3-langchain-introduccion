import { topicPrompt } from "../prompts/topicPrompt";
import { topicAnalysisSchema, TopicAnalysis } from "../schemas/topicAnalysisSchema";
import { createChatModel } from "../config/model";

// Assembles a functional chain that combines prompt, model, and structured output validation
// The chain sequentially processes input data through the prompt template, feeds it to the ChatOllama model,
// and applies Zod schema validation to ensure the output conforms to the expected structure
export async function createTopicAnalysisChain(
  topic: string,
  studentLevel: string,
  expectedUseCase: string
): Promise<TopicAnalysis> {
  const model = createChatModel();

  // Format the prompt manually and invoke the model directly
  const promptValue = await topicPrompt.invoke({
    topic,
    studentLevel,
    expectedUseCase,
  });

  // Execute the model with the formatted prompt
  const result = await model.invoke(promptValue as any);

  // Extract JSON from response and parse it
  let responseText: string;
  if (typeof result === 'string') {
    responseText = result;
  } else if (typeof result === 'object' && result !== null && 'content' in result) {
    responseText = String(result.content);
  } else {
    responseText = String(result);
  }

  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  
  if (!jsonMatch) {
    throw new Error("Could not extract JSON from model response");
  }

  const parsedJson = JSON.parse(jsonMatch[0]);
  
  // Validate against schema
  const validatedResult = topicAnalysisSchema.parse(parsedJson);

  return validatedResult;
}
