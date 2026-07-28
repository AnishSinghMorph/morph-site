## Agent skills

### Issue tracker

Issues live in this repo's GitHub Issues (`AnishSinghMorph/morph-site`), managed via the `gh` CLI. External PRs are not a triage surface. See `docs/agents/issue-tracker.md`.

### Triage labels

Default label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) — no repo-specific overrides. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout — one `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### TypeScript version pin

`package.json` pins `"typescript": "5.8.2"` deliberately — do not `npm update` it. At time of writing, npm's `typescript@latest` resolves to `7.0.x`, which Next.js 15.5.20 does not recognize as installed; running `next dev`/`next build` against it silently auto-installs `5.8.2` over it and rewrites `package.json`. `5.8.2` is what Next's own tooling actually expects, so it's pinned explicitly instead of relying on that auto-fix. Re-evaluate this pin only after upgrading Next.js to a version with confirmed TypeScript 7 support.
