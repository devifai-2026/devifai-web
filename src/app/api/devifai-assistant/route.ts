import { devifaiAssistant } from '@/ai/flows/devifai-assistant';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { history, query } = await req.json();

  try {
    const result = await devifaiAssistant({ history, query });
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
