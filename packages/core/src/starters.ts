/**
 * [File Info]
 * Name: starters.ts
 * Purpose: Formal starter templates catalog for expo-template-coderooz
 * Module: Core — Starters
 */

export interface ExpoStarterDefinition {
  id: string;
  name: string;
  description: string;
  category: 'minimal' | 'auth' | 'commerce' | 'productivity' | 'admin';
  recommendedFeatures: string[];
  defaultScreens: string[];
  useCase: string;
}

export const expoStarterCatalog: ExpoStarterDefinition[] = [
  {
    id: 'blank-starter',
    name: 'Blank Starter',
    description: 'Clean minimal Expo foundation with TypeScript, NativeWind, and typed navigation',
    category: 'minimal',
    recommendedFeatures: ['design-system', 'icons', 'pages'],
    defaultScreens: ['Home', 'Settings'],
    useCase: 'Minimal greenfield apps and rapid prototyping',
  },
  {
    id: 'auth-app',
    name: 'Authentication App',
    description: 'Complete mobile auth architecture with biometric unlock, secure storage, and onboarding',
    category: 'auth',
    recommendedFeatures: ['auth', 'biometrics', 'design-system', 'components', 'icons', 'pages'],
    defaultScreens: ['Splash', 'Auth', 'Home', 'Profile', 'Settings'],
    useCase: 'Apps requiring secure login, session token refresh, and Face ID / Fingerprint verification',
  },
  {
    id: 'ecommerce-app',
    name: 'E-commerce App',
    description: 'Mobile retail foundation with product catalog, cart drawer, checkout, and local SQLite caching',
    category: 'commerce',
    recommendedFeatures: ['sqlite', 'api', 'design-system', 'components', 'icons', 'pages', 'notifs'],
    defaultScreens: ['Home', 'Catalog', 'ProductDetail', 'Cart', 'Checkout', 'Orders'],
    useCase: 'Mobile shopping, physical/digital product retail, and inventory showcase',
  },
  {
    id: 'task-manager',
    name: 'Task Manager',
    description: 'Offline-first productivity app with SQLite persistence, task categories, and local push notifications',
    category: 'productivity',
    recommendedFeatures: ['sqlite', 'dynamic-pages', 'notifs', 'design-system', 'components', 'icons'],
    defaultScreens: ['Home', 'TaskList', 'TaskDetail', 'CreateTask', 'Calendar', 'Settings'],
    useCase: 'To-do lists, project tracking, daily reminders, and offline productivity',
  },
  {
    id: 'admin-dashboard',
    name: 'Admin Dashboard',
    description: 'Mobile operations interface with KPI metric cards, status pills, user management, and audit logs',
    category: 'admin',
    recommendedFeatures: ['api', 'design-system', 'components', 'icons', 'pages', 'pdf'],
    defaultScreens: ['Home', 'Metrics', 'Users', 'Logs', 'Reports', 'Settings'],
    useCase: 'Internal company dashboards, metrics monitoring, and operational admin tools',
  },
];

export function getStarterById(id: string): ExpoStarterDefinition | undefined {
  return expoStarterCatalog.find((s) => s.id === id);
}

export function listStartersByCategory(category: ExpoStarterDefinition['category']): ExpoStarterDefinition[] {
  return expoStarterCatalog.filter((s) => s.category === category);
}
