import { Title, Text } from '@mantine/core';
import { useParams } from 'react-router';

export function TaskDetailPage() {
  const { id } = useParams();

  return (
    <>
      <Title order={1}>Task #{id}</Title>
      <Text c="dimmed" mt="xs">
        Task detail and edit form come in Step 5.
      </Text>
    </>
  );
}
