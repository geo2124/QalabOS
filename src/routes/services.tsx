import { createFileRoute } from '@tanstack/react-router';
import { Services } from '@/components/qalab/website';
export const Route = createFileRoute('/services')({
 head: () => ({ meta: [{ title: 'QalabOS — Our Services' }, { name: 'description', content: 'Engineer your brand with connected packaging services for Lebanon and MENA.' }, { property: 'og:title', content: 'QalabOS — Our Services' }, { property: 'og:description', content: 'Your packaging. Handled with precision.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Services,
});
