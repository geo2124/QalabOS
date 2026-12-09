import { describe,it,expect } from 'vitest';
import { dashboardStats } from '../services/mockDashboard';
import { seedOrders } from '../services/mockOrders';
import { requestSchema,demoAccountSchema,saveDemoAccount,submitRequest,readRequests } from '../services/mockWebsite';
describe('website demo rules',()=>{
 it('computes dashboard totals from current orders',()=>{expect(dashboardStats(seedOrders)).toEqual({active:4,pending:1,total:6710,units:21000,savings:1248,cleared:3,dispatched:0});expect(dashboardStats([]).total).toBe(0);});
 it('validates contact and consultancy requests',()=>{expect(requestSchema.safeParse({name:'A',email:'bad',business:'B',service:'',message:'short'}).success).toBe(false);});
 it('stores demo account identity but never a password',()=>{localStorage.clear();saveDemoAccount({name:'Sample User',email:'sample@example.com'});expect(JSON.parse(localStorage.getItem('qalabos.demoAccount')!)).toEqual({name:'Sample User',email:'sample@example.com'});expect(demoAccountSchema.safeParse({name:'X',email:'bad'}).success).toBe(false);});
 it('persists demo requests in the local inbox',async()=>{localStorage.clear();await submitRequest({name:'Sample User',email:'sample@example.com',business:'Sample Café',service:'Packaging',message:'Sample packaging consultation request'},'consultancy');expect(readRequests()).toHaveLength(1);expect(readRequests()[0]?.kind).toBe('consultancy');});
});
