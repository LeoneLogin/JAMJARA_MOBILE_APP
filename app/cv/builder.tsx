import { useState } from 'react';
import { YStack } from 'tamagui';

import { showToast } from '@/lib/format';
import { Button } from '@/ui/Button';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Screen } from '@/ui/Screen';

export default function CvBuilderScreen() {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');

  return (
    <Screen scroll>
      <Header title="Creer mon CV" />
      <YStack gap="$3">
        <Input label="Titre" value={title} onChangeText={setTitle} />
        <Input label="Resume" value={summary} onChangeText={setSummary} />
        <Button onPress={() => showToast('CV enregistre (stub)')}>Enregistrer</Button>
      </YStack>
    </Screen>
  );
}
