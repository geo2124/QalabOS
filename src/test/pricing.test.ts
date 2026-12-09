import { describe, it, expect } from 'vitest';
import { calculatePrice, defaultSpec } from '../services/mockPricingEngine';
import { advanceOrder, seedOrders, auditArtwork } from '../services/mockOrders';
describe('deterministic demo pricing', () => {
 it('computes USD totals from unit price and quantity', () => { const price = calculatePrice(defaultSpec, 5000); expect(price.unit).toBe(0.183); expect(price.total).toBe(915); });
 it('uses lower unit pricing at 1000, 5000 and 10000 volume tiers', () => { expect(calculatePrice(defaultSpec, 1000).unit).toBe(0.218); expect(calculatePrice(defaultSpec, 5000).unit).toBe(0.183); expect(calculatePrice(defaultSpec, 10000).unit).toBe(0.157); });
 it('requires a 1000-unit minimum order', () => { expect(calculatePrice(defaultSpec, 999).valid).toBe(false); expect(calculatePrice(defaultSpec, 1000).valid).toBe(true); });
 it('updates price when specs change', () => { expect(calculatePrice({ ...defaultSpec, gsm: 350 }).unit).toBeGreaterThan(calculatePrice(defaultSpec).unit); expect(calculatePrice({ ...defaultSpec, colors: 4 }).unit).toBeGreaterThan(calculatePrice(defaultSpec).unit); });
 it('warns when food-contact documents are not verified', async () => { expect(await auditArtwork(false)).toBe('warning'); expect(await auditArtwork(true)).toBe('pass'); });
 it('caps the production pipeline at dispatched', () => { expect(advanceOrder({ ...seedOrders[0]!, stage: 5 }).stage).toBe(5); expect(advanceOrder({ ...seedOrders[0]!, stage: 3 }).stage).toBe(4); });
});
