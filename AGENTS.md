<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## QalabOS architecture
- Keep all deterministic catalog data, pricing, order persistence and simulated async actions in src/services; this separates a future Firebase adapter from presentation.
- Keep the bilingual shell and shared state in src/components/qalab/workspace.tsx around the root Outlet; distinct workspace views have their own file routes.
- All assistance and audits are explicitly simulated; no AI model, supplier, authentication or backend service is called.
- Read browser persistence after hydration; localStorage is allowed only for this intentionally frontend-only demo.
- Localize visible strings in both languages and use logical layout properties; Arabic must switch the entire document to RTL.
- Public pages are /, /services, /contact and /consultancy; the shared root provider renders their PublicShell and the workspace shell elsewhere, keeping bilingual state and AI access consistent.
- The workspace overview lives at /dashboard; / is the marketing landing page, so all workspace overview navigation targets /dashboard.
- Demo account dialogs never store or verify passwords, and demo request forms disclose browser-only persistence with no real delivery.
- Dashboard aggregate metrics derive from persisted orders in mockDashboard; any illustrative benchmarks remain explicitly labeled as modeled.
- Use Brand for all wordmark placements and keep a mobile header wordmark visible; the floating assistant uses the exact uploaded logomark.
