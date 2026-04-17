const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';

async function testHabitsPage() {
  console.log('🧪 TESTING HABITS PAGE FUNCTIONALITY\n');
  console.log('='.repeat(60));

  try {
    // 1. Get all habits
    console.log('\n1️⃣ Testing: GET /api/habits');
    const habits = await axios.get(`${BASE_URL}/habits`);
    console.log(`   ✅ Success: Found ${habits.data.length} habits`);
    
    if (habits.data.length > 0) {
      console.log('\n   Habits in database:');
      habits.data.forEach(h => {
        console.log(`   - ${h.name} (ID: ${h.id}, Target: ${h.target_count})`);
      });
    }

    // 2. Test creating a habit
    console.log('\n2️⃣ Testing: POST /api/habits (Create new habit)');
    const newHabit = await axios.post(`${BASE_URL}/habits`, {
      name: 'Morning Exercise',
      description: 'Exercise for 30 minutes',
      frequency: 'daily',
      target_count: 1,
      icon: '🏃',
      color: '#FF6B6B'
    });
    console.log(`   ✅ Success: Created habit ID ${newHabit.data.id}`);

    // 3. Test completing a habit
    if (habits.data.length > 0) {
      const habitId = habits.data[0].id;
      console.log(`\n3️⃣ Testing: POST /api/habits/${habitId}/complete`);
      const complete = await axios.post(`${BASE_URL}/habits/${habitId}/complete`);
      console.log(`   ✅ Success: Habit completed`);
    }

    // 4. Test updating a habit
    if (habits.data.length > 0) {
      const habitId = habits.data[0].id;
      console.log(`\n4️⃣ Testing: PUT /api/habits/${habitId} (Update habit)`);
      const update = await axios.put(`${BASE_URL}/habits/${habitId}`, {
        name: habits.data[0].name,
        description: 'Updated description',
        frequency: 'daily',
        target_count: 10,
        icon: habits.data[0].icon,
        color: habits.data[0].color
      });
      console.log(`   ✅ Success: Habit updated`);
    }

    // 5. Get habit completions
    if (habits.data.length > 0) {
      const habitId = habits.data[0].id;
      const today = new Date().toISOString().split('T')[0];
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      
      console.log(`\n5️⃣ Testing: GET /api/habits/${habitId}/completions`);
      const completions = await axios.get(`${BASE_URL}/habits/${habitId}/completions?start=${weekAgo}&end=${today}`);
      console.log(`   ✅ Success: Found ${completions.data.length} completions`);
    }

    // 6. Test deleting a habit
    if (newHabit.data.id) {
      console.log(`\n6️⃣ Testing: DELETE /api/habits/${newHabit.data.id}`);
      await axios.delete(`${BASE_URL}/habits/${newHabit.data.id}`);
      console.log(`   ✅ Success: Habit deleted`);
    }

    console.log('\n' + '='.repeat(60));
    console.log('\n✅ ALL HABITS API TESTS PASSED!\n');

  } catch (error) {
    console.log('\n❌ TEST FAILED');
    console.log('Error:', error.response?.data || error.message);
    console.log('\n' + '='.repeat(60));
  }
}

testHabitsPage();
