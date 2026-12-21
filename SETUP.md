# Vipula Badgujar portfolio

Open dist/index.html directly in a browser. The single file includes the photo, resume and styles. Only external links require a network connection.

## Updating content

- Edit data.ts for projects, positions and treatment stages.
- Edit main.tsx for profile text, education, research, credentials, links and contact details.
- Replace the files in assets under the same names to update the portrait or resume. The resume includes a phone number.
- Install Node.js 22.12+ and pnpm. Run pnpm install, then pnpm dev for development or pnpm build to regenerate dist/index.html.
- For optional Windows checks, make Playwright available to Node and install Microsoft Edge. Run node verify.cjs after building.

## Before publishing

Confirm the degree status, client disclosures, contact information and public resume. Publish only dist/index.html. Project links use URL fragments such as #hindalco, so the host needs no route configuration. No analytics or contact form service is configured.
