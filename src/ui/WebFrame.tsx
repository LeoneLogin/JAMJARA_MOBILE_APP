import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { YStack } from 'tamagui';

type Props = {
  children: ReactNode;
};

export function WebFrame({ children }: Props) {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
      return undefined;
    }

    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById('root');

    const previous = {
      htmlHeight: html.style.height,
      htmlMinHeight: html.style.minHeight,
      margin: body.style.margin,
      width: body.style.width,
      height: body.style.height,
      minHeight: body.style.minHeight,
      backgroundColor: body.style.backgroundColor,
      display: body.style.display,
      justifyContent: body.style.justifyContent,
      alignItems: body.style.alignItems,
      padding: body.style.padding,
      rootHeight: root?.style.height ?? '',
      rootMinHeight: root?.style.minHeight ?? '',
    };

    html.style.height = '100%';
    html.style.minHeight = '100%';
    body.style.margin = '0';
    body.style.width = '100%';
    body.style.height = '100%';
    body.style.minHeight = '100vh';
    body.style.backgroundColor = '#0f1115';
    body.style.display = 'flex';
    body.style.justifyContent = 'center';
    body.style.alignItems = 'stretch';
    body.style.padding = '20px';

    if (root) {
      root.style.height = '100%';
      root.style.minHeight = '100vh';
    }

    return () => {
      html.style.height = previous.htmlHeight;
      html.style.minHeight = previous.htmlMinHeight;
      body.style.margin = previous.margin;
      body.style.width = previous.width;
      body.style.height = previous.height;
      body.style.minHeight = previous.minHeight;
      body.style.backgroundColor = previous.backgroundColor;
      body.style.display = previous.display;
      body.style.justifyContent = previous.justifyContent;
      body.style.alignItems = previous.alignItems;
      body.style.padding = previous.padding;
      if (root) {
        root.style.height = previous.rootHeight;
        root.style.minHeight = previous.rootMinHeight;
      }
    };
  }, []);

  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  return (
    <YStack
      flex={1}
      width={390}
      maxWidth="100%"
      minHeight={844}
      maxHeight="100%"
      position="relative"
      backgroundColor="white"
      borderRadius={28}
      overflow="hidden"
      alignSelf="center"
      borderWidth={1}
      borderColor="#E6E6E6"
      style={{ boxShadow: '0 20px 60px rgba(0, 0, 0, 0.35)' }}>
      {children}
    </YStack>
  );
}
