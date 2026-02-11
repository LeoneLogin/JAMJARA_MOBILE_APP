import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, YStack } from 'tamagui';

import { useRegister } from '@/hooks/auth';
import { Button } from '@/ui/Button';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const register = useRegister();

  return (
    <Screen scroll>
      <Header title="Inscription" />
      <YStack gap="$3">
        <Input label="Nom complet (optionnel)" value={name} onChangeText={setName} />
        <Input
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          label="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button onPress={() => register.mutate({ name, email, password })} disabled={register.isPending}>
          {register.isPending ? 'Creation...' : 'Creer un compte'}
        </Button>

        <Link href="/(auth)/start" asChild>
          <Text>Deja un compte ?</Text>
        </Link>
      </YStack>
    </Screen>
  );
}
