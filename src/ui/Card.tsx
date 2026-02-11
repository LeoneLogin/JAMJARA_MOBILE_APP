import type { ReactNode } from 'react';
import { Card as TCard, type CardProps } from 'tamagui';

type Props = CardProps & {
  children: ReactNode;
};

export function Card({ children, ...props }: Props) {
  return (
    <TCard bordered padding="$4" {...props}>
      {children}
    </TCard>
  );
}
