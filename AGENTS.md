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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The landing page is one route (`src/routes/index.tsx`) composed from section components in `src/components/site/`; shared contact facts live in `site-info.ts`. Why: one place to change address, hours and links.
- Every WhatsApp link is built with `whatsappLink()` from `src/lib/whatsapp.ts`, and the quote form text with `buildQuoteMessage()` (covered by `src/test/whatsapp.test.ts`). Why: the number and message format must never drift between buttons.
- The quote form has no backend: it only opens WhatsApp with a ready message. Why: the owner chose WhatsApp as the single destination for leads.
- Colors, gradients and fonts are tokens in `src/styles.css`; components use the token classes, never hex values. Why: the brand palette (navy, mist, WhatsApp green) stays consistent.
- Photos and videos are CDN pointers in `src/assets/*.asset.json`; work videos live in the revolving door (`revolving-door.tsx`) with `preload="none"`, and only the front pane plays, while on screen. Why: keeps the page light on mobile data.
- The revolving door advances when the front video ends; it keeps a visible pause button and starts stopped under reduced motion. Why: auto-advancing content must be stoppable.
- Every route declares staticData.sitemap; the router-derived helper in src/lib/sitemap.ts feeds /sitemap.xml using the public domain, without guessed lastmod dates. Why: public pages stay discoverable without exposing non-page routes.
