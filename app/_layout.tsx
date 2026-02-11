import 'react-native-reanimated';

import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { QueryClientProvider } from '@tanstack/react-query';
import { TamaguiProvider, Theme } from 'tamagui';

import { queryClient } from '@/config/queryClient';
import { tamaguiConfig } from '@/config/tamagui';
import { useAuthStore } from '@/store/authStore';
import { useOnboardingStore } from '@/store/onboardingStore';
import { WebFrame } from '@/ui/WebFrame';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const hydrate = useAuthStore((s) => s.hydrate);
  const { accessToken, hydrated } = useAuthStore((s) => ({
    accessToken: s.accessToken,
    hydrated: s.hydrated,
  }));
  const { hasSeen, hydrated: onboardingHydrated, hydrate: hydrateOnboarding } =
    useOnboardingStore((s) => ({
      hasSeen: s.hasSeen,
      hydrated: s.hydrated,
      hydrate: s.hydrate,
    }));
  const rootNavigationState = useRootNavigationState();
  const segments = useSegments();
  const router = useRouter();
  const [canNavigate, setCanNavigate] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setCanNavigate(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    hydrate();
    hydrateOnboarding();
  }, [hydrate, hydrateOnboarding]);

  useEffect(() => {
    if (!canNavigate || !hydrated || !onboardingHydrated || !rootNavigationState?.key) return;
    const inAuthGroup = segments[0] === '(auth)';
    const inOnboarding = inAuthGroup && segments[1] === 'onboarding';

    if (!accessToken) {
      if (!hasSeen && !inOnboarding) {
        router.replace('/(auth)/onboarding');
        return;
      }
      if (hasSeen && (!inAuthGroup || inOnboarding)) {
        router.replace('/(auth)/start');
      }
      return;
    }

    if (accessToken && inAuthGroup) {
      router.replace('/(tabs)/home');
    }
  }, [accessToken, canNavigate, hasSeen, hydrated, onboardingHydrated, rootNavigationState, router, segments]);

  return (
    <TamaguiProvider config={tamaguiConfig}>
      <Theme name={colorScheme === 'dark' ? 'dark' : 'light'}>
        <QueryClientProvider client={queryClient}>
          <WebFrame>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="job/[id]" options={{ headerShown: true, title: 'Detail du job' }} />
              <Stack.Screen name="cv/index" options={{ headerShown: true, title: 'CV' }} />
              <Stack.Screen
                name="cv/builder"
                options={{ headerShown: true, title: 'Creer mon CV' }}
              />
              <Stack.Screen name="cv/preview" options={{ headerShown: true, title: 'Apercu CV' }} />
              <Stack.Screen name="settings/security" options={{ headerShown: true, title: 'Securite' }} />
              <Stack.Screen name="settings/devices" options={{ headerShown: true, title: 'Appareils' }} />
            </Stack>
          </WebFrame>
          <StatusBar style="auto" />
        </QueryClientProvider>
      </Theme>
    </TamaguiProvider>
  );
}
