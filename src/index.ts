import dotenv from "dotenv";
import { createTopicAnalysisChain } from "./chains/topicAnalysisChain";

// Load environment variables from .env file
dotenv.config();

async function main() {
  try {
    console.log("Starting Topic Analysis Application...\n");

    // Define analysis parameters
    const topic = "Introduction to LangChain";
    const studentLevel = "Intermediate";
    const expectedUseCase =
      "Building AI-powered applications with structured outputs";

    console.log(`Analyzing topic: "${topic}"\n`);
    console.log("Fetching analysis from Ollama model...\n");

    // Execute the topic analysis chain
    const analysis = await createTopicAnalysisChain(
      topic,
      studentLevel,
      expectedUseCase
    );

    // Format and display the analysis results
    console.log("=".repeat(80));
    console.log("TOPIC ANALYSIS RESULTS");
    console.log("=".repeat(80));
    console.log(JSON.stringify(analysis, null, 2));
    console.log("=".repeat(80));
  } catch (error) {
    console.error("Error during topic analysis:", error);
    process.exit(1);
  }
}

main();
