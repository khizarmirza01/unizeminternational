# UniZem International website

Vite + React website for an India-based red chilli and spices export business targeting importers and distributors in the UAE and Middle East.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Company details and form setup

Edit `src/config/company.js`. Replace `null` only with verified values. Registration labels are hidden automatically when their values are `null`.

- `email`, `phone`, `whatsappNumber`, `registeredAddress`: company contact details. WhatsApp must be digits only, including country code.
- `registrations`: verified IEC, Spices Board CRES, FSSAI and GST numbers.
- `formEndpoint`: Formspree endpoint or your own serverless endpoint. Until configured, the form displays an error instead of pretending an enquiry was sent.
- `recaptchaSiteKey`: reserved optional integration hook. Client-side reCAPTCHA alone is not sufficient; verify tokens server-side before enabling it.
- `sampleLabReportUrl`: set only when an approved sample report is uploaded. The link is hidden while this is `null`.

## Product information

Edit `src/data/products.js`. Replace every `[VALUE]`, `[HS CODE]`, `[GROWING REGION / STATE]`, `[LOAD PORT(S)]`, packing, capacity and MOQ placeholder with confirmed product data. Review HS codes and destination-market import requirements with a qualified customs / compliance professional before publishing.

Upload approved PDF spec sheets to `public/docs/` using the filenames listed in `public/docs/README.md`.

## Other content placeholders

Replace `[NAME 1]`, `[NAME 2]`, `[ROLE 1]`, `[ROLE 2]` and `[LOCATION]` in `src/main.jsx`. Replace the three labelled About image placeholders with genuine company photos and accurate alt text/captions when available. Replace `[PRIVACY CONTACT EMAIL]` in the Privacy Policy after legal review.

## Important before launch

- Configure and test the form endpoint and spam controls.
- Add real company contact details and only verified registration numbers.
- Add the actual WhatsApp number in international format (digits only).
- Confirm all product specifications, HS codes, ports, packing, MOQ and shipping capacity.
- Upload final product specification PDFs and any approved sample lab report.
- Replace company image placeholders with real images; do not use images of people without permission.
- Have the Privacy Policy reviewed for the company's actual data practices and applicable law.
- Configure HTTPS, canonical domain, sitemap, robots.txt and server-side form validation with hosting.

The Arabic-language version is intentionally not implemented; a code comment marks where RTL localisation can be added later.
