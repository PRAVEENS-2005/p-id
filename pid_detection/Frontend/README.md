
# P&ID → Digital Intelligence (Frontend)

Purple & white, professional React (Vite + TS + Tailwind). Backend is intentionally empty — wire `src/lib/api.ts` to your services.

## Quickstart
```bash
npm install
npm run dev
# open http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

## Where to connect your backend
- `src/lib/api.ts` has stubs: `uploadPnid`, `getExtraction`, `validateAgainstStandard`.
- Pages call these stubs; replace with real fetch/axios calls to your API.

## Tech
- React 18 + Vite
- TypeScript
- TailwindCSS (custom brand purple)
- React Router
- react-dropzone (uploads)
- react-zoom-pan-pinch (P&ID review)
- react-flow-renderer (graph)
- lucide-react (icons)
