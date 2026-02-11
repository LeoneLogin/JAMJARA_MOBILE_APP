import { useState } from 'react';
import { Text, YStack } from 'tamagui';

import { useResendPassword } from '@/hooks/auth';
import { Button } from '@/ui/Button';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export default function OtpScreen() {
  const [email, setEmail] = useState('');
  const resend = useResendPassword();

  return (
    <Screen scroll>
      <Header title="Renvoyer le lien" />
      <YStack gap="$3">
        <Input
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Button onPress={() => resend.mutate({ email })} disabled={resend.isPending}>
          {resend.isPending ? 'Envoi...' : 'Renvoyer'}
        </Button>
        {resend.isSuccess ? <Text>Message envoye.</Text> : null}
      </YStack>
    </Screen>
  );
}
