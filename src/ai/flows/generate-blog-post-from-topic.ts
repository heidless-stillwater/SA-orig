'use server';
/**
 * @fileOverview Generates a blog post from a given topic, including a hero image and relevant embedded images.
 *
 * - generateBlogPostFromTopic - A function that generates a blog post from a topic.
 * - GenerateBlogPostFromTopicInput - The input type for the generateBlogPostFromTopic function.
 * - GenerateBlogPostFromTopicOutput - The return type for the generateBlogPostFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateBlogPostFromTopicInputSchema = z.string().describe('The topic to generate a blog post about.');
export type GenerateBlogPostFromTopicInput = z.infer<typeof GenerateBlogPostFromTopicInputSchema>;

const GenerateBlogPostFromTopicOutputSchema = z.object({
  title: z.string().describe('The title of the generated blog post.'),
  content: z.string().describe('The full content of the generated blog post, including embedded images.'),
  heroImage: z.string().describe('The data URI of the generated hero image.'),
});
export type GenerateBlogPostFromTopicOutput = z.infer<typeof GenerateBlogPostFromTopicOutputSchema>;

export async function generateBlogPostFromTopic(topic: GenerateBlogPostFromTopicInput): Promise<GenerateBlogPostFromTopicOutput> {
  return generateBlogPostFromTopicFlow(topic);
}

const generateBlogPostPrompt = ai.definePrompt({
  name: 'generateBlogPostPrompt',
  input: {schema: GenerateBlogPostFromTopicInputSchema},
  output: {schema: GenerateBlogPostFromTopicOutputSchema},
  prompt: `You are an expert blog post writer specializing in steampunk themes.  

  Generate a 1000 word blog post about the following topic.  The blog post should contain a title, content and hero image.
  Pepper the text with relevant images - max 1.

  Topic: {{{input}}}
  `,
});

const generateHeroImage = ai.defineFlow(
  {
    name: 'generateHeroImage',
    inputSchema: GenerateBlogPostFromTopicInputSchema,
    outputSchema: z.string(),
  },
  async (topic) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a steampunk-themed hero image related to the topic: ${topic}`,
    });

    if (!media) {
      return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w+n9AADGgAT8alYxAAAAAElFTkSuQmCC'; // Placeholder image
    }
    return media.url;
  }
);

const generateBlogPostFromTopicFlow = ai.defineFlow(
  {
    name: 'generateBlogPostFromTopicFlow',
    inputSchema: GenerateBlogPostFromTopicInputSchema,
    outputSchema: GenerateBlogPostFromTopicOutputSchema,
  },
  async topic => {
    const heroImage = await generateHeroImage(topic);
    const { output } = await generateBlogPostPrompt(topic);
    return {
      title: output?.title ?? 'Default Title',
      content: output?.content ?? 'Default Content',
      heroImage: heroImage,
    };
  }
);
