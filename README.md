# Sina Mardi — personal portfolio
Persian-first portfolio in JavaScript using Next.js App Router, React, self-hosted Vazirmatn and the MongoDB Node.js driver. English pages have matching paths under /en. Case studies and journal content are versioned in lib/content.js. Project inquiries are stored in MongoDB.

## Run
Use Node 22.13+ or 24, MongoDB and npm. Run npm ci, copy .env.example to .env.local, set MONGODB_URI, MONGODB_DB and SITE_URL, then npm run dev.

## Production
Set SITE_URL to the final HTTPS origin before building; sitemap, metadata and language alternates use it. Run npm ci, npm run build and npm start on a Node host. Forward the original request host and protocol at the reverse proxy. The static pages build without a database connection. POST /api/inquiries validates the inquiry and returns success only after MongoDB acknowledges insertion. Give the app access to its own database only. Review new submissions in the inquiries collection. No database credentials are included.

Project illustrations are illustrative previews. Replace with production screenshots when available.
