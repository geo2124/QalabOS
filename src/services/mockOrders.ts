import type { Label } from './mockCatalog';
import type { Spec } from './mockPricingEngine';
import { calculatePrice } from './mockPricingEngine';
export interface Order { id: string; buyer: Label; product: Label; quantity: number; total: number; stage: number; due: Label; location: Label; factory: Label; spec?: Spec; audit?: 'pass' | 'warning' }
export const seedOrders: Order[] = [
 { id: 'QOS-1048', buyer: ['Kalei Coffee Co.', 'شركة كالاي للقهوة'], product: ['12oz double-wall cups', 'أكواب مزدوجة الجدار 12 أونصة'], quantity: 10000, total: 1560, stage: 3, due: ['Dec 14, 2026', '14 كانون الأول 2026'], location: ['Beirut', 'بيروت'], factory: ['Cedar Pack Industries', 'مصانع سيدر باك'] },
 { id: 'QOS-1047', buyer: ['The Bakery, Hazmieh', 'المخبز، الحازمية'], product: ['Kraft pastry boxes', 'علب حلويات كرافت'], quantity: 5000, total: 2450, stage: 4, due: ['Dec 11, 2026', '11 كانون الأول 2026'], location: ['Hazmieh', 'الحازمية'], factory: ['Levant Print & Pack', 'ليفانت للطباعة والتغليف'] },
 { id: 'QOS-1046', buyer: ['Baron Beirut', 'بارون بيروت'], product: ['Custom burger clamshells', 'علب برغر مخصصة'], quantity: 5000, total: 1250, stage: 2, due: ['Dec 18, 2026', '18 كانون الأول 2026'], location: ['Mar Mikhaël', 'مار مخايل'], factory: ['Cedar Pack Industries', 'مصانع سيدر باك'] },
 { id: 'QOS-1045', buyer: ['Cloud Kitchen MENA', 'كلاود كيتشن مينا'], product: ['Thermal delivery bags', 'حقائب توصيل حرارية'], quantity: 1000, total: 1450, stage: 1, due: ['Dec 20, 2026', '20 كانون الأول 2026'], location: ['Baabda', 'بعبدا'], factory: ['MENA Packaging', 'مينا للتغليف'] },
];
const key = 'qalabos.orders.v1';
export function loadOrders(): Order[] {
 try { const saved = localStorage.getItem(key); if (saved) { const parsed: unknown = JSON.parse(saved); if (Array.isArray(parsed) && parsed.every(o => typeof o.id === 'string' && Array.isArray(o.product) && typeof o.stage === 'number')) return parsed as Order[]; } } catch { /* fall back to the demo catalog */ }
 return seedOrders;
}
export function persistOrders(orders: Order[]) { try { localStorage.setItem(key, JSON.stringify(orders)); } catch { /* demo stays available if browser storage is disabled */ } }
export async function createOrder(spec: Spec, product: Label, id: string): Promise<Order> {
 await new Promise(resolve => setTimeout(resolve, 450));
 return { id, buyer: ['Your F&B business', 'مؤسستك الغذائية'], product, quantity: spec.quantity, total: calculatePrice(spec).total, stage: 0, due: ['Dec 23, 2026', '23 كانون الأول 2026'], location: ['Beirut', 'بيروت'], factory: ['Cedar Pack Industries', 'مصانع سيدر باك'], spec };
}
export function advanceOrder(order: Order): Order { return { ...order, stage: Math.min(5, order.stage + 1) }; }
export async function auditArtwork(foodSafe: boolean) { await new Promise(resolve => setTimeout(resolve, 1100)); return foodSafe ? 'pass' as const : 'warning' as const; }
