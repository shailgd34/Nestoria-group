import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DesignSystemShowcase } from '@/components/sections/DesignSystemShowcase';

export const metadata: Metadata = {
  title: 'Design System (Development)',
  description:
    'Living Nestoria Group design system reference powered by production tokens and UI components.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== 'development') {
    notFound();
  }

  return <DesignSystemShowcase />;
}
