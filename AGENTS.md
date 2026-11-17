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

- Keep logo paint decisions (monogram variant layer colors, wordmark/va paint) in `src/lib/identity.ts` and share `StackLayers` between all lockups and the homepage illustration so geometry and variant colors cannot diverge.
- Scope homepage appearance roles separately from immutable palette roles; resolve logo wordmark and website text through separate typeface variables from `fontInfo` so neither selector affects the other and unlicensed fonts render only their declared fallback.
- Keep every palette in `palettes.ts`; the studio offers only `activePalettes` so hidden schemes stay recoverable.
- Keep marketing routes under the shared `_site` layout and the internal studio at unlinked, noindex `/brand-studio` so customer navigation stays separate.
- Render official marketing logos as uncropped images through `logo-assets.ts`; keep pending asset paths rather than inventing substitute artwork.
- Put the shared sharing image in marketing leaf metadata, never root metadata, so the internal studio does not inherit it.
