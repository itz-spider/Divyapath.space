# Deployment Guide

This guide covers deploying DivyaPath as a static site to Hostinger shared hosting with a Supabase backend.

## Prerequisites

- A [Hostinger](https://hostinger.com) shared hosting account
- A [Supabase](https://supabase.com) project
- A domain name (e.g., divyapath.space)
- The [Supabase CLI](https://supabase.com/docs/guides/cli) installed locally
- Node.js 18+ and pnpm installed locally

## Step 1: Set Up Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project.

2. Note your project credentials:
   - **Project URL**: Found in Settings > API (looks like `https://xxxxxxxx.supabase.co`)
   - **Anon Key**: Found in Settings > API (the `anon` / `public` key)

3. Link your local project to the remote Supabase project:
   ```bash
   supabase link --project-ref YOUR_PROJECT_REF
   ```

4. Run all database migrations:
   ```bash
   supabase db push
   ```

5. Seed the database with initial data:
   ```bash
   supabase db seed
   ```

6. Verify the migrations applied successfully by checking the Table Editor in your Supabase dashboard.

## Step 2: Configure Supabase Authentication

1. In your Supabase dashboard, go to **Authentication > Providers**.

2. Enable **Email** provider (enabled by default):
   - Configure email templates if desired
   - Set the Site URL to your production domain

3. Enable **Google** provider (optional):
   - Create a Google OAuth app at [console.cloud.google.com](https://console.cloud.google.com)
   - Add the Client ID and Client Secret in Supabase
   - Add authorized redirect URI: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`

4. Enable **GitHub** provider (optional):
   - Create a GitHub OAuth app at [github.com/settings/developers](https://github.com/settings/developers)
   - Add the Client ID and Client Secret in Supabase
   - Set the authorization callback URL: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`

5. Under **URL Configuration**, set:
   - **Site URL**: `https://divyapath.space` (your production URL)
   - **Redirect URLs**: Add `https://divyapath.space/auth/callback` and `https://divyapath.space/auth/confirm`

## Step 3: Build the Static Site

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/itz-spider/Divyapath.space.git
   cd Divyapath.space
   pnpm install
   ```

2. Create `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   NEXT_PUBLIC_SITE_URL=https://divyapath.space
   ```

3. Build the static site:
   ```bash
   pnpm build
   ```

4. This generates an `out/` directory containing the complete static site.

## Step 4: Upload to Hostinger

1. Log in to Hostinger hPanel.

2. Go to **File Manager**.

3. Navigate to `public_html`.

4. **Backup existing files** (if any), then delete them.

5. Upload ALL contents of the `out/` folder to `public_html`.
   - You can use the File Manager upload feature
   - Or upload via FTP/SFTP using credentials from hPanel

6. Ensure the `.htaccess` file is present in `public_html` with these contents:
   ```apache
   RewriteEngine On
   RewriteBase /
   RewriteRule ^index\.html$ - [L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   ```
   This file is included in the `public/` folder and should be part of the `out/` build output.

## Step 5: Domain Setup

1. In your domain registrar, point `divyapath.space` to Hostinger nameservers:
   - `ns1.dns-parking.com`
   - `ns2.dns-parking.com`
   (Check hPanel for the exact nameservers assigned to your account)

2. In Hostinger hPanel, add your domain under **Domains** section.

3. Enable SSL (Hostinger provides free SSL certificates via Let's Encrypt).

## Step 6: Update Supabase Auth Redirect URLs

After deployment, verify your Supabase Auth configuration:

1. Go to your Supabase dashboard **Authentication > URL Configuration**.

2. Confirm the **Site URL** is set to:
   ```
   https://divyapath.space
   ```

3. Confirm redirect URLs include:
   ```
   https://divyapath.space/auth/callback
   https://divyapath.space/auth/confirm
   ```

4. If using OAuth providers (Google, GitHub), update the callback URLs in those provider consoles to include your production domain.

## Troubleshooting

### Client-Side Routing Not Working

If navigating to pages directly gives a 404:
- Verify the `.htaccess` file exists in `public_html`
- Ensure Apache mod_rewrite is enabled (contact Hostinger support if needed)

### Authentication Not Working

- Verify `NEXT_PUBLIC_SITE_URL` in your `.env.local` matches your deployed URL exactly (including `https://`)
- Check that redirect URLs are configured in Supabase Auth settings
- Check browser console for CORS errors - add your domain to Supabase allowed origins

### OAuth Redirect Errors

- Ensure redirect URLs are configured in both Supabase Auth settings and the OAuth provider (Google/GitHub) console
- The callback URL should be `https://divyapath.space/auth/callback`

### Build Issues

- Make sure all environment variables are set in `.env.local` before building
- The `NEXT_PUBLIC_` prefix is required for variables to be available in the static build

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public API key | Yes |
| `NEXT_PUBLIC_SITE_URL` | Your production site URL | Yes |

Since this is a static export, all environment variables are baked into the build at compile time. There are no server-side runtime environment variables.

## Updating the Site

To deploy updates:

1. Pull the latest code
2. Run `pnpm build`
3. Upload the new `out/` folder contents to `public_html` (replacing existing files)

Consider setting up a GitHub Action to automate the build and FTP upload process.
