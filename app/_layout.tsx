import { Tabs } from 'expo-router';
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Platform, Text } from 'react-native';

// Create query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
    },
  },
});

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#007AFF',
          headerShown: false,
          tabBarStyle: Platform.select({
            ios: {
              position: 'absolute',
            },
            default: {},
          }),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: '首頁 Home',
            tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          }}
        />
        <Tabs.Screen
          name="scan"
          options={{
            title: '掃描 Scan',
            tabBarIcon: ({ color }) => <TabBarIcon name="camera" color={color} />,
          }}
        />
        <Tabs.Screen
          name="history"
          options={{
            title: '歷史 History',
            tabBarIcon: ({ color }) => <TabBarIcon name="time" color={color} />,
          }}
        />
      </Tabs>
    </QueryClientProvider>
  );
}

// Simple icon component (replace with expo-symbols or react-native-vector-icons in production)
function TabBarIcon({ name, color }: { name: string; color: string }) {
  const icons: Record<string, string> = {
    home: '🏠',
    camera: '📷',
    time: '🕒',
  };
  
  return <Text style={{ fontSize: 24, color }}>{icons[name] || '•'}</Text>;
}
