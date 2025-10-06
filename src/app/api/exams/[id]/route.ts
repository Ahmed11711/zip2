import { NextRequest, NextResponse } from 'next/server';

// GET /api/exams/[id] - Get specific exam
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    console.log(`📋 GET /api/exams/${id} - Fetching exam`);
    
    // Return sample exam data
    const exam = {
      id: id,
      title: 'Sample Exam',
      subject: 'Mathematics',
      grade: 10,
      paper: 'Paper 1',
      date: '2024-01-15',
      status: 'active',
      difficulty: 'medium',
      questionCount: 25,
      createdAt: '2024-01-10T10:00:00Z'
    };
    
    return NextResponse.json({
      success: true,
      data: exam,
      message: 'Exam fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching exam:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch exam' },
      { status: 500 }
    );
  }
}

// PATCH /api/exams/[id] - Update exam
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    
    console.log(`📝 PATCH /api/exams/${id} - Updating exam:`, body);
    
    const updatedExam = {
      id: id,
      ...body,
      updatedAt: new Date().toISOString()
    };
    
    return NextResponse.json({
      success: true,
      data: updatedExam,
      message: 'Exam updated successfully'
    });
  } catch (error) {
    console.error('Error updating exam:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update exam' },
      { status: 500 }
    );
  }
}

// DELETE /api/exams/[id] - Delete exam
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    
    console.log(`🗑️ DELETE /api/exams/${id} - Deleting exam`);
    
    return NextResponse.json({
      success: true,
      message: 'Exam deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting exam:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete exam' },
      { status: 500 }
    );
  }
}
