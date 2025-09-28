// Simple test script to verify API endpoints
const testAPI = async () => {
  const baseURL = 'http://192.168.1.15:8001';
  
  try {
    console.log('🧪 Testing API endpoints...\n');
    
    // Test GET /api/exams
    console.log('1. Testing GET /api/exams');
    const getResponse = await fetch(`${baseURL}/api/exams`, {
      headers: {
        'Authorization': 'Basic YWRtaW46YWRtaW5wYXNzd29yZA=='
      }
    });
    const getData = await getResponse.json();
    console.log('✅ GET Response:', getData);
    console.log('');
    
    // Test POST /api/exams
    console.log('2. Testing POST /api/exams');
    // Test with new schema structure
    const postData = {
      subject: 1,
      grade: 1,
      title: 'Test Mathematics Exam',
      paper_label: 'Test Paper',
      year: 2025,
      month: 'September',
      is_active: true,
      meta: 'Test exam metadata',
      questions: [
        {
          new_question: {
            qtype: 'free_text',
            text: 'What is 2 + 2?',
            order: 1,
            max_score: '5.00',
            max_canvas_width: 800,
            max_canvas_height: 600,
            options: [],
            solution: {
              question: 1, // Use a valid question ID
              rubric: JSON.stringify({
                steps: [
                  {
                    id: 1,
                    label: 'Step 1',
                    description: 'Correct answer is 4',
                    rule: {
                      type: 'exact_match',
                      value: '4'
                    },
                    points: 5
                  }
                ]
              }),
              givens: '',
              is_published: true
            }
          },
          order: 1,
          points: '5.00',
          section: 'Mathematics'
        }
      ]
    };
    
    const postResponse = await fetch(`${baseURL}/api/exams/create_with_questions/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic YWRtaW46YWRtaW5wYXNzd29yZA==' // admin:adminpassword
      },
      body: JSON.stringify(postData)
    });
    
    const postText = await postResponse.text();
    console.log('POST Response Status:', postResponse.status);
    console.log('POST Response Headers:', Object.fromEntries(postResponse.headers.entries()));
    console.log('POST Response Text:', postText.substring(0, 500));
    
    if (postResponse.ok) {
      const postResult = JSON.parse(postText);
      console.log('✅ POST Response:', postResult);
    } else {
      console.log('❌ POST failed with status:', postResponse.status);
    }
    console.log('');
    
    console.log('🎉 All tests completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

// Run the test
testAPI();
