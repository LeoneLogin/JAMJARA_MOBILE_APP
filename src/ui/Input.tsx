import { Input as TInput, Text, YStack, type InputProps } from 'tamagui';

type Props = InputProps & {
  label?: string;
  error?: string;
};

export function Input({ label, error, ...props }: Props) {
  return (
    <YStack gap="$2">
      {label ? <Text fontSize="$3">{label}</Text> : null}
      <TInput {...props} />
      {error ? (
        <Text fontSize="$2" color="$red10">
          {error}
        </Text>
      ) : null}
    </YStack>
  );
}
