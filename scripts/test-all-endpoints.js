const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';

async function testAllEndpoints() {
  console.log('🔍 COMPREHENSIVE API ENDPOINT TEST\n');
  console.log('='.repeat(60));

  const tests = [];

  // 1. Health Check
  tests.push({
    name: 'Health Check',
    method: 'GET',
    url: `${BASE_URL}/health`,
    expected: 'status: ok'
  });

  // 2. Habits - GET
  tests.push({
    name: 'Get Habits',
    method: 'GET',
    url: `${BASE_URL}/habits`,
    expected: 'array of habits'
  });

  // 3. Habits - POST (Create)
  tests.push({
    name: 'Create Habit',
    method: 'POST',
    url: `${BASE_URL}/habits`,
    data: {
      name: 'Test Habit',
      description: 'Testing API',
      frequency: 'daily',
      target_count: 5,
      icon: '🧪',
      color: '#FF0000'
    },
    expected: 'habit created'
  });

  // 4. Health Logs - Today
  tests.push({
    name: 'Get Today Health Log',
    method: 'GET',
    url: `${BASE_URL}/health-logs/today`,
    expected: 'health log object'
  });

  // 5. Health Logs - Create/Update
  tests.push({
    name: 'Update Health Log',
    method: 'POST',
    url: `${BASE_URL}/health-logs`,
    data: {
      date: new Date().toISOString().split('T')[0],
      mood_score: 8,
      energy_level: 7,
      stress_level: 3
    },
    expected: 'health log updated'
  });

  // 6. Hydration - Today
  tests.push({
    name: 'Get Today Hydration',
    method: 'GET',
    url: `${BASE_URL}/hydration/today`,
    expected: 'hydration data'
  });

  // 7. Hydration - Add Cup
  tests.push({
    name: 'Add Water Cup',
    method: 'POST',
    url: `${BASE_URL}/hydration/add`,
    expected: 'cup added'
  });

  // 8. Goals - GET
  tests.push({
    name: 'Get Goals',
    method: 'GET',
    url: `${BASE_URL}/goals`,
    expected: 'array of goals'
  });

  // 9. Goals - Create
  tests.push({
    name: 'Create Goal',
    method: 'POST',
    url: `${BASE_URL}/goals`,
    data: {
      title: 'Test Goal',
      description: 'Testing goals API',
      category: 'fitness',
      target_value: 100,
      current_value: 0,
      unit: 'reps',
      deadline: '2026-12-31'
    },
    expected: 'goal created'
  });

  // 10. Breaks - Today
  tests.push({
    name: 'Get Today Breaks',
    method: 'GET',
    url: `${BASE_URL}/breaks/today`,
    expected: 'breaks array'
  });

  // 11. Breaks - Log
  tests.push({
    name: 'Log Break',
    method: 'POST',
    url: `${BASE_URL}/breaks`,
    data: {
      type: 'stretch',
      duration: 5
    },
    expected: 'break logged'
  });

  // 12. Gamification - Stats
  tests.push({
    name: 'Get User Stats',
    method: 'GET',
    url: `${BASE_URL}/gamification/stats`,
    expected: 'user stats'
  });

  // 13. Gamification - Add XP
  tests.push({
    name: 'Add XP',
    method: 'POST',
    url: `${BASE_URL}/gamification/xp`,
    data: {
      amount: 50,
      reason: 'Testing XP system'
    },
    expected: 'XP added'
  });

  // 14. Sessions - GET
  tests.push({
    name: 'Get Sessions',
    method: 'GET',
    url: `${BASE_URL}/sessions?start=2026-04-01&end=2026-04-30`,
    expected: 'sessions array'
  });

  // 15. Sessions - Create
  tests.push({
    name: 'Create Session',
    method: 'POST',
    url: `${BASE_URL}/sessions`,
    data: {
      type: 'focus',
      duration: 25,
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 25 * 60000).toISOString(),
      notes: 'Test session'
    },
    expected: 'session created'
  });

  // Run all tests
  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    try {
      let response;
      if (test.method === 'GET') {
        response = await axios.get(test.url);
      } else if (test.method === 'POST') {
        response = await axios.post(test.url, test.data);
      } else if (test.method === 'PUT') {
        response = await axios.put(test.url, test.data);
      } else if (test.method === 'PATCH') {
        response = await axios.patch(test.url, test.data);
      }

      console.log(`✅ ${test.name}`);
      console.log(`   Status: ${response.status}`);
      console.log(`   Data:`, JSON.stringify(response.data).substring(0, 100));
      console.log('');
      passed++;
    } catch (error) {
      console.log(`❌ ${test.name}`);
      console.log(`   Error: ${error.response?.status || error.message}`);
      console.log(`   Details:`, error.response?.data || error.message);
      console.log('');
      failed++;
    }
  }

  console.log('='.repeat(60));
  console.log(`\n📊 TEST RESULTS: ${passed} passed, ${failed} failed out of ${tests.length} tests\n`);
}

testAllEndpoints().catch(console.error);
