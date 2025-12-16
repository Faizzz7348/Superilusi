'use client';

import { ThemeProvider } from './ThemeProvider';
import ThemeToggle from './ThemeToggle';
import FloatingDockWrapper from './FloatingDockWrapper';

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <ThemeToggle />
      <FloatingDockWrapper />
      {children}
    </ThemeProvider>
  );
}
