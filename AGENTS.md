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

## Boutique architecture
- Keep the typed catalog and pure filter/pricing functions in `src/data`; shared UI and cart state live in `src/components/boutique` so all pages use identical product and total rules.
- Use Shopify Storefront API 2026-10 as the source for live titles, descriptions, prices, images and variants; keep supplied catalog data only for fragrance metadata and stable local route IDs.
- Keep a hydration-safe persisted Zustand cart synchronized with Shopify; checkout opens only its API-returned URL in a new tab, and desired payment attributes never substitute for Shopify payment activation.
- Shopify owns order storage, customer delivery details, manual payments and owner notifications; never claim these admin settings or email delivery are enabled without verifying them. Contact and newsletter remain disclosed previews until separately connected.
- Store all app media as CDN pointer JSON files and prefer a verified product pointer when present to keep photographic corrections centralized.
- Each content route owns its Serbian page metadata, while the root provides shared navigation, footer and cart context.
