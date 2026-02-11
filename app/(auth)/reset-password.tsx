import { useState } from 'react';
import { Text, YStack } from 'tamagui';

import { useResetPassword } from '@/hooks/auth';
import { Button } from '@/ui/Button';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export default function ResetPasswordScreen() {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const reset = useResetPassword();

  return (
    <Screen scroll>
      <Header title="Nouveau mot de passe" />
      <YStack gap="$3">
        <Input label="Token" value={token} onChangeText={setToken} />
        <Input
          label="Nouveau mot de passe"
          secureTextEntry
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <Input
          label="Confirmer le mot de passe"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <Button
          onPress={() => reset.mutate({ token, newPassword, confirmPassword })}
          disabled={reset.isPending}>
          {reset.isPending ? 'Mise a jour...' : 'Mettre a jour'}
        </Button>
        {reset.isSuccess ? <Text>Mot de passe modifie.</Text> : null}
      </YStack>
    </Screen>
  );
}
