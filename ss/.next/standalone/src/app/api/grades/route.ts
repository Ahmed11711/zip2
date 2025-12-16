import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('📋 GET /api/grades - Fetching grades');
    
    const grades = [
      { id: 1, name: 'Grade 1', order: 1 },
      { id: 2, name: 'Grade 2', order: 2 },
      { id: 3, name: 'Grade 3', order: 3 },
      { id: 4, name: 'Grade 4', order: 4 },
      { id: 5, name: 'Grade 5', order: 5 },
      { id: 6, name: 'Grade 6', order: 6 },
      { id: 7, name: 'Grade 7', order: 7 },
      { id: 8, name: 'Grade 8', order: 8 },
      { id: 9, name: 'Grade 9', order: 9 },
      { id: 10, name: 'Grade 10', order: 10 },
      { id: 11, name: 'Grade 11', order: 11 },
      { id: 12, name: 'Grade 12', order: 12 }
    ];
    
    return NextResponse.json(grades);
  } catch (error) {
    console.error('Error fetching grades:', error);
    return NextResponse.json(
      { message: 'Failed to fetch grades' },
      { status: 500 }
    );
  }
}
