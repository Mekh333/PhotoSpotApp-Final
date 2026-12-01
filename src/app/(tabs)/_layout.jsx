import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const icons = { index: 'home', explore: 'compass', saved: 'bookmark', profile: 'person' };

export default function TabLayout() {
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: '#38BDF8',
      tabBarInactiveTintColor: '#94A3B8',
      tabBarStyle: { backgroundColor: '#0F172A', borderTopColor: '#1E293B' },
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      tabBarIcon: ({ focused, color }) => route.name === 'camera' ? (
        <View style={styles.camera}>
          <Ionicons name="camera-outline" size={22} color="#0F172A" />
        </View>
      ) : (
        <Ionicons name={icons[route.name] + (focused ? '' : '-outline')} size={22} color={color} />
      ),
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="camera" options={{ title: 'Camera' }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  camera: { width: 34, height: 29, borderRadius: 13, backgroundColor: '#38BDF8', alignItems: 'center', justifyContent: 'center' },
});
