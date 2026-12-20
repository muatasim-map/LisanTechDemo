import type { Metadata } from 'next';
import Terminal from './terminal';

export const metadata: Metadata = {
  title: 'Lisan Tech Labs | Website Diagnostics',
  description: 'Assess your website’s search visibility, accessibility, technical health and more with Lisan Tech Intelligence.',
  alternates: { canonical: '/labs' },
};

export default function LabsPage() {
  return <Terminal />;
}
