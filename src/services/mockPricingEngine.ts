import { catalog } from './mockCatalog';
export interface Spec { sku: string; gsm: number; colors: number; finish: string; quantity: number; width: number; height: number; depth: number }
export const defaultSpec: Spec = { sku: 'cup', gsm: 300, colors: 2, finish: 'pe', quantity: 5000, width: 90, height: 110, depth: 60 };
export function calculatePrice(spec: Spec, quantity = spec.quantity) {
  const sku = catalog.find(s => s.id === spec.sku) ?? catalog[0]!;
  const size = Math.max(0.65, (spec.width * spec.height) / (90 * 110));
  const volume = quantity >= 10000 ? 0.72 : quantity >= 5000 ? 0.84 : 1;
  const finish = spec.finish === 'gloss' ? 0.025 : spec.finish === 'matte' ? 0.018 : 0.012;
  const unit = Math.round((sku.base * (spec.gsm / 300) * size + spec.colors * 0.008 + finish) * volume * 1000) / 1000;
  return { unit, total: Math.round(unit * quantity * 100) / 100, days: quantity >= 10000 ? 14 : quantity >= 5000 ? 10 : 7, moq: 1000, valid: quantity >= 1000 };
}
