# Nithees Kumar Mathavan — Personal Portfolio

A responsive personal portfolio built with React, Vite and custom CSS.

## Sections
- Introduction and profile
- About
- Professional experience
- Technical skills
- Education and certifications
- Projects
- Contact details

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Personalise before publishing

The contact details and profile links in `src/App.jsx` have been updated. Before publishing, review all experience dates, project descriptions and tool names for accuracy. Add project repository and live-demo URLs where you have permission to share them. Do not publish employer-confidential code, customer information, network diagrams, IP addresses, firewall rules or credentials.
- Verify all dates, certification names and descriptions.

The supplied profile photo is stored at `public/profile.webp`. Replace it with another image using the same filename if desired.

## Deployment

This app can be deployed to Vercel by importing the GitHub repository:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Docker, Jenkins, Kubernetes, Terraform and AWS CI/CD can be added in a later phase. The current repository is the frontend portfolio starter and does not claim that the AWS pipeline is already deployed.

## Privacy and accuracy

Review the contact information and all work/project descriptions before making the repository public. Do not publish employer-confidential information, private repository URLs, credentials, API keys, or infrastructure secrets.
