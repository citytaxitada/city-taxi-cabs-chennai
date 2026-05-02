# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/42be2589-b1cf-457f-b9c3-bf87114879fd

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/42be2589-b1cf-457f-b9c3-bf87114879fd) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/42be2589-b1cf-457f-b9c3-bf87114879fd) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Post-Deploy SEO Checks

After publishing, run these to confirm the duplicate-canonical regression has not returned:

```bash
# 1. Crawl every URL in the sitemaps and verify unique title/canonical/description in raw HTML.
node scripts/audit-seo-uniqueness.mjs
# Audit a preview build instead:
node scripts/audit-seo-uniqueness.mjs --base=https://id-preview--<id>.lovable.app

# 2. Resubmit sitemap-index.xml + capture GSC indexing status.
#    (Or click "Resubmit Now" in Admin Settings → System.)
curl -X POST "https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/resubmit-sitemap" \
  -H "apikey: $SUPABASE_ANON_KEY" -H "Content-Type: application/json"
```

The `resubmit-sitemap` edge function requires `GOOGLE_SERVICE_ACCOUNT_JSON` to
be set as a secret AND the service account's email must be added as an Owner
of the `https://cabschennai.in/` Search Console property (one-time setup).

Live visitors automatically report any canonical drift; review the
**Canonical Mismatches (last 7 days)** card in Admin Settings.
