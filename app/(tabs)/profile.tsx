import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text, YStack } from 'tamagui';

import { useLogout, useMe } from '@/hooks/auth';
import { useProfile } from '@/hooks/profile';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Header } from '@/ui/Header';
import { Loader } from '@/ui/Loader';
import { Screen } from '@/ui/Screen';

export default function ProfileScreen() {
  const profileQuery = useProfile();
  useMe();
  const logout = useLogout();

  const completion = profileQuery.data?.completion ?? 40;
  const fullName = profileQuery.data?.fullName ?? 'Profil';

  const handleLogout = () => {
    void logout();
  };

  return (
    <Screen scroll>
      <Header title="Profil" />
      {profileQuery.isLoading ? (
        <Loader />
      ) : (
        <YStack gap="$3">
          <Card>
            <Text fontSize="$5" fontWeight="700">
              {fullName}
            </Text>
            <Text color="$gray10">Completude: {completion}%</Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${completion}%` }]} />
            </View>
          </Card>

          <Link href="/settings/security" asChild>
            <Button>Securite</Button>
          </Link>

          <Button onPress={handleLogout}>Deconnexion</Button>
        </YStack>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    backgroundColor: '#e5e5e5',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 8,
  },
  fill: {
    height: 8,
    backgroundColor: '#0a7ea4',
  },
});
