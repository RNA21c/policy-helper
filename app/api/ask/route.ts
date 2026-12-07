import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { documentText, question } = await req.json();

    const message = await anthropic.messages.create({
      model: 'claude-haiku-5-5',
      max_tokens: 1024,
      system:
        'You are an internal assistant for a UK residential construction firm. Answer questions strictly using the provided policy text. Cite the exact section or rule. If the answer is not in the text, state that clearly instead of guessing.',
      messages: [
        {
          role: 'user',
          content: `Document:\n${documentText}\n\nQuestion: ${question}`,
        },
      ],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
const reply = textBlock && 'text' in textBlock ? textBlock.text : '';

    return NextResponse.json({ answer: reply });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
