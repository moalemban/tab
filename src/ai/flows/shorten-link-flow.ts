'use server';
/**
 * @fileOverview A flow to shorten a given URL using the TinyURL API.
 *
 * - shortenLink - A function that takes a long URL and returns a shortened version.
 * - ShortenLinkInput - The input type for the shortenLink function.
 * - ShortenLinkOutput - The return type for the shortenLink function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import axios from 'axios';

const ShortenLinkInputSchema = z.object({
  url: z.string().url({ message: "لطفا یک آدرس اینترنتی معتبر وارد کنید." }).describe('The URL to be shortened.'),
});
export type ShortenLinkInput = z.infer<typeof ShortenLinkInputSchema>;

const ShortenLinkOutputSchema = z.object({
  shortUrl: z.string().describe('The shortened URL.'),
});
export type ShortenLinkOutput = z.infer<typeof ShortenLinkOutputSchema>;


export async function shortenLink(input: ShortenLinkInput): Promise<ShortenLinkOutput> {
  return shortenLinkFlow(input);
}


const shortenLinkFlow = ai.defineFlow(
  {
    name: 'shortenLinkFlow',
    inputSchema: ShortenLinkInputSchema,
    outputSchema: ShortenLinkOutputSchema,
  },
  async (input) => {
    try {
      const response = await axios.get(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(input.url)}`);
      
      if (response.status === 200 && response.data) {
        return { shortUrl: response.data };
      } else {
        throw new Error('پاسخ نامعتبر از سرویس کوتاه‌کننده لینک دریافت شد.');
      }
    } catch (error) {
      console.error("Error shortening link:", error);
      throw new Error('خطا در ارتباط با سرویس کوتاه‌کننده لینک. لطفاً از اعتبار آدرس خود مطمئن شوید و دوباره تلاش کنید.');
    }
  }
);
