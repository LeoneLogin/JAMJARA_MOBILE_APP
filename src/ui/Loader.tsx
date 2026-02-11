import { Spinner, Text, YStack } from 'tamagui';

type Props = {
  label?: string;
};

export function Loader({ label = 'Chargement...' }: Props) {
  return (
    <YStack alignItems="center" gap="$3">
      <Spinner size="large" />
      <Text>{label}</Text>
    </YStack>
  );
}
