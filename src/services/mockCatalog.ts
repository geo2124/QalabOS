export type Lang = 'en' | 'ar';
export type Label = [string, string];
export const catalog: { id: string; name: Label; base: number; dimensions: string; material: Label }[] = [
  { id: 'cup', name: ['Double-wall coffee cup', 'كوب قهوة مزدوج الجدار'], base: 0.19, dimensions: '90 × 60 × 110', material: ['Food-grade paperboard', 'كرتون آمن لملامسة الغذاء'] },
  { id: 'burger', name: ['Kraft burger clamshell', 'علبة برغر كرافت'], base: 0.24, dimensions: '140 × 140 × 75', material: ['Kraft paperboard', 'كرتون كرافت'] },
  { id: 'pizza', name: ['Custom pizza box', 'علبة بيتزا مخصصة'], base: 0.48, dimensions: '320 × 320 × 40', material: ['E-flute corrugated board', 'كرتون مموج نوع E'] },
  { id: 'pastry', name: ['Pastry rigid box', 'علبة حلويات صلبة'], base: 0.85, dimensions: '200 × 200 × 80', material: ['Rigid food-grade board', 'كرتون صلب آمن للغذاء'] },
  { id: 'bag', name: ['Thermal delivery bag', 'حقيبة توصيل حرارية'], base: 1.25, dimensions: '350 × 250 × 400', material: ['Insulated kraft laminate', 'كرافت مع طبقة عازلة'] },
];
export const stages: Label[] = [['Spec locked', 'المواصفات مثبتة'], ['Pricing approved', 'السعر معتمد'], ['Prepress cleared', 'تدقيق الطباعة مكتمل'], ['On press', 'قيد الطباعة'], ['Quality control', 'مراقبة الجودة'], ['Dispatched', 'تم الشحن']];
export function localized(label: Label, lang: Lang) { return label[lang === 'en' ? 0 : 1]; }
export function money(value: number, digits = 2) { return '$' + value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }); }
