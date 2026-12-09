import logoDark from '@/assets/logo-dark.asset.json';
import logoLight from '@/assets/logo-light.asset.json';
export function Brand({ dark = false }: { dark?: boolean }) { return <span className="brand-art"><img src={(dark ? logoDark : logoLight).url} alt="QalabOS — ENGINEER YOUR BRAND" width={1366} height={768}/></span>; }
