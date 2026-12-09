import { createFileRoute } from '@tanstack/react-router';
import { Builder } from '@/components/qalab/builder';
export const Route = createFileRoute('/builder')({
 head: () => ({ meta: [{ title: 'QalabOS — Spec & Pricing' }, { name: 'description', content: 'Engineer your brand with the QalabOS packaging procurement demo.' }, { property: 'og:title', content: 'QalabOS — Spec & Pricing' }, { property: 'og:description', content: 'Precision packaging procurement for Lebanon and MENA.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Builder,
});
