import { useLocalSearchParams } from 'expo-router';
import { Text, YStack } from 'tamagui';

import { useApplyJob, useJob } from '@/hooks/jobs';
import { formatDate } from '@/lib/format';
import { Button } from '@/ui/Button';
import { Empty } from '@/ui/Empty';
import { Loader } from '@/ui/Loader';
import { Screen } from '@/ui/Screen';

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const jobId = Array.isArray(id) ? id[0] : id ?? '';
  const jobQuery = useJob(jobId);
  const applyJob = useApplyJob();

  if (!jobId) {
    return (
      <Screen center>
        <Empty title="Job introuvable" />
      </Screen>
    );
  }

  if (jobQuery.isLoading) {
    return (
      <Screen center>
        <Loader label="Chargement..." />
      </Screen>
    );
  }

  if (!jobQuery.data) {
    return (
      <Screen center>
        <Empty title="Job introuvable" />
      </Screen>
    );
  }

  const job = jobQuery.data;

  return (
    <Screen scroll>
      <YStack gap="$3">
        <Text fontSize="$7" fontWeight="700">
          {job.title}
        </Text>
        <Text>
          {job.company} • {job.region}
        </Text>
        <Text color="$gray10">{formatDate(job.postedAt)}</Text>
        <Text>{job.summary ?? 'Description a venir.'}</Text>
        <Button onPress={() => applyJob.mutate(job.id)} disabled={applyJob.isPending}>
          {applyJob.isPending ? 'Candidature...' : 'Postuler'}
        </Button>
      </YStack>
    </Screen>
  );
}
