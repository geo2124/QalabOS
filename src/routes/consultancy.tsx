import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/qalab/website';
export const Route = createFileRoute('/consultancy')({
 head: () => ({ meta: [{ title: 'QalabOS — Packaging Consultancy' }, { name: 'description', content: 'Engineer your brand with connected packaging services for Lebanon and MENA.' }, { property: 'og:title', content: 'QalabOS — Packaging Consultancy' }, { property: 'og:description', content: 'Your packaging. Handled with precision.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Consultancy,
});
function Consultancy() { return <ContactPage consultancy/>; }
