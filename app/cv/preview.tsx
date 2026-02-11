import { Linking } from 'react-native';
import { YStack } from 'tamagui';

import { useCv } from '@/hooks/cv';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Empty } from '@/ui/Empty';
import { Header } from '@/ui/Header';
import { Loader } from '@/ui/Loader';
import { Screen } from '@/ui/Screen';

export default function CvPreviewScreen() {
  const cvQuery = useCv();
  const pdfUrl = cvQuery.data?.pdfUrl ?? null;

  return (
    <Screen scroll>
      <Header title="Apercu CV" />
      {cvQuery.isLoading ? (
        <Loader />
      ) : !cvQuery.data ? (
        <Empty title="Aucun CV" description="Creez votre CV pour commencer." />
      ) : (
        <Card>
          <YStack gap="$2">
            <Empty title="CV pret" description="Votre CV est pret a etre partage." />
          </YStack>
        </Card>
      )}
      <Button
        onPress={() => {
          if (pdfUrl) {
            void Linking.openURL(pdfUrl);
          }
        }}
        disabled={!pdfUrl}>
        {pdfUrl ? 'Voir le PDF' : 'PDF indisponible'}
      </Button>
    </Screen>
  );
}
