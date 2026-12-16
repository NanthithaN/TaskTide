import { Button, Container, Text, Title } from '@mantine/core';
import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <Container size="sm" py="xl">
      <Title order={1}>404 — Page not found</Title>
      <Text c="dimmed" mt="xs" mb="md">
        The page you are looking for does not exist.
      </Text>
      <Button component={Link} to="/tasks">
        Back to Tasks
      </Button>
    </Container>
  );
}
