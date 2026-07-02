# Deployment Guide for MotorMart

This guide explains how to upload the MotorMart project to GitHub and deploy it online with Vercel. Netlify is also supported.

## 1. Create a GitHub Repository

1. Sign in to GitHub.
2. Click the plus button in the top-right corner.
3. Choose New repository.
4. Use a clear name, for example:

       motormart-website

5. Choose Public or Private.
6. You can leave README creation off because this project already includes a README.
7. Click Create repository.

Official GitHub guide: https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories

## 2. Upload the Source Code

You only need to upload the contents of this folder:

    motormart-production

Do not upload the older outputs or work folders unless you intentionally want to keep drafts.

### Option A: Upload Through GitHub Website

1. Open your new repository on GitHub.
2. Click Add file.
3. Choose Upload files.
4. Drag all files and folders from inside motormart-production into GitHub.
5. Add a commit message, for example:

       Initial MotorMart website

6. Click Commit changes.

### Option B: Upload With Git Commands

From inside the motormart-production folder, run:

    git init
    git add .
    git commit -m "Initial MotorMart website"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/motormart-website.git
    git push -u origin main

Replace YOUR-USERNAME and motormart-website with your real GitHub account and repository name.

## 3. Connect GitHub to Vercel

1. Go to https://vercel.com.
2. Sign in with GitHub or connect your GitHub account from Vercel settings.
3. From the Vercel dashboard, click New Project.
4. Select the MotorMart GitHub repository.
5. If Vercel asks for access, allow access to the repository.

Vercel's Git deployment documentation confirms that deployment from GitHub/GitLab/Bitbucket starts from New Project and then selecting the repository: https://vercel.com/docs/git

## 4. Deploy the Website on Vercel

When importing the project, use these settings:

- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist
- Install Command: npm install

Then click Deploy.

After deployment finishes, Vercel will give you a public URL similar to:

    https://motormart-website.vercel.app

Open the link and check the homepage, catalogue, filters, basket and forms.

## 5. Update the Website Later

To update the website:

1. Edit the project files locally or in GitHub.
2. Commit the changes.
3. Push to the main branch.
4. Vercel automatically builds and deploys the latest version.

Example commands:

    git add .
    git commit -m "Update MotorMart content"
    git push

Vercel creates production deployments from the production branch. By default, Vercel uses main first when setting up the production branch.

## 6. Connect a Custom Domain Later

1. Open your Vercel dashboard.
2. Select the MotorMart project.
3. Open Settings.
4. Open Domains.
5. Add your domain, for example:

       motormart.com.bd

6. Follow the DNS instructions shown by Vercel.
7. Wait for DNS and SSL to finish verifying.

Vercel's domain documentation explains that domains rely on DNS records and Vercel guides you through the required settings in the dashboard: https://vercel.com/docs/domains

## 7. Optional Netlify Deployment

Netlify is also supported through netlify.toml.

1. Go to https://app.netlify.com.
2. Create a new project from Git.
3. Connect your GitHub repository.
4. Use these build settings:

   - Build command: npm run build
   - Publish directory: dist

5. Deploy.

Netlify's documentation explains that continuous deployment connects a Git repository and deploys whenever you push to the repository: https://docs.netlify.com/deploy/create-deploys/

## Basic Troubleshooting

### Vercel says build failed

Check that package.json exists in the repository root and that the Vercel settings are:

- Build Command: npm run build
- Output Directory: dist

### Images are missing

Make sure the public/assets folder was uploaded. The product data in src/data/products.js expects images inside public/assets.

### Page works locally but not online

Check that paths begin with /assets/ for public images. This project is already configured that way.

### Changes are not showing after upload

Wait for the latest Vercel deployment to finish. In the Vercel dashboard, open Deployments and confirm the newest commit was deployed.

### Custom domain is not working

DNS can take time to update. Recheck the records shown in Vercel and confirm they were added at your domain registrar.

### Mobile layout looks wrong

Clear browser cache and test again. If you changed CSS, confirm the latest deployment completed successfully.

## Final Checklist Before Sharing

- Homepage opens correctly.
- Header logo appears clearly.
- Product images load.
- Product filters work.
- Add to Basket works.
- Enquiry modal opens and closes.
- Request a Part form shows confirmation.
- Mobile navigation opens and closes.
- Vercel URL is public.
