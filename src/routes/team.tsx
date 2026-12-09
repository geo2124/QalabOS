import { createFileRoute } from '@tanstack/react-router';
import { Team } from '@/components/qalab/team';
export const Route = createFileRoute('/team')({
 head: () => ({ meta: [{ title: 'QalabOS — AI Command Hub' }, { name: 'description', content: 'Engineer your brand with the QalabOS packaging procurement demo.' }, { property: 'og:title', content: 'QalabOS — AI Command Hub' }, { property: 'og:description', content: 'Precision packaging procurement for Lebanon and MENA.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Team,
});
