import React from 'react';
import { Toaster } from 'sonner';
import { useTheme } from 'next-themes';

export default function SonnerToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
      toastOptions={{ style: { fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' } }}
    />
  );
}