import { z } from 'zod';
export const requestSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.email().max(255), business: z.string().trim().min(2).max(120), service: z.string().min(1).max(100), message: z.string().trim().min(10).max(2000) });
export type DemoRequest = z.infer<typeof requestSchema> & { id: string; kind: string; date: string };
export function readRequests(): DemoRequest[] { try { return JSON.parse(localStorage.getItem('qalabos.requests') ?? '[]'); } catch { return []; } }
export async function submitRequest(data: z.infer<typeof requestSchema>, kind: string) { const valid = requestSchema.parse(data); await new Promise(r => setTimeout(r,400)); const request = { ...valid, kind, id: `REQ-${Date.now()}`, date: new Date().toISOString() }; localStorage.setItem('qalabos.requests', JSON.stringify([request,...readRequests()])); return request; }
export const demoAccountSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.email().max(255) });
export function saveDemoAccount(data: z.infer<typeof demoAccountSchema>) { const account = demoAccountSchema.parse(data); localStorage.setItem('qalabos.demoAccount',JSON.stringify(account)); return account; }
