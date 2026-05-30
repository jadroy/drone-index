# Drone Index

A visual index of drones — card carousels in a few formats with a simple side-by-side compare view. Sibling to Humanoid Index and Headset Index.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS 3
- Geist font · lucide-react icons · Vercel Analytics

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Structure

```
app/
  layout.tsx        # fonts, metadata, analytics
  page.tsx          # server entry → HomeClient
  HomeClient.tsx    # carousels + compare wiring
  globals.css       # carousel scroll/snap styles
components/
  DroneCard.tsx     # card in tall / wide / mini variants
  Carousel.tsx      # titled horizontal scroller with arrows
  CompareView.tsx   # two-column spec compare table
data/
  drones.ts         # the Drone[] dataset — edit here to add drones
```

## Adding a drone

Append an entry to `data/drones.ts`. Only `id`, `name`, and `manufacturer` are
required; everything else is optional and renders as `—` when missing.
