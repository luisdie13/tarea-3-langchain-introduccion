import dotenv from 'dotenv';
import { createChatModel } from './config/model';
import { createTopicAnalysisChain, parseAndValidateResponse } from './chains/topicAnalysisChain';

// Load environment variables from .env file
dotenv.config();

async function main() {
  try {
    // Initialize the LLM model with configuration from environment variables
    const model = createChatModel();

    // Create the analysis chain that connects prompt, model, and parser
    const chain = createTopicAnalysisChain(model);

    // Define input variables for the prompt template
    const input = {
      topic: 'Introducción a LangChain',
      studentLevel: 'intermediate',
      expectedUseCase: 'building AI-powered applications with structured outputs',
    };

    console.log('Starting topic analysis...\n');
    console.log(`Analyzing: ${input.topic}`);
    console.log(`Student Level: ${input.studentLevel}`);
    console.log(`Use Case: ${input.expectedUseCase}\n`);
    console.log('Please wait while the model generates the analysis...\n');

    // Invoke the chain with the input variables
    // The chain executes the complete pipeline: input -> prompt -> model -> output
    const response = await chain.invoke(input);

    // Parse and validate the JSON response using Zod schema
    const validatedData = parseAndValidateResponse(response);

    // Display the structured result
    console.log('=== TOPIC ANALYSIS RESULT ===\n');
    console.log(`Title: ${validatedData.title}\n`);
    console.log(`Summary:\n${validatedData.summary}\n`);
    console.log(`Problem Solved:\n${validatedData.problemSolved}\n`);
    console.log(`Real Use Case:\n${validatedData.realUseCase}\n`);

    console.log('Learning Steps:');
    validatedData.learningSteps.forEach((step, index) => {
      console.log(`  ${index + 1}. ${step}`);
    });

    console.log('\nCommon Mistakes:');
    validatedData.commonMistakes.forEach((mistake, index) => {
      console.log(`  ${index + 1}. ${mistake}`);
    });

    console.log('\n=== RAW JSON OUTPUT ===\n');
    console.log(JSON.stringify(validatedData, null, 2));
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

// Execute the main function
main();
