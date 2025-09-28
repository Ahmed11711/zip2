// Simple test to check API endpoints
const testAPI = async () => {
  const baseURL = 'http://192.168.1.15:8001';
  
  try {
    console.log('🧪 Testing API endpoints...\n');
    
    // Test GET /api/subjects
    console.log('1. Testing GET /api/subjects');
    const subjectsResponse = await fetch(`${baseURL}/api/subjects/`, {
      headers: {
        'Authorization': 'Basic YWRtaW46YWRtaW5wYXNzd29yZA=='
      }
    });
    const subjectsData = await subjectsResponse.json();
    console.log('✅ Subjects Response:', subjectsData);
    console.log('');
    
    // Test GET /api/grades
    console.log('2. Testing GET /api/grades');
    const gradesResponse = await fetch(`${baseURL}/api/grades/`, {
      headers: {
        'Authorization': 'Basic YWRtaW46YWRtaW5wYXNzd29yZA=='
      }
    });
    const gradesData = await gradesResponse.json();
    console.log('✅ Grades Response:', gradesData);
    console.log('');
    
    // Test GET /api/exams
    console.log('3. Testing GET /api/exams');
    const examsResponse = await fetch(`${baseURL}/api/exams/`, {
      headers: {
        'Authorization': 'Basic YWRtaW46YWRtaW5wYXNzd29yZA=='
      }
    });
    console.log('Exams Response Status:', examsResponse.status);
    console.log('Exams Response Headers:', Object.fromEntries(examsResponse.headers.entries()));
    
    if (examsResponse.status === 200) {
      const examsData = await examsResponse.json();
      console.log('✅ Exams Response:', examsData);
    } else {
      const errorText = await examsResponse.text();
      console.log('❌ Exams Error:', errorText.substring(0, 200));
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
};

testAPI();
