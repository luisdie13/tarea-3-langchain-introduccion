import { z } from 'zod';

// Schema that defines the expected structure of the topic analysis response
// This ensures that the model output is validated and typed correctly
export const topicAnalysisSchema = z.object({
  title: z.string().describe('Title of the topic being analyzed'),
  summary: z.string().describe('Brief explanation of the topic'),
  problemSolved: z.string().describe('Main problem that this topic solves'),
  realUseCase: z.string().describe('Real-world application example'),
  learningSteps: z.array(z.string()).describe('Recommended steps to learn the topic'),
  commonMistakes: z.array(z.string()).describe('Common errors or pitfalls to avoid'),
});

// TypeScript type derived from the Zod schema
export type TopicAnalysis = z.infer<typeof topicAnalysisSchema>;
