import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('📋 GET /api/exams - Fetching all exams');
    
    // Return sample data for testing
    const sampleExams = [
      {
        id: '1',
        title: 'Mathematics Exam 2024',
        subject: 'Mathematics',
        grade: 10,
        paper: 'Paper 1',
        date: '2024-01-15',
        status: 'active',
        difficulty: 'medium',
        questionCount: 25,
        createdAt: '2024-01-10T10:00:00Z'
      },
      {
        id: '2', 
        title: 'Physics Test',
        subject: 'Physics',
        grade: 11,
        paper: 'Paper 2',
        date: '2024-01-20',
        status: 'active',
        difficulty: 'hard',
        questionCount: 30,
        createdAt: '2024-01-12T14:30:00Z'
      }
    ];
    
    return NextResponse.json({
      success: true,
      data: sampleExams,
      message: 'Exams fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching exams:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch exams' },
      { status: 500 }
    );
  }
}

// POST /api/exams - Create new exam
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('📝 POST /api/exams - Creating exam:', body);
    
    // Validate required fields
    if (!body.subject || !body.grade || !body.title) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields: subject, grade, title' },
        { status: 400 }
      );
    }
    
    // Generate exam ID
    const examId = Date.now().toString();
    
    // Create exam object with generated ID
    const createdExam = {
      id: examId,
      ...body,
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    
    console.log('✅ Exam created successfully:', createdExam);
    
    return NextResponse.json({
      success: true,
      data: createdExam,
      message: 'Exam created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating exam:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create exam' },
      { status: 500 }
    );
  }
}

// PUT /api/exams/[id] - Update exam
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { searchParams } = new URL(request.url);
    const examId = searchParams.get('id');
    
    // TODO: Replace with actual database operation
    // Example: const exam = await db.exam.update({ where: { id: examId }, data: body });
    
    console.log(`📝 PUT /api/exams/${examId} - Updating exam:`, body);
    
    return NextResponse.json({
      success: true,
      data: { id: examId, ...body },
      message: 'Exam updated successfully (test mode)'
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
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const examId = searchParams.get('id');
    
    // TODO: Replace with actual database operation
    // Example: await db.exam.delete({ where: { id: examId } });
    
    console.log(`🗑️ DELETE /api/exams/${examId} - Deleting exam`);
    
    return NextResponse.json({
      success: true,
      message: 'Exam deleted successfully (test mode)'
    });
  } catch (error) {
    console.error('Error deleting exam:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete exam' },
      { status: 500 }
    );
  }
}
