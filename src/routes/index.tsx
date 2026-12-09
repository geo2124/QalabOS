import { createFileRoute } from '@tanstack/react-router';
import { Overview } from '@/components/qalab/overview';
export const Route = createFileRoute('/')({
 head: () => ({ meta: [{ title: 'QalabOS — Overview' }, { name: 'description', content: 'Engineer your brand with the QalabOS packaging procurement demo.' }, { property: 'og:title', content: 'QalabOS — Overview' }, { property: 'og:description', content: 'Precision packaging procurement for Lebanon and MENA.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Overview,
});
