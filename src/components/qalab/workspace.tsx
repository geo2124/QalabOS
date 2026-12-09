import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { LayoutDashboard, Boxes, ScanLine, Factory, UsersRound, ChevronDown, Plus, ArrowUpRight, Bell, Search, Moon, Sun, Menu, X, HelpCircle, ChevronsUpDown, Sparkles, Send, ArrowRight, ShieldCheck, Settings2 } from 'lucide-react';
import myaPortrait from '@/assets/mya.asset.json';
import tariqPortrait from '@/assets/tariq.asset.json';
import laylaPortrait from '@/assets/layla.asset.json';
import karimPortrait from '@/assets/karim.asset.json';
const portraits: Record<string, { url: string }> = { mya: myaPortrait, tariq: tariqPortrait, layla: laylaPortrait, karim: karimPortrait };
import { PublicShell } from './website';
import { Brand } from './brand';
import logomark from '@/assets/logomark.asset.json';
import logoDark from '@/assets/logo-dark.asset.json';
import logoLight from '@/assets/logo-light.asset.json';
import { agents, respond } from '@/services/mockAgents';
import { loadOrders, persistOrders, seedOrders, type Order } from '@/services/mockOrders';
import { localized, type Lang, type Label } from '@/services/mockCatalog';
interface WorkspaceValue { lang: Lang; t: (en: string, ar: string) => string; l: (label: Label) => string; orders: Order[]; saveOrders: (orders: Order[]) => void; admin: boolean; openAgent: (id: string) => void }
const WorkspaceContext = createContext<WorkspaceValue | null>(null);
export function useWorkspace() { const value = useContext(WorkspaceContext); if (!value) throw new Error('Workspace is required'); return value; }
export function Avatar({ id, small = false }: { id: string; small?: boolean }) { const agent = agents.find(a => a.id === id); return <span className={`agent-avatar ${id} ${small ? 'small' : ''}`}>{portraits[id] ? <img src={portraits[id]!.url} alt={agent?.name[0] ?? id} /> : agent?.initials}<i /></span>; }
const navigation = [
 { to: '/dashboard' as const, name: ['Overview', 'نظرة عامة'] as Label, icon: LayoutDashboard },
 { to: '/builder' as const, name: ['Spec & Pricing', 'المواصفات والتسعير'] as Label, icon: Boxes },
 { to: '/prepress' as const, name: ['Prepress Studio', 'استوديو الطباعة'] as Label, icon: ScanLine },
 { to: '/orders' as const, name: ['Production Tracker', 'متتبع الإنتاج'] as Label, icon: Factory },
 { to: '/team' as const, name: ['AI Command Hub', 'مركز قيادة الذكاء الاصطناعي'] as Label, icon: UsersRound },
];
export function Workspace({ children }: { children: ReactNode }) {
 const [lang, setLang] = useState<Lang>('en'); const [dark, setDark] = useState(false); const [admin, setAdmin] = useState(false);
 const [orders, setOrders] = useState(seedOrders); const [ready, setReady] = useState(false); const [menu, setMenu] = useState(false); const [agentId, setAgentId] = useState<string | null>(null); const [notice, setNotice] = useState(false);
 const pathname = useRouterState({ select: s => s.location.pathname });
 const t = (en: string, ar: string) => lang === 'en' ? en : ar; const l = (label: Label) => localized(label, lang);
 useEffect(() => { setOrders(loadOrders()); try { setLang(localStorage.getItem('qalabos.lang') === 'ar' ? 'ar' : 'en'); setDark(localStorage.getItem('qalabos.theme') === 'dark'); setAdmin(localStorage.getItem('qalabos.role') === 'admin'); } catch {} setReady(true); }, []);
 useEffect(() => { document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.documentElement.lang = lang; document.documentElement.classList.toggle('dark', dark); if (ready) { try { localStorage.setItem('qalabos.lang', lang); localStorage.setItem('qalabos.theme', dark ? 'dark' : 'light'); localStorage.setItem('qalabos.role', admin ? 'admin' : 'buyer'); } catch {} } }, [lang, dark, admin, ready]);
 useEffect(() => { setMenu(false); }, [pathname]);
 const saveOrders = (next: Order[]) => { setOrders(next); persistOrders(next); };
 const active = navigation.find(n => n.to === pathname) ?? navigation[0]!;
 return <WorkspaceContext.Provider value={{ lang, t, l, orders, saveOrders, admin, openAgent: setAgentId }}>
 <div className={['/','/services','/contact','/consultancy'].includes(pathname) ? 'public-workspace' : 'workspace'}>
 {['/','/services','/contact','/consultancy'].includes(pathname) ? <PublicShell dark={dark} setDark={setDark} switchLanguage={() => setLang(lang === 'en' ? 'ar' : 'en')}>{ready ? children : <div className="loading-state">{t('Preparing your experience…','جارٍ إعداد تجربتك…')}</div>}</PublicShell> : <>
 {menu && <button className="mobile-scrim" aria-label={t('Close navigation', 'إغلاق القائمة')} onClick={() => setMenu(false)} />}
 <aside className={`sidebar ${menu ? 'is-open' : ''}`}>
 <Link to="/" className="workspace-brand" aria-label="QalabOS"><Brand dark={dark}/></Link>
 <button className="organization" onClick={() => setAdmin(!admin)}><span className="org-icon"><Boxes size={18} /></span><span><strong>{t('Kalei Coffee Co.', 'شركة كالاي للقهوة')}</strong><small>{admin ? t('Operations workspace', 'مساحة العمليات') : t('Buyer workspace', 'مساحة المشتري')}</small></span><ChevronsUpDown size={15} /></button>
 <div className="nav-caption">{t('WORKSPACE', 'مساحة العمل')}</div>
 <nav>{navigation.map(n => <Link key={n.to} to={n.to} className={pathname === n.to ? 'nav-item active' : 'nav-item'}><n.icon size={19}/><span>{l(n.name)}</span>{n.to === '/team' && <span className="nav-number">4</span>}</Link>)}</nav>
 <div className="sidebar-team"><div className="nav-caption">{t('YOUR AI TEAM', 'فريقك الذكي')}<span className="live-dot" /></div>{agents.map(a => <button key={a.id} onClick={() => setAgentId(a.id)}><Avatar id={a.id} small /><span><strong>{l(a.name)}</strong><small>{l(a.short)}</small></span><span className="tiny-dot" /></button>)}</div>
 <div className="sidebar-bottom"><div className="support-card"><span className="support-icon"><Sparkles size={17}/></span><strong>{t('Built for your next big thing.', 'مصمم لخطوتك الكبيرة التالية.')}</strong><p>{t('From first spec to final delivery. Your team is ready.', 'من أول مواصفة إلى آخر توصيل. فريقك جاهز.')}</p><button onClick={() => setAgentId('mya')}>{t('Ask your AI team', 'اسأل فريقك الذكي')}<ArrowUpRight size={14}/></button></div><button className="help-button" onClick={() => setAgentId('karim')}><HelpCircle size={17}/>{t('Help & resources', 'المساعدة والموارد')}<ArrowUpRight size={14}/></button><div className="profile"><span className="profile-avatar">KA</span><span><strong>{t('Khaled Ayoubi', 'خالد أيوبي')}</strong><small>{t('Workspace owner', 'مالك مساحة العمل')}</small></span><Settings2 size={16}/></div></div>
 </aside>
 <div className="main-column"><header className="topbar"><div className="breadcrumb"><button className="icon-button mobile-toggle" aria-label={t('Open navigation', 'فتح القائمة')} onClick={() => setMenu(!menu)}><Menu size={20}/></button><Link to="/" className="mobile-brand" aria-label="QalabOS"><Brand dark={dark}/></Link><span>{admin ? t('Operations control tower', 'برج مراقبة العمليات') : t('Buyer workspace', 'مساحة المشتري')}</span><span className="slash">/</span><strong>{l(active.name)}</strong></div><div className="top-actions"><span className="demo-pill">{t('DEMO', 'تجريبي')}</span><button className="role-switch" onClick={() => setAdmin(!admin)}>{admin ? t('Admin / Operations', 'الإدارة / العمليات') : t('F&B Buyer', 'مشتري الأغذية')}<ChevronDown size={13}/></button><span className="top-divider"/><button className="language-button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label={t('Switch to Arabic', 'Switch to English')}>{lang === 'en' ? 'EN' : 'AR'}<span>{lang === 'en' ? 'ع' : 'EN'}</span></button><button className="icon-button" onClick={() => setDark(!dark)} aria-label={t('Toggle theme', 'تبديل المظهر')}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><div className="notification-wrap"><button className="icon-button notification" aria-label={t('Notifications', 'الإشعارات')} onClick={() => setNotice(!notice)}><Bell size={18}/><i/></button>{notice && <div className="notification-panel"><strong>{t('You’re up to date', 'أنت على اطلاع')}</strong><p>{t('Karim is monitoring your production runs. All times and alerts are simulated.', 'كريم يتابع عمليات الإنتاج. جميع المواعيد والتنبيهات محاكاة.')}</p></div>}</div></div></header>
 <main className="page-content">{ready ? children : <div className="loading-state">{t('Preparing your workspace…', 'جارٍ إعداد مساحة العمل…')}</div>}</main><footer className="workspace-footer"><span><span className="live-dot"/>{t('All systems operational', 'جميع الأنظمة تعمل')}</span><span>{t('Engineered in Lebanon. Built for MENA.', 'صُنع في لبنان. لكل المنطقة.')}<span className="footer-version">QalabOS v1.0</span></span></footer>
 </div></>}
 <button className="floating-ai" onClick={() => setAgentId('mya')} aria-label={t('Open AI assistant', 'فتح المساعد الذكي')}><span className="ai-mark"><img src={logomark.url} alt="QalabOS AI" width={1366} height={768}/></span></button>
 {agentId && <AgentDrawer key={`${agentId}-${lang}`} id={agentId} onClose={() => setAgentId(null)} />}
 </div></WorkspaceContext.Provider>;
}
function AgentDrawer({ id, onClose }: { id: string; onClose: () => void }) {
 const { t, l, lang, orders } = useWorkspace(); const agent = agents.find(a => a.id === id) ?? agents[0]!;
 const [question, setQuestion] = useState(''); const [busy, setBusy] = useState(false); const storageKey = `qalabos.chat.${id}.${lang}`;
 const [messages, setMessages] = useState<{ from: string; text: string }[]>([]);
 useEffect(() => { try { const saved = localStorage.getItem(storageKey); if (saved) setMessages(JSON.parse(saved)); } catch {} }, [storageKey]);
 const send = async (text: string) => { if (!text.trim() || busy) return; setQuestion(''); setBusy(true); const next = [...messages, { from: 'user', text }]; setMessages(next); const answer = await respond(id, text, lang, orders.filter(o => o.stage < 5).length); const complete = [...next, { from: id, text: answer }]; setMessages(complete); try { localStorage.setItem(storageKey, JSON.stringify(complete)); } catch {} setBusy(false); };
 return <div className="drawer-overlay" onClick={onClose}><section className="drawer agent-drawer" role="dialog" aria-modal="true" aria-label={l(agent.name)} onClick={e => e.stopPropagation()}><div className="drawer-header"><div><Avatar id={id}/><span><strong>{l(agent.name)}</strong><small>{l(agent.role)}</small></span></div><button className="icon-button" aria-label={t('Close assistant', 'إغلاق المساعد')} onClick={onClose}><X size={20}/></button></div><div className="assistant-content"><span className="status-chip"><span className="live-dot"/>{t('Online · Demo specialist', 'متصل · اختصاصي تجريبي')}</span><h2>{t('Let’s engineer a better outcome.', 'لنصمم نتيجة أفضل معاً.')}</h2><p>{l(agent.task)}</p><div className="sample-prompts">{agent.prompts.map(p => <button key={p[0]} onClick={() => send(l(p))}>{l(p)}<ArrowRight size={15}/></button>)}</div><div className="chat-messages" aria-live="polite">{messages.map((m,i) => <div key={i} className={`chat-message ${m.from === 'user' ? 'from-user' : ''}`}><small>{m.from === 'user' ? t('You', 'أنت') : l(agent.name)}</small>{m.text}</div>)}{busy && <div className="chat-message">{t('Thinking through your request…', 'جارٍ تحليل طلبك…')}</div>}</div></div><form className="chat-form" onSubmit={e => { e.preventDefault(); send(question); }}><input aria-label={t('Message your specialist', 'راسل اختصاصيك')} placeholder={t('Ask your specialist…', 'اسأل اختصاصيك…')} value={question} onChange={e => setQuestion(e.target.value)}/><button className="primary-button" disabled={busy || !question.trim()} aria-label={t('Send message', 'إرسال الرسالة')}><Send size={18}/></button></form><div className="demo-disclaimer"><ShieldCheck size={12}/>{t('Simulated assistance. No live AI or certifications.', 'مساعدة محاكاة. لا ذكاء اصطناعي مباشر أو شهادات.')}</div></section></div>;
}
export function PageHeading({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) { return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{children}</div>; }
export function SectionTitle({ title, description, children }: { title: string; description?: string; children?: ReactNode }) { return <div className="section-title"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{children}</div>; }
export function PrimaryLink({ to, children }: { to: '/' | '/dashboard' | '/builder' | '/prepress' | '/orders' | '/team'; children: ReactNode }) { return <Link to={to} className="primary-button"><Plus size={16}/>{children}</Link>; }
