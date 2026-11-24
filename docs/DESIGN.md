# DESIGN.md — landing

The design system for `apps/web`. Palette derived by hand from the org mark
(`apps/web/public/logo.png`) — blue → purple gradient on near-black.

## 1. Brand tokens
Defined in `apps/web/app/brand.css` — the only place raw colors/fonts live.
Components consume the role vars (`--bg`, `--text`, `--primary`, …), never
raw hex values.

## 2. Canonical token home
- `apps/web/app/brand.css` — palette, roles, type scale, spacing.
- `apps/web/public/logo.png`, `favicon.png`, `apple-touch-icon.png` — marks.
- This file — layout/component rules below.

## 3. Type scale
| Token | Size | Use |
| --- | --- | --- |
| `--fs-display` | `clamp(2.25rem, 4vw+1rem, 3.75rem)` | hero headline |
| `--fs-h2` | `clamp(1.5rem, 1.5vw+1rem, 2rem)` | card titles |
| `--fs-body` | `1rem` | body copy |
| `--fs-sm` | `0.875rem` | nav, captions, links |

## 4. Spacing & layout
- 4px base grid: `--space-1` … `--space-16` (4/8/12/16/24/32/48/64).
- Max content width `--container: 72rem`; gutter `--gutter: 1rem`.

## 5. Color roles
`--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--border`,
`--primary` (blue), `--primary-2` (purple, gradient accent), `--primary-fg`.
Single dark theme for v1 — no light mode toggle.

## 6. Components
- `.projects`: product grid. One column under 900px, then three-up on six
  tracks. When the last row would hold two cards (5, 8, 11 ... products) those
  two split the row, so no dead cell. A lone trailing card keeps a plain cell.
- `.card` — product card: screenshot (16:10, `object-fit: cover`, top-
  aligned) + body (title, one-liner, two links). Hover: lift 2px, border
  lightens. 150ms ease-out.
- `.hero`: org mark + statement lockup. Mark (96px) on the left, headline and
  lead left-aligned beside it. The brand gradient sits on the key phrase only
  (`.hero-accent`) so it survives any line break. Under 900px the mark is
  hidden (the nav already carries it) and headline stacks over lead. Kept
  short so the first product row clears a 900px-tall viewport.
- `.nav` / `.footer`: minimal, text links only. Nav is 64px tall, 80px from
  900px up.

## Rules
- Only `brand.css` defines raw colors/fonts. Components use roles/scales.
- New UI = new token in `brand.css` + a line here, not a one-off inline value.
