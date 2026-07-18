import { openai }      from '@ai-sdk/openai';
import { streamText }  from 'ai';
import type { NextRequest } from 'next';

export const runtime = 'edge';
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  const { messages } = (await req.json()) as { messages: { role: string; content: string }[] };

  const result = await streamText({
    model: openai('gpt-4o-mini'),
    system: 'Eres un asistente inteligente integrado en Nexus App. Responde de manera concisa y útil.',
    messages,
    maxTokens: 512,
  });

  return result.toDataStreamResponse();
}
