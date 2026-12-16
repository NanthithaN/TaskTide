import { Container, Title, Text } from '@mantine/core';

export function LoginPage() {
  return (
    <Container size="xs" py="xl">
      <Title order={1}>Sign in to TaskTide</Title>
      <Text c="dimmed" mt="xs">
        Login form comes in Step 2.
      </Text>
    </Container>
  );
}
