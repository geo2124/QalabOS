import { createFileRoute } from '@tanstack/react-router';
import { Prepress } from '@/components/qalab/prepress';
export const Route = createFileRoute('/prepress')({
 validateSearch: (search: Record<string, unknown>): { order?: string } => ({ ...(typeof search['order'] === 'string' ? { order: search['order'] } : {}) }),
 head: () => ({ meta: [{ title: 'QalabOS — Prepress & Compliance' }, { name: 'description', content: 'Simulate packaging artwork preflight and food-contact documentation checks.' }, { property: 'og:title', content: 'QalabOS — Prepress & Compliance' }, { property: 'og:description', content: 'Review your packaging before production.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: PrepressPage,
});
function PrepressPage() { const { order } = Route.useSearch(); return <Prepress {...(order ? { orderId: order } : {})} />; }
