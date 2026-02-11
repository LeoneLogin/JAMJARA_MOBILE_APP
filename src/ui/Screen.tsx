import type { ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { YStack } from 'tamagui';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  center?: boolean;
};

export function Screen({ children, scroll, center }: Props) {
  if (scroll) {
    return (
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <YStack
          flex={1}
          padding="$4"
          gap="$4"
          alignItems={center ? 'center' : 'stretch'}
          justifyContent={center ? 'center' : 'flex-start'}>
          {children}
        </YStack>
      </ScrollView>
    );
  }

  return (
    <YStack
      flex={1}
      padding="$4"
      gap="$4"
      alignItems={center ? 'center' : 'stretch'}
      justifyContent={center ? 'center' : 'flex-start'}>
      {children}
    </YStack>
  );
}
