import { z } from "zod";

// Schema definition for structured topic analysis output
export const topicAnalysisSchema = z.object({
  title: z.string().describe("Title of the analyzed topic"),
  summary: z.string().describe("Brief explanation of the topic"),
  problemSolved: z.string().describe("Core problem that the topic solves"),
  realUseCase: z
    .string()
    .describe("Real-world application and use case for the topic"),
  learningSteps: z
    .array(z.string())
    .describe("Recommended learning steps to master the topic"),
  commonMistakes: z
    .array(z.string())
    .describe("Common mistakes and pitfalls when learning this topic"),
});

export type TopicAnalysis = z.infer<typeof topicAnalysisSchema>;
