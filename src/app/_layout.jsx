import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { SessionProvider, useSession } from '../../context/SessionContext';
import { SavedProvider } from '../../context/SavedContext';
import { ReviewsProvider } from '../../context/ReviewsContext';
import { colors } from '../../components/Design';
import SplashScreen from '../../screens/SplashScreen';

function Routes() {
  const { user, ready, registering } = useSession();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 450);
    return () => clearTimeout(timer);
  }, []);

  if (!ready || showSplash) return <SplashScreen />;
  const accessible = Boolean(user?.displayName && !registering);
  const uid = accessible ? user.uid : undefined;

  return (
    <SavedProvider key={uid ?? 'signed-out'} uid={uid}>
      <ReviewsProvider uid={uid}>
        <StatusBar barStyle="light-content" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}>
          <Stack.Protected guard={!user}>
            <Stack.Screen name="login" />
          </Stack.Protected>
          <Stack.Protected guard={!accessible}>
            <Stack.Screen name="signup" options={{ gestureEnabled: false }} />
          </Stack.Protected>
          <Stack.Protected guard={accessible}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="spot/[id]" />
            <Stack.Screen name="map" />
            <Stack.Screen name="reviews/[id]" />
            <Stack.Screen name="write-review/[id]" />
          </Stack.Protected>
        </Stack>
      </ReviewsProvider>
    </SavedProvider>
  );
}

export default function Layout() {
  return <SessionProvider><Routes /></SessionProvider>;
}
