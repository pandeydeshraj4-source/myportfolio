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

- All visible copy lives in `src/lib/content.ts`; components import from it and never hard-code text. Why: the owner edits one file.
- Shared easings, springs and timings live in `src/lib/motion.ts`. Why: the animation spec is fixed and must stay consistent.
- `src/lib/projectSources.ts` holds the Python source and the recorded real output of each GitHub project (typed input wrapped in ⟦ ⟧). Regenerate it from the repo by running the scripts; never hand-write output. Why: demos must show what the code really prints.
- Animations use `motion/react` (Framer Motion) under one `MotionConfig reducedMotion="user"`; colours are oklch tokens in `src/styles.css`, never hard-coded classes.
- Dialogs go through `src/components/Modal.tsx` (Radix Dialog: focus trap, Esc, backdrop, focus restore).
- Contact messages are validated by `src/lib/contact.schema.ts`, stored in `contact_submissions` by `src/lib/contact.functions.ts`, then sent with `notifyOwner`.
- Projects use a spacious featured-card grid and a separate experiment grid, both sourced from `work/items.ts` and opening the shared project dialog. Why: each project remains distinct without duplicating its details.
- Navigation entries follow the document's section order. Why: scroll-based active navigation must match the section being read.
