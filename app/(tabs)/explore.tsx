import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, XStack, YStack } from 'tamagui';

import { useJobs } from '@/hooks/jobs';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Empty } from '@/ui/Empty';
import { Header } from '@/ui/Header';
import { Input } from '@/ui/Input';
import { Loader } from '@/ui/Loader';
import { Screen } from '@/ui/Screen';

const TYPES = ['Stage', 'CDD', 'CDI'];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState<string | undefined>();

  const jobsQuery = useJobs({
    search: search.trim() || undefined,
    type,
    limit: 10,
  });

  const jobs = jobsQuery.data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <Screen scroll>
      <Header title="Explorer" />

      <YStack gap="$3">
        <Input
          label="Recherche"
          placeholder="Poste, entreprise, region"
          value={search}
          onChangeText={setSearch}
        />
        <XStack gap="$2" flexWrap="wrap">
          {TYPES.map((item) => (
            <Button
              key={item}
              size="$2"
              onPress={() => setType(type === item ? undefined : item)}>
              {item}
            </Button>
          ))}
        </XStack>
      </YStack>

      {jobsQuery.isLoading ? (
        <Loader label="Chargement..." />
      ) : jobs.length === 0 ? (
        <Empty title="Aucun resultat" description="Essayez un autre mot-cle." />
      ) : (
        <YStack gap="$3">
          {jobs.map((job) => (
            <Card key={job.id}>
              <YStack gap="$2">
                <Text fontSize="$5" fontWeight="600">
                  {job.title}
                </Text>
                <Text>
                  {job.company} • {job.region}
                </Text>
                <Link href={`/job/${job.id}`} asChild>
                  <Button size="$3">Voir</Button>
                </Link>
              </YStack>
            </Card>
          ))}
        </YStack>
      )}

      {jobsQuery.hasNextPage ? (
        <Button onPress={() => jobsQuery.fetchNextPage()} disabled={jobsQuery.isFetchingNextPage}>
          {jobsQuery.isFetchingNextPage ? 'Chargement...' : 'Charger plus'}
        </Button>
      ) : null}
    </Screen>
  );
}
