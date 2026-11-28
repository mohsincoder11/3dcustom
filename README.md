# Made in Layers

A single-page React storefront concept for a custom 3D printing studio. Built with Vite, plain global CSS, and a Vercel serverless inquiry endpoint.

## Run locally

```sh
npm install
npm run dev
```

The Vite dev server also serves the `/api/inquiries` endpoint. Add local Resend settings to an ignored `.env` file (see `.env.example`) to send inquiries during local development.

## Deploy to Vercel

Import this repository in Vercel. The included `vercel.json` sets the Vite build command and `dist` output directory. Vercel also deploys `api/inquiries.js` as a serverless function.

The inquiry endpoint emails requests and optional model/reference attachments through Resend. Create a Resend API key, verify the sender domain, then set these Vercel environment variables:

- `RESEND_API_KEY` — server-only Resend key
- `ORDER_TO_EMAIL` — studio inbox
- `ORDER_FROM_EMAIL` — sender on the verified domain, for example `Made in Layers <orders@yourdomain.com>`
- `VITE_ORDER_EMAIL` — public reply-to address shown on the site

## Before launch

- Replace the sample prices, dimensions, PLA material, turnaround, service, and policy copy in `src/App.jsx` with verified business details. A visible sample-data banner currently marks these values as examples.
- Replace the illustrative generated photos with photos of your actual products and printer before launch.
- Replace the sample studio name and contact details in `src/App.jsx` and the Vercel environment variables above.
- Update the site colors and typography in the `:root` section of `src/styles.css`.
- The inquiry endpoint accepts one optional model/reference attachment up to 2 MB. Accepted extensions are STL, 3MF, OBJ, STEP, STP, PNG, JPG, JPEG, and PDF.
