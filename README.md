# Stablecoin Briefings

A small web presentation hub for analytical stablecoin explainers.

## Routes

- `/` - presentation hub
- `/presentations/gelt-georgia-tether` - GEL₮ briefing

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
```

The app is static-deploy compatible with Vercel. `vercel.json` rewrites unknown routes to `index.html` so presentation URLs work on direct load.
