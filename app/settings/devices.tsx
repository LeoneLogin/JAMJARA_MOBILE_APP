import { Text, YStack } from 'tamagui';

import { Card } from '@/ui/Card';
import { Header } from '@/ui/Header';
import { Screen } from '@/ui/Screen';

const DEVICES = [
  { id: '1', name: 'Pixel 8', lastActive: 'Aujourd hui' },
  { id: '2', name: 'iPhone 14', lastActive: 'Hier' },
];

export default function DevicesScreen() {
  return (
    <Screen scroll>
      <Header title="Appareils" />
      <YStack gap="$3">
        {DEVICES.map((device) => (
          <Card key={device.id}>
            <YStack gap="$1">
              <Text fontSize="$5" fontWeight="600">
                {device.name}
              </Text>
              <Text color="$gray10">Derniere activite: {device.lastActive}</Text>
            </YStack>
          </Card>
        ))}
      </YStack>
    </Screen>
  );
}
