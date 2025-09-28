import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('📋 GET /api/questions - Fetching questions');
    
    const questions = [
      { id: 1, text: 'What is the capital of France?', prompt: 'Answer the following question' },
      { id: 2, text: 'Solve for x: 2x + 5 = 15', prompt: 'Solve the equation' },
      { id: 3, text: 'Explain the process of photosynthesis', prompt: 'Describe the process' },
      { id: 4, text: 'What is the formula for the area of a circle?', prompt: 'Provide the formula' },
      { id: 5, text: 'Describe the water cycle', prompt: 'Explain the process' },
      { id: 6, text: 'What is the difference between mitosis and meiosis?', prompt: 'Compare and contrast' },
      { id: 7, text: 'Calculate the volume of a sphere with radius 5cm', prompt: 'Show your work' },
      { id: 8, text: 'What are the main causes of climate change?', prompt: 'List and explain' }
    ];
    
    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { message: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}
