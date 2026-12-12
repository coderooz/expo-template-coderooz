import { execSync } from 'child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { readTemplateFilesList, reconcileTemplate } from '@coderooz/core';
import { resolveTemplateDir } from './templateResolver';

export interface ScaffoldOptions {
  appName: string;
  template?: string;
  directory?: string;
}

const APP_GITIGNORE = `# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# Debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store

# local env files
.env*.local

# TypeScript
*.tsbuildinfo
`;

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function applyAppIdentity(appDir: string, appName: string): void {
  const pkgPath = join(appDir, 'package.json');
  if (existsSync(pkgPath)) {
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
    pkg.name = appName;
    writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  }

  const appJsonPath = join(appDir, 'app.json');
  if (existsSync(appJsonPath)) {
    const appJson = JSON.parse(readFileSync(appJsonPath, 'utf-8'));
    if (appJson.expo && typeof appJson.expo === 'object') {
      appJson.expo.name = appName;
      appJson.expo.slug = slugify(appName);
    }
    writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2) + '\n');
  }
}

function ensureGitignore(appDir: string): void {
  const gitignorePath = join(appDir, '.gitignore');
  if (!existsSync(gitignorePath)) {
    writeFileSync(gitignorePath, APP_GITIGNORE);
  }
}

export function scaffoldBase(options: ScaffoldOptions): string {
  const targetDir = options.directory ?? process.cwd();
  const appDir = join(targetDir, options.appName);

  if (existsSync(appDir) && readdirSync(appDir).length > 0) {
    throw new Error(
      `Directory ${appDir} already exists and is not empty.`,
    );
  }

  // An explicit template (npm package or URL) is delegated to create-expo-app.
  if (options.template) {
    console.log(`\n  Scaffolding ${options.appName} from ${options.template}...\n`);

    execSync(
      `npx create-expo-app "${options.appName}" --template "${options.template}"`,
      {
        cwd: targetDir,
        stdio: 'inherit',
      },
    );

    console.log(`\n  Base template scaffolded at ${appDir}\n`);
    return appDir;
  }

  // Default: scaffold from the bundled template so the base and the feature
  // packages always come from the same version (no stale-npm mismatch).
  const templateDir = resolveTemplateDir();
  const templatePackageJson = join(templateDir, 'package.json');
  const listed = readTemplateFilesList(templatePackageJson);

  if (listed.length === 0) {
    throw new Error(
      `No template files listed in ${templatePackageJson}. Check the "files" field.`,
    );
  }

  // package.json is always included by npm but is not part of the "files" array,
  // so make sure it is copied too.
  const templateFiles = [
    'package.json',
    ...listed.filter((file) => file !== 'package.json'),
  ];

  console.log(`\n  Scaffolding ${options.appName} from bundled template...\n`);

  reconcileTemplate({
    templateDir,
    projectDir: appDir,
    mode: 'add-missing',
    templateFiles,
  });

  applyAppIdentity(appDir, options.appName);
  ensureGitignore(appDir);

  console.log(`\n  Base template scaffolded at ${appDir}\n`);

  return appDir;
}
