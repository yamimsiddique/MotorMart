# MotorMart Automotive Platform

A production-ready, responsive MotorMart automotive parts marketplace website built with Vite, HTML, CSS and modular JavaScript.

The project is designed for fast static hosting on Vercel, Netlify, GitHub-backed deployments, or any platform that can build a Vite site.

## What Is Included

- Premium MotorMart branding with official logo, favicon and touch icon.
- Dark automotive theme with responsive desktop and mobile layouts.
- Opening splash animation with headlight beam and MotorMart logo reveal.
- Automotive parts catalogue with product filtering.
- Product cards with consistent images, BDT pricing, stock notes and warranty notes.
- Enquiry basket demo with basket modal and total calculation.
- Product enquiry modal.
- Request a Part form.
- WhatsApp enquiry link.
- Vercel and Netlify deployment configuration.
- Complete deployment guide in DEPLOYMENT.md.

## Tech Stack

- Vite
- HTML5
- CSS3
- Vanilla JavaScript ES modules

This keeps the project lightweight, maintainable and easy to deploy.

## Folder Structure

    motormart-production/
      public/
        assets/
          motormart-logo-official.png
          motormart-favicon.png
          motormart-apple-touch.png
          product images...
        robots.txt
        site.webmanifest
      src/
        data/
          products.js
        main.js
        styles.css
      index.html
      package.json
      vite.config.js
      vercel.json
      netlify.toml
      DEPLOYMENT.md
      README.md

## Local Development

Install dependencies:

    npm install

Start the local development server:

    npm run dev

Build the production site:

    npm run build

Preview the production build locally:

    npm run preview

## Editing Products

Product data lives in:

    src/data/products.js

To add or edit a product, update the object in that file and place the image in:

    public/assets/

Use WebP images where possible for best performance. Product images should stay close to a 4:3 aspect ratio for consistent cards.

## Deployment

Use DEPLOYMENT.md for the full step-by-step guide.

Recommended Vercel settings:

- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist
- Install Command: npm install

## Official References

- GitHub repository quickstart: https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories
- Vercel Git deployments: https://vercel.com/docs/git
- Vercel domains: https://vercel.com/docs/domains
- Netlify deploys: https://docs.netlify.com/deploy/create-deploys/
