import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Text, XStack, YStack } from 'tamagui';

import { useOnboardingStore } from '@/store/onboardingStore';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';

const PAGES = [
  {
    title: 'Bienvenue sur JAM JARA BASSA',
    description: 'Trouvez des opportunites qui correspondent a votre profil.',
  },
  {
    title: 'Postulez en quelques clics',
    description: 'Suivez vos candidatures et restez informe rapidement.',
  },
  {
    title: 'Votre CV toujours a jour',
    description: 'Centralisez votre profil et partagez votre CV facilement.',
  },
];

export default function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const markSeen = useOnboardingStore((s) => s.markSeen);
  const router = useRouter();

  const handleNext = async () => {
    if (index < PAGES.length - 1) {
      setIndex((current) => current + 1);
      return;
    }
    await markSeen();
    router.replace('/(auth)/start');
  };
  const currentPage = PAGES[index];

  return (
    <Screen>
      <YStack flex={1} justifyContent="space-between" padding="$5" backgroundColor="white">
        <YStack gap="$4" marginTop="$8">
          <Text fontSize="$9" fontWeight="800">
            {currentPage.title}
          </Text>
          <Text color="$gray10" fontSize="$5">
            {currentPage.description}
          </Text>
        </YStack>

        <YStack gap="$4" marginBottom="$4">
          <XStack justifyContent="center" gap="$2">
            {PAGES.map((page, pageIndex) => (
              <YStack
                key={page.title}
                width={10}
                height={10}
                borderRadius={999}
                backgroundColor={pageIndex === index ? '$blue10' : '$gray6'}
              />
            ))}
          </XStack>

          <Button onPress={handleNext}>
            {index === PAGES.length - 1 ? 'Demarrer' : 'Suivant'}
          </Button>
        </YStack>
      </YStack>
    </Screen>
  );
}
