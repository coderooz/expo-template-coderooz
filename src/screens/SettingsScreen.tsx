/**@format
 * @coderooz
 * @author (Ranit Saha) <contact@coderooz.in>
 * @filePath src/screens/SettingsScreen.tsx
 * @accessPath @/screens/SettingsScreen
 * @description Basic settings screen: app info, links to the standard info screens and stored-data management
 * @created 2025-11-21
 * @lastModified 2026-10-11
 * @version 2.0.0
 */

import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import * as Application from 'expo-application';
import storage from '@/lib/storage';

const LINKS = [
  {
    label: 'About',
    description: 'App info and contact',
    route: 'About',
  },
  {
    label: 'Licenses',
    description: 'Open source libraries',
    route: 'Licenses',
  },
  {
    label: 'Policies',
    description: 'Privacy, terms and EULA',
    route: 'Policies',
  },
];

export default function SettingsScreen() {
  const navigation = useNavigation<any>();

  const appName = Application.applicationName ?? 'MyApp';
  const appVersion = Application.nativeApplicationVersion ?? '1.0.0';
  const buildNumber = Application.nativeBuildVersion ?? '1';

  const confirmClearData = () => {
    Alert.alert(
      'Clear app data',
      'This removes everything the app stored on this device. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            storage
              .clear()
              .then(() =>
                Alert.alert('Success', 'All stored data has been cleared.')
              )
              .catch(() =>
                Alert.alert('Error', 'Unable to clear data. Try again later.')
              );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="items-center px-6 pb-6 pt-8">
          <View className="h-16 w-16 items-center justify-center rounded-2xl bg-blue-500">
            <Text className="text-3xl font-bold text-white">
              {appName.charAt(0)}
            </Text>
          </View>

          <Text className="mt-3 text-xl font-bold text-gray-900">
            {appName}
          </Text>

          <Text className="mt-1 text-sm text-gray-500">
            Version {appVersion} (Build {buildNumber})
          </Text>
        </View>

        <View className="px-6">
          <Text className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Information
          </Text>

          <View className="mb-6 overflow-hidden rounded-xl border border-gray-200">
            {LINKS.map((link, index) => (
              <TouchableOpacity
                key={link.route}
                onPress={() => navigation.navigate(link.route)}
                className={`flex-row items-center justify-between bg-white px-4 py-4 ${
                  index < LINKS.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <View className="flex-1">
                  <Text className="text-base font-medium text-gray-900">
                    {link.label}
                  </Text>
                  <Text className="mt-0.5 text-xs text-gray-500">
                    {link.description}
                  </Text>
                </View>
                <Text className="ml-3 text-lg text-gray-400">›</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Storage
          </Text>

          <TouchableOpacity
            onPress={confirmClearData}
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-4"
          >
            <Text className="text-base font-medium text-red-600">
              Clear app data
            </Text>
            <Text className="mt-0.5 text-xs text-red-400">
              Removes everything stored on this device
            </Text>
          </TouchableOpacity>
        </View>

        <Text className="mb-8 mt-8 text-center text-xs text-gray-400">
          Made with ❤️ by Coderooz
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
