import { Text, YStack } from 'tamagui';

type Props = {
  title?: string;
  description?: string;
};

export function Empty({
  title = 'Aucun element',
  description = 'Aucune donnee pour le moment.',
}: Props) {
  return (
    <YStack gap="$2">
      <Text fontSize="$5" fontWeight="600">
        {title}
      </Text>
      <Text color="$gray10">{description}</Text>
    </YStack>
  );
}
