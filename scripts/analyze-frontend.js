const fs = require('fs');
const path = require('path');

console.log('🔍 FRONTEND PAGES ANALYSIS\n');
console.log('='.repeat(60));

const pagesDir = path.join(__dirname, 'src', 'pages');
const pages = fs.readdirSync(pagesDir);

const analysis = {
  withBackend: [],
  mockData: [],
  static: []
};

pages.forEach(file => {
  const filePath = path.join(pagesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  
  const pageName = file.replace('.jsx', '');
  
  // Check if uses API
  const usesAPI = content.includes('import api from') || content.includes('from "../services/api"');
  const usesAxios = content.includes('axios');
  const usesFetch = content.includes('fetch(');
  const hasMockData = content.includes('const initialData') || content.includes('const mockData') || content.includes('useState([');
  const hasBackendComment = content.includes('TODO') && content.includes('backend');
  
  const info = {
    name: pageName,
    usesAPI,
    usesAxios,
    usesFetch,
    hasMockData,
    hasBackendComment,
    hasState: content.includes('useState'),
    hasEffect: content.includes('useEffect'),
    hasToast: content.includes('toast'),
    hasMotion: content.includes('framer-motion'),
    hasZustand: content.includes('useAppStore')
  };
  
  if (usesAPI || usesAxios || usesFetch) {
    analysis.withBackend.push(info);
  } else if (hasMockData || hasBackendComment) {
    analysis.mockData.push(info);
  } else {
    analysis.static.push(info);
  }
});

console.log('\n✅ PAGES WITH BACKEND INTEGRATION:');
analysis.withBackend.forEach(p => {
  console.log(`\n   📄 ${p.name}`);
  console.log(`      - API: ${p.usesAPI ? '✅' : '❌'}`);
  console.log(`      - State: ${p.hasState ? '✅' : '❌'}`);
  console.log(`      - Effects: ${p.hasEffect ? '✅' : '❌'}`);
  console.log(`      - Toast: ${p.hasToast ? '✅' : '❌'}`);
  console.log(`      - Animations: ${p.hasMotion ? '✅' : '❌'}`);
  console.log(`      - Zustand: ${p.hasZustand ? '✅' : '❌'}`);
});

console.log('\n\n⚠️  PAGES WITH MOCK DATA (Need Backend):');
analysis.mockData.forEach(p => {
  console.log(`   📄 ${p.name}`);
  if (p.hasBackendComment) console.log(`      - Has TODO comment for backend`);
});

console.log('\n\n📋 STATIC PAGES (No Backend Needed):');
analysis.static.forEach(p => {
  console.log(`   📄 ${p.name}`);
});

console.log('\n' + '='.repeat(60));
console.log(`\n📊 SUMMARY:`);
console.log(`   ✅ Backend Integrated: ${analysis.withBackend.length}`);
console.log(`   ⚠️  Mock Data: ${analysis.mockData.length}`);
console.log(`   📋 Static: ${analysis.static.length}`);
console.log(`   📄 Total Pages: ${pages.length}\n`);
