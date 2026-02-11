import { Text, XStack, YStack } from 'tamagui';

import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export function TestUiScreen() {
  return (
    <Screen scroll>
      <Header title="UI Test" right={<Button size="$2">Action</Button>} />

      <Card>
        <YStack gap="$3">
          <Text fontSize="$8" fontWeight="800">
            Interface de test
          </Text>
          <Text color="$gray10">
            Ecran statique pour valider le rendu web avant Android Studio.
          </Text>
          <XStack gap="$2" flexWrap="wrap">
            <Button>Primary</Button>
            <Button chromeless>Secondaire</Button>
          </XStack>
        </YStack>
      </Card>

      <YStack gap="$3">
        <Text fontSize="$6" fontWeight="700">
          Statistiques
        </Text>
        <XStack gap="$3" flexWrap="wrap">
          <Card width="48%">
            <YStack gap="$2">
              <Text color="$gray10">Candidatures</Text>
              <Text fontSize="$7" fontWeight="800">
                128
              </Text>
            </YStack>
          </Card>
          <Card width="48%">
            <YStack gap="$2">
              <Text color="$gray10">Entretiens</Text>
              <Text fontSize="$7" fontWeight="800">
                12
              </Text>
            </YStack>
          </Card>
        </XStack>
      </YStack>

      <YStack gap="$3">
        <Text fontSize="$6" fontWeight="700">
          Formulaire rapide
        </Text>
        <Card>
          <YStack gap="$3">
            <Input label="Nom" placeholder="Ex: Awa Traore" />
            <Input label="Email" placeholder="awa@example.com" keyboardType="email-address" />
            <Input label="Telephone" placeholder="+221 77 000 00 00" />
            <Button>Envoyer</Button>
          </YStack>
        </Card>
      </YStack>

      <YStack gap="$3">
        <Text fontSize="$6" fontWeight="700">
          Cartes de contenu
        </Text>
        <Card>
          <YStack gap="$2">
            <Text fontSize="$5" fontWeight="700">
              Developpeur React Native
            </Text>
            <Text color="$gray10">Dakar · Remote · CDI</Text>
            <Button size="$3">Voir details</Button>
          </YStack>
        </Card>
        <Card>
          <YStack gap="$2">
            <Text fontSize="$5" fontWeight="700">
              Designer UI
            </Text>
            <Text color="$gray10">Abidjan · Hybride · Freelance</Text>
            <Button size="$3">Voir details</Button>
          </YStack>
        </Card>
      </YStack>
    </Screen>
  );
}