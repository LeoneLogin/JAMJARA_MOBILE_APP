import type { ReactNode } from 'react';
import { Text, XStack } from 'tamagui';

type Props = {
  title: string;
  right?: ReactNode;
};

export function Header({ title, right }: Props) {
  return (
    <XStack alignItems="center" justifyContent="space-between">
      <Text fontSize="$8" fontWeight="700">
        {title}
      </Text>
      {right}
    </XStack>
  );
}
