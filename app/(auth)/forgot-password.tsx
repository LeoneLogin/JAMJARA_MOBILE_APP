import { useState } from 'react';
import { Text, YStack } from 'tamagui';

import { useForgotPassword } from '@/hooks/auth';
import { Button } from '@/ui/Button';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const forgot = useForgotPassword();

  return (
    <Screen scroll>
      <Header title="Mot de passe oublie" />
      <YStack gap="$3">
        <Input
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Button onPress={() => forgot.mutate({ email })} disabled={forgot.isPending}>
          {forgot.isPending ? 'Envoi...' : 'Envoyer le code'}
        </Button>
        {forgot.isSuccess ? <Text>Code envoye.</Text> : null}
      </YStack>
    </Screen>
  );
}
