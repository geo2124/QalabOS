import { createFileRoute } from '@tanstack/react-router';
import { Orders } from '@/components/qalab/orders';
export const Route = createFileRoute('/orders')({
 validateSearch: (search: Record<string, unknown>): { q?: string; status?: string } => ({ ...(typeof search['q'] === 'string' ? { q: search['q'] } : {}), ...(typeof search['status'] === 'string' ? { status: search['status'] } : {}) }),
 head: () => ({ meta: [{ title: 'QalabOS — Production Tracker' }, { name: 'description', content: 'Follow packaging orders from locked specifications to dispatch.' }, { property: 'og:title', content: 'QalabOS — Production Tracker' }, { property: 'og:description', content: 'Every order. Every milestone. In one workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: OrdersPage,
});
function OrdersPage() { const search = Route.useSearch(); const navigate = Route.useNavigate(); return <Orders q={search.q ?? ''} status={search.status ?? ''} onFilter={(q,status) => { navigate({ to: '.', search: { ...(q ? { q } : {}), ...(status ? { status } : {}) }, replace: true }); }} />; }
