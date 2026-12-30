# Olutech DigitalHub landing page

A standalone Next.js App Router implementation for the Olutech DigitalHub root marketing site. The three service platforms remain independent applications on their own subdomains.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Service destinations

- e-Services Desk: https://cafe.olutechworld.com
- Research Desk: https://research.olutechworld.com
- Digital Lab: https://lab.olutechworld.com


## Notes

- Brand wordmark and symbol assets are in `public/` and are used directly by the page.
- No service app code, shared components or API calls are imported. Each platform can evolve independently.
- The service descriptor text is marketing copy beneath the official service names, not a renaming of the products.
