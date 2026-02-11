import { Link } from 'expo-router';
import { Text, YStack } from 'tamagui';

import { useJobs } from '@/hooks/jobs';
import { formatDate } from '@/lib/format';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Empty } from '@/ui/Empty';
import { Header } from '@/ui/Header';
import { Loader } from '@/ui/Loader';
import { Screen } from '@/ui/Screen';

export default function HomeScreen() {
  const jobsQuery = useJobs({ limit: 10 });
  const jobs = jobsQuery.data?.pages.flatMap((page) => page.items) ?? [];
  const featured = jobs.slice(0, 2);
  const recent = jobs.slice(0, 6);

  return (
    <Screen scroll>
      <Header title="JAM JARA BASSA" />

      <YStack gap="$3">
        <Text fontSize="$6" fontWeight="700">
          En vedette
        </Text>
        {jobsQuery.isLoading ? (
          <Loader label="Chargement des jobs..." />
        ) : featured.length === 0 ? (
          <Empty title="Aucun job vedette" description="Revenez plus tard." />
        ) : (
          <YStack gap="$3">
            {featured.map((job) => (
              <Card key={job.id}>
                <YStack gap="$2">
                  <Text fontSize="$5" fontWeight="700">
                    {job.title}
                  </Text>
                  <Text>
                    {job.company} • {job.region}
                  </Text>
                  <Text color="$gray10">{formatDate(job.postedAt)}</Text>
                  <Link href={`/job/${job.id}`} asChild>
                    <Button size="$3">Voir</Button>
                  </Link>
                </YStack>
              </Card>
            ))}
          </YStack>
        )}
      </YStack>

      <YStack gap="$3">
        <Text fontSize="$6" fontWeight="700">
          Jobs recents
        </Text>
        {jobsQuery.isLoading ? (
          <Loader />
        ) : recent.length === 0 ? (
          <Empty title="Aucun job" description="Revenez plus tard." />
        ) : (
          <YStack gap="$3">
            {recent.map((job) => (
              <Card key={job.id}>
                <YStack gap="$2">
                  <Text fontSize="$5" fontWeight="600">
                    {job.title}
                  </Text>
                  <Text>
                    {job.company} • {job.region}
                  </Text>
                  <Link href={`/job/${job.id}`} asChild>
                    <Button size="$3">Details</Button>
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
      </YStack>
    </Screen>
  );
}
