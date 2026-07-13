# MaintainIQ — Frontend

React + Tailwind CSS frontend for the MaintainIQ AI-Powered QR Maintenance & Asset History Platform.

## Setup

```bash
npm install
cp .env.example .env   # point VITE_API_URL at your backend
npm run dev              # http://localhost:5173
```

Make sure the backend is running on the URL set in `.env` (`VITE_API_URL`), and that the backend's `PUBLIC_BASE_URL` env var points at this frontend's origin (e.g. `http://localhost:5173`) so generated QR codes link here correctly.

## Design Concept: "Equipment Nameplate"

Every asset in MaintainIQ is a physical thing with a QR tag — so the UI borrows the visual language of real industrial nameplates and control-room panels instead of a generic SaaS dashboard look:

- **Signature element**: the `AssetPlate` card — a riveted metal nameplate with a glowing status LED, monospace asset code (like a serial number), and category/location printed like a spec sheet.
- **Color system**: near-black graphite base (`#14161A`) with a single hazard-amber accent (`#F2B705`) reserved for primary actions and the signature glow. Status is conveyed through LED colors (green = operational, amber = warning, red = critical, blue = informational) rather than decorative charts.
- **Type system**: Space Grotesk (display/headings) for a technical, geometric personality; Inter for body text; JetBrains Mono for all codes, statuses, and data values — reinforcing the "reading a label" feel.
- **Public asset page**: deliberately renders as a standalone digital nameplate — centered, quiet, no navigation chrome — because that's the actual physical object being represented on screen after a QR scan.

## Pages

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Manual asset-code lookup (QR scan substitute for testing) |
| `/asset/:assetCode` | Public | QR landing page — asset info + Report Issue flow with AI triage |
| `/login` | Public | Admin/Technician sign-in |
| `/admin` | Private | Operations dashboard (stats, top failing assets) |
| `/admin/assets` | Private | Asset registry — search/filter/create |
| `/admin/assets/:id` | Private | Asset detail — QR download, history, maintenance log |
| `/admin/issues` | Private | Work queue — filter by status/priority |
| `/admin/issues/:id` | Private | Issue detail — assign, status workflow, AI suggestion, maintenance form |
| `/admin/technicians` | Admin only | Technician roster |

## Notes

- Role-based UI (e.g. Assign panel, Register Asset button) is hidden for non-admins, but this is only a UX convenience — the backend enforces authorization independently, per the project's security requirements.
- The AI triage suggestion is always shown as editable fields before submission, never auto-saved, matching the "human review required" rule from the hackathon brief.
