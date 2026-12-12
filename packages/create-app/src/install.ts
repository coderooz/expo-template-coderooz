import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

export function runPostInstall(projectDir: string): void {
  console.log('\n  Installing dependencies...\n');

  execSync('npm install', {
    cwd: projectDir,
    stdio: 'inherit',
  });

  execSync('npx expo install --fix', {
    cwd: projectDir,
    stdio: 'inherit',
  });

  const navScript = join(projectDir, 'scripts', 'generate-navigation.js');
  if (existsSync(navScript)) {
    execSync('node scripts/generate-navigation.js', {
      cwd: projectDir,
      stdio: 'inherit',
    });
  }

  console.log('\n  ✓ Dependencies installed\n');
}

export function printNextSteps(projectDir: string): void {
  const appName = projectDir.split(/[\\/]/).pop();

  console.log('\n  ──────────────────────────────────────');
  console.log('   Coderooz app ready!');
  console.log('  ──────────────────────────────────────\n');
  console.log(`  cd ${appName}`);
  console.log('  npm start\n');
  console.log('  Screens auto-register: create src/screens/MyScreen.tsx');
  console.log('  and its route is wired on the next `npm start` (npm run nav:sync).\n');
  console.log('  Add more features later:');
  console.log('  coderooz add sqlite');
  console.log('  coderooz add camera\n');
}
