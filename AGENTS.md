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

## Project rules
- Imported About content stays in its own route with scoped styles and separate content data; shared navigation uses TanStack links so returning to home sections works from either page.
- Page sections live in `src/components/<section>/` with their content in a separate `*-data.ts` file, so copy can change without touching layout.
- The Services carousel autoplay advances from the gold progress bar's `animationend`, so pausing the animation (hover/focus/hidden tab) pauses autoplay with no separate timer.
- The news carousel uses Embla with one-card scroll snaps and separate three-card group indicators; this preserves seamless looping and touch navigation across screen sizes.
- The imported contact section opens a client-side mailto draft rather than claiming server delivery, because the supplied static form has no submission service.
- The footer sits outside the page main and reuses contact data; missing social profile URLs stay disabled rather than directing visitors to unrelated profiles.

- Service details live at /servicios?s=<slug> (route src/routes/servicios.tsx, data in services-data.ts); home cards link there, navbar service links also point to /servicios?s=<slug>. Why: one shareable detail page per service.
- Keep navbar controls in a fixed-height content layer translated during contraction; this prevents animated height from repeatedly laying out and rasterizing text and icons.
- Hero styling lives in the `.edu-hero` scope in src/styles.css; every hero (home and Sobre Nosotros) carries that class, so layout changes apply to all of them and copy stays in each section's `*-data.ts`.

- Catalogue and featured book destinations stay in books-data; a missing cover keeps the real catalogue link, and a featured book without a supplied URL remains unlinked, so imports never invent destinations.
- Book marquee copies remain pointer-interactive but outside the tab order; never make them inert, because looping brings those copies into view.
- The contact form preselects a service from `/?servicio=<slug>#contacto`, and its options come from services-data; why: "Solicitar servicio" links carry the service without duplicating the list.
- Site-wide floating actions (e.g. the WhatsApp button) render once in the root route component next to `<Outlet />`, not per page; why: every route, including future ones, gets them without duplicating markup.
