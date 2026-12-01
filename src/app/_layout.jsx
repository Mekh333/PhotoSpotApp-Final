import React, { useEffect, useState } from 'react';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'react-native';
import { SessionProvider, useSession } from '../../context/SessionContext';
import { SavedProvider } from '../../context/SavedContext';
import SplashScreen from '../../screens/SplashScreen';

function Routes() {
  const { user, guest, ready, registering } = useSession();
  const pathname = usePathname();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 450);
    return () => clearTimeout(timer);
  }, []);

  if (!ready || showSplash) return <SplashScreen />;
  const accessible = Boolean((user && !registering) || guest);

  return (
    <SavedProvider key={accessible && user ? user.uid : 'guest'} uid={accessible ? user?.uid : undefined}>
      <StatusBar barStyle={pathname === '/profile' ? 'dark-content' : 'light-content'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0F172A' } }}>
        <Stack.Protected guard={!accessible}>
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
        </Stack.Protected>
        <Stack.Protected guard={accessible}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="spot/[id]" options={{
            title: 'Photo spot', headerShown: true, headerTintColor: '#F1F5F9',
            headerStyle: { backgroundColor: '#0F172A' }, headerBackButtonDisplayMode: 'minimal',
          }} />
        </Stack.Protected>
      </Stack>
    </SavedProvider>
  );
}

export default function Layout() {
  return <SessionProvider><Routes /></SessionProvider>;
}
