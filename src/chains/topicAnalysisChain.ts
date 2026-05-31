import { StringOutputParser } from '@langchain/core/output_parsers';
import { ChatOllama } from '@langchain/ollama';
import { RunnableSequence } from '@langchain/core/runnables';
import { topicPrompt } from '../prompts/topicPrompt';
import { topicAnalysisSchema, TopicAnalysis } from '../schemas/topicAnalysisSchema';

// Creates a topic analysis chain that orchestrates the complete flow:
// Input variables -> Prompt Template -> Model -> JSON Parser -> Validated Output
// This chain represents a pipeline where each component has a specific responsibility:
// - topicPrompt: formats the input variables into a structured prompt
// - model: generates a response based on the prompt
// - StringOutputParser: extracts the text from the model response
// - JSON parsing and validation: ensures the output matches our expected schema
export function createTopicAnalysisChain(model: ChatOllama) {
  // Create a chain that parses and validates the JSON output
  const jsonParser = new RunnableSequence({
    first: new StringOutputParser(),
    last: new RunnableSequence({
      first: topicPrompt,
      last: model,
    }),
  });

  // Return the main chain: prompt -> model -> string parser
  return topicPrompt.pipe(model).pipe(new StringOutputParser());
}

// Utility function to parse and validate JSON response from the chain
// Handles both raw JSON and JSON wrapped in markdown code blocks
export function parseAndValidateResponse(jsonString: string): TopicAnalysis {
  try {
    let cleanedString = jsonString.trim();
    
    // Remove markdown code block formatting if present (```json ... ```)
    const jsonMatch = cleanedString.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      cleanedString = jsonMatch[1].trim();
    }
    
    // Parse and validate the JSON
    const parsed = JSON.parse(cleanedString);
    return topicAnalysisSchema.parse(parsed);
  } catch (error) {
    throw new Error(`Failed to parse or validate response: ${error}`);
  }
}
