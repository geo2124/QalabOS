import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '@/components/qalab/website';
export const Route = createFileRoute('/')({
 head: () => ({ meta: [{ title: 'QalabOS — Engineer Your Brand' }, { name: 'description', content: 'Engineer your brand with the QalabOS packaging procurement demo.' }, { property: 'og:title', content: 'QalabOS — Engineer Your Brand' }, { property: 'og:description', content: 'Precision packaging procurement for Lebanon and MENA.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Landing,
});
