import { Link } from 'expo-router';
import { Text, YStack } from 'tamagui';

import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Header } from '@/ui/Header';
import { Screen } from '@/ui/Screen';

export default function CvIndexScreen() {
  return (
    <Screen scroll>
      <Header title="CV" />
      <Card>
        <YStack gap="$2">
          <Text fontSize="$5" fontWeight="700">
            Votre CV
          </Text>
          <Text>Gardez votre CV a jour pour plus d&apos;opportunites.</Text>
        </YStack>
      </Card>
      <YStack gap="$2">
        <Link href="/cv/builder" asChild>
          <Button>Creer / Modifier</Button>
        </Link>
        <Link href="/cv/preview" asChild>
          <Button>Apercu</Button>
        </Link>
      </YStack>
    </Screen>
  );
}
