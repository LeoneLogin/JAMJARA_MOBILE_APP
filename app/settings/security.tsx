import { useState } from 'react';
import { Switch } from 'react-native';
import { Text, XStack, YStack } from 'tamagui';

import { showToast } from '@/lib/format';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export default function SecurityScreen() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <Screen scroll>
      <Header title="Securite" />
      <Card>
        <YStack gap="$3">
          <Input
            label="Mot de passe actuel"
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />
          <Input
            label="Nouveau mot de passe"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <Button onPress={() => showToast('Mot de passe mis a jour (stub)')}>
            Mettre a jour
          </Button>
        </YStack>
      </Card>

      <Card>
        <XStack alignItems="center" justifyContent="space-between">
          <Text>Double authentification</Text>
          <Switch value={twoFactor} onValueChange={setTwoFactor} />
        </XStack>
      </Card>
    </Screen>
  );
}
