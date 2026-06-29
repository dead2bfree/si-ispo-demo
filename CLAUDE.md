# CLAUDE.md — SI-ISPO Frontend

## Project Overview
Frontend for SI-ISPO (Sistem Informasi Indonesian Sustainable Palm Oil), built for BPDP
(Badan Pengelola Dana Perkebunan). Six role-gated portals: Publik, Pelaku Usaha, Lembaga
Sertifikasi, Auditor, Komite ISPO, Administrator.

This repo is the **client only**. All business logic, validation, and persistence live in
the backend (`si-ispo-backend`, separate repo). This app consumes that API — it does not
talk to the database directly.

## Tech Stack
- Next.js 14+ (App Router), TypeScript
- Tailwind CSS (custom theme — see Design Tokens below)
- Data fetching: React Query (TanStack Query) for client-side mutations/caching; Server
  Components for initial page data where possible
- Forms/validation: React Hook Form + Zod (mirror backend DTO validation rules, don't
  duplicate business rules — just shape/required-field checks for fast feedback)
- Auth: JWT issued by backend, stored in httpOnly cookie; `middleware.ts` reads the role
  claim and gates route groups

## Commands
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint + Prettier
- `npm run typecheck` — `tsc --noEmit`
- `npm run test` — Jest + React Testing Library (component tests)
- `npm run test:e2e` — Playwright (per-portal flow tests)

## Folder Structure
```
app/
  (publik)/                  # no auth required
  (pelaku-usaha)/            # role: pelaku_usaha
  (lembaga-sertifikasi)/     # role: lembaga_sertifikasi
  (auditor)/                 # role: auditor
  (komite)/                  # role: komite
  (admin)/                   # role: admin
  api/                       # route handlers ONLY for things that must run server-side
                              # (e.g. setting the auth cookie) — not a backend substitute
components/
  ui/                        # shared design-system primitives (Button, Badge, Card, etc.)
  portal/                    # portal-specific composed components
lib/
  api-client.ts              # typed fetch wrapper, talks to NEXT_PUBLIC_API_URL
  auth.ts                    # role/permission helpers, mirrors backend RBAC matrix
  rbac-matrix.ts             # SAME role→portal mapping as backend — keep in sync manually
                              # until/unless this gets generated from a shared schema
middleware.ts                # route-group gating based on JWT role claim
```

## Role-Based Access (RBAC)
Six portals, five roles (Publik needs no role). This must stay in sync with the backend's
RBAC guards — there is no single source of truth shared automatically yet, so when this
matrix changes, update both repos in the same PR/commit message reference.

| Role | Allowed route groups |
|---|---|
| `pelaku_usaha` | `(publik)`, `(pelaku-usaha)` |
| `lembaga_sertifikasi` | `(publik)`, `(lembaga-sertifikasi)` |
| `auditor` | `(publik)`, `(auditor)` |
| `komite` | `(publik)`, `(komite)` |
| `admin` | all route groups |

`middleware.ts` should redirect to login (not silently 404) when a role hits a route group
it doesn't own, and the UI should never show a locked nav item that, when clicked, does
nothing — always give feedback (toast/redirect), matching the UX already validated in the
prototype.

## Design Tokens
Colors are derived from BPDP's actual logo (green/orange/red/brown quadrants — see
`tailwind.config.ts`). Don't introduce new brand colors without checking with design first.
```
primary   #2C5E3A   (sustainability / main actions)
accent    #E2901F   (business / highlights, active states)
danger    #B5392B   (energy color, repurposed as the universal reject/danger semantic)
earth     #9C6E3C   (land/farmers — neutral/secondary use)
```
Typography: Fraunces (headings), Inter (body), JetBrains Mono (IDs, certificate numbers,
document numbers).

## UX Source of Truth
The validated prototypes (`/design-reference/si-ispo-prototype-v7.html` and the React
artifact version) are the canonical reference for layout, copy, and interaction flow for
each portal — especially the connected Hulu certification journey (Pelaku Usaha → Lembaga
Sertifikasi → Auditor → Komite ISPO) and the land/WebGIS multi-parcel flow. When building a
real page, port the *behavior* faithfully; don't redesign it from scratch, and don't drop
features that exist in the prototype (e.g. the document checklist, multi-parcel land list)
without flagging it.

## Things to Avoid
- Don't implement business rules (stage transitions, cross-check logic, RBAC) in the
  frontend "just to get something working" — call the backend API. The frontend reflects
  state; it doesn't own it.
- Don't hardcode role→portal access in more than one place — use `lib/rbac-matrix.ts`.
- Don't silently fail on a 403 from the backend — surface it the same way the prototype
  does ("Akses ditolak — peran ... tidak memiliki izin").
