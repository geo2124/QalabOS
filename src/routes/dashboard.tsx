import { createFileRoute } from '@tanstack/react-router';
import { Overview } from '@/components/qalab/overview';
export const Route = createFileRoute('/dashboard')({
 head: () => ({ meta: [{ title: 'QalabOS — Dashboard' }, { name: 'description', content: 'Engineer your brand with connected packaging services for Lebanon and MENA.' }, { property: 'og:title', content: 'QalabOS — Dashboard' }, { property: 'og:description', content: 'Your packaging. Handled with precision.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Overview,
});
