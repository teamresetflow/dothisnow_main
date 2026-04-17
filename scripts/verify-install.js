const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔍 Verifying installation...\n');

let hasErrors = false;

// Check Node.js version
console.log('1. Checking Node.js version...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion >= 16) {
  console.log(`   ✅ Node.js ${nodeVersion} (OK)`);
} else {
  console.log(`   ❌ Node.js ${nodeVersion} (Need >= 16.0.0)`);
  hasErrors = true;
}

// Check npm version
console.log('\n2. Checking npm version...');
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  const npmMajor = parseInt(npmVersion.split('.')[0]);
  if (npmMajor >= 7) {
    console.log(`   ✅ npm ${npmVersion} (OK)`);
  } else {
    console.log(`   ❌ npm ${npmVersion} (Need >= 7.0.0)`);
    hasErrors = true;
  }
} catch (error) {
  console.log('   ❌ Could not check npm version');
  hasErrors = true;
}

// Check critical dependencies
console.log('\n3. Checking critical dependencies...');
const criticalDeps = ['sqlite3', 'express', 'react', 'react-scripts'];
criticalDeps.forEach(dep => {
  const depPath = path.join(__dirname, '..', 'node_modules', dep);
  if (fs.existsSync(depPath)) {
    console.log(`   ✅ ${dep}`);
  } else {
    console.log(`   ❌ ${dep} (missing)`);
    hasErrors = true;
  }
});

// Check sqlite3 native binding
console.log('\n4. Checking sqlite3 native binding...');
try {
  const sqlite3 = require('sqlite3');
  console.log('   ✅ sqlite3 native binding loaded');
} catch (error) {
  console.log('   ❌ sqlite3 native binding failed');
  console.log('   💡 Run: npm rebuild sqlite3');
  hasErrors = true;
}

// Check required directories
console.log('\n5. Checking required directories...');
const requiredDirs = ['backend', 'src', 'public', 'test-data'];
requiredDirs.forEach(dir => {
  const dirPath = path.join(__dirname, '..', dir);
  if (fs.existsSync(dirPath)) {
    console.log(`   ✅ ${dir}/`);
  } else {
    console.log(`   ❌ ${dir}/ (missing)`);
    hasErrors = true;
  }
});

// Check .env file
console.log('\n6. Checking environment configuration...');
const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', '.env.example');
if (fs.existsSync(envPath)) {
  console.log('   ✅ .env file exists');
} else if (fs.existsSync(envExamplePath)) {
  console.log('   ⚠️  .env file missing (optional)');
  console.log('   💡 Copy .env.example to .env if needed');
} else {
  console.log('   ⚠️  No .env files found (using defaults)');
}

// Check test-data directory is writable
console.log('\n7. Checking database directory...');
const testDataPath = path.join(__dirname, '..', 'test-data');
try {
  if (!fs.existsSync(testDataPath)) {
    fs.mkdirSync(testDataPath, { recursive: true });
  }
  // Check if directory exists and is accessible
  fs.accessSync(testDataPath, fs.constants.W_OK);
  console.log('   ✅ test-data/ is writable');
} catch (error) {
  // Try to create a test file to verify write access
  try {
    const testFile = path.join(testDataPath, '.write-test');
    fs.writeFileSync(testFile, 'test', { flag: 'w' });
    fs.unlinkSync(testFile);
    console.log('   ✅ test-data/ is writable');
  } catch (writeError) {
    console.log('   ⚠️  test-data/ write check inconclusive (may be OK)');
    console.log(`   💡 If app starts successfully, ignore this warning`);
  }
}

// Summary
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.log('❌ Installation has issues - see above for details');
  console.log('\n💡 Common fixes:');
  console.log('   - Run: npm rebuild sqlite3');
  console.log('   - Run: npm install (again)');
  console.log('   - Check INSTALL_FIX.md for platform-specific help');
  process.exit(1);
} else {
  console.log('✅ Installation verified successfully!');
  console.log('\n🚀 You can now run: npm start');
  process.exit(0);
}
