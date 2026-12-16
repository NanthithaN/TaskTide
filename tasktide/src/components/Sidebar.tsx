import { Avatar, Box, NavLink, Text } from '@mantine/core';
import classes from './Sidebar.module.css';

const NAV_ITEMS = [
  { label: 'Dashboard', key: 'dashboard' },
  { label: 'Board', key: 'board' },
  { label: 'Tasks', key: 'tasks' },
  { label: 'People', key: 'people' },
];

export function Sidebar() {
  return (
    <Box className={classes.sidebar}>
      <div className={classes.logoRow}>
        <div className={classes.logoMark} aria-hidden="true">
          T
        </div>
        <Text fw={700} size="lg">
          TaskTide
        </Text>
      </div>

      <nav className={classes.navList} aria-label="Primary navigation">
        {NAV_ITEMS.map((item, index) => (
          <NavLink
            key={item.key}
            label={item.label}
            active={index === 0}
          />
        ))}
      </nav>

      <div className={classes.accountBox}>
        <Avatar radius="xl" color="tide" size="sm">
          TT
        </Avatar>
        <div>
          <Text size="sm" fw={500}>
            Guest
          </Text>
          <Text size="xs" c="dimmed">
            Sign in on Phase 2
          </Text>
        </div>
      </div>
    </Box>
  );
}
