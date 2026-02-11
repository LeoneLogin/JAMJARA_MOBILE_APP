import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, XStack, YStack } from 'tamagui';

import { useLogin, useRegister } from '@/hooks/auth';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

type Mode = 'login' | 'register';

export default function StartScreen() {
  const [mode, setMode] = useState<Mode>('login');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const login = useLogin();

  const [name, setName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const register = useRegister();

  return (
    <Screen scroll>
      <Header title="Connexion" />

      <XStack gap="$2">
        <Button onPress={() => setMode('login')} chromeless={mode !== 'login'}>
          Connexion
        </Button>
        <Button onPress={() => setMode('register')} chromeless={mode !== 'register'}>
          Inscription
        </Button>
      </XStack>

      {mode === 'login' ? (
        <Card>
          <YStack gap="$3">
            <Input
              label="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              value={loginEmail}
              onChangeText={setLoginEmail}
            />
            <Input
              label="Mot de passe"
              secureTextEntry
              value={loginPassword}
              onChangeText={setLoginPassword}
            />
            <Button onPress={() => login.mutate({ email: loginEmail, password: loginPassword })} disabled={login.isPending}>
              {login.isPending ? 'Connexion...' : 'Se connecter'}
            </Button>
            <Link href="/(auth)/forgot-password" asChild>
              <Text>Mot de passe oublie ?</Text>
            </Link>
          </YStack>
        </Card>
      ) : (
        <Card>
          <YStack gap="$3">
            <Input label="Nom complet (optionnel)" value={name} onChangeText={setName} />
            <Input
              label="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              value={registerEmail}
              onChangeText={setRegisterEmail}
            />
            <Input
              label="Mot de passe"
              secureTextEntry
              value={registerPassword}
              onChangeText={setRegisterPassword}
            />
            <Button
              onPress={() =>
                register.mutate({ name, email: registerEmail, password: registerPassword })
              }
              disabled={register.isPending}>
              {register.isPending ? 'Creation...' : 'Creer un compte'}
            </Button>
          </YStack>
        </Card>
      )}
    </Screen>
  );
}
