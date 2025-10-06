import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('📋 GET /api/subjects - Fetching subjects');
    
    const subjects = [
      { id: 1, name: 'Mathematics', title: 'Mathematics' },
      { id: 2, name: 'Physics', title: 'Physics' },
      { id: 3, name: 'Chemistry', title: 'Chemistry' },
      { id: 4, name: 'Biology', title: 'Biology' },
      { id: 5, name: 'English', title: 'English' },
      { id: 6, name: 'History', title: 'History' },
      { id: 7, name: 'Geography', title: 'Geography' },
      { id: 8, name: 'Computer Science', title: 'Computer Science' }
    ];
    
    return NextResponse.json(subjects);
  } catch (error) {
    console.error('Error fetching subjects:', error);
    return NextResponse.json(
      { message: 'Failed to fetch subjects' },
      { status: 500 }
    );
  }
}
