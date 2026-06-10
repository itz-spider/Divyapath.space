# Deployment Guide

This guide covers deploying DivyaPath to Cloudflare Pages with a Supabase backend.

## Prerequisites

- A [Cloudflare](https://cloudflare.com) account
- A [Supabase](https://supabase.com) project
- A domain name (optional, Cloudflare provides a `.pages.dev` subdomain)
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
   # Using the Supabase SQL Editor or CLI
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
   - **Site URL**: `https://your-domain.com` (your production URL)
   - **Redirect URLs**: Add `https://your-domain.com/auth/callback` and `https://your-domain.com/auth/confirm`

## Step 3: Connect GitHub Repo to Cloudflare Pages

1. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com).

2. Navigate to **Workers & Pages > Create application > Pages > Connect to Git**.

3. Select your GitHub repository.

4. Configure the build settings:
   - **Framework preset**: None (custom)
   - **Build command**: `npx @cloudflare/next-on-pages`
   - **Build output directory**: `.vercel/output/static`
   - **Root directory**: `/` (or your project root)

5. Add Node.js version environment variable:
   - **NODE_VERSION**: `18`

6. Click **Save and Deploy**.

## Step 4: Configure Environment Variables

In the Cloudflare Pages dashboard, go to your project **Settings > Environment variables** and add:

| Variable | Value | Environment |
|----------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxxxxx.supabase.co` | Production & Preview |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key | Production & Preview |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` | Production |
| `NEXT_PUBLIC_SITE_URL` | `https://your-preview.pages.dev` | Preview |
| `NODE_VERSION` | `18` | Production & Preview |

## Step 5: Custom Domain Setup

1. In Cloudflare Pages, go to your project **Custom domains**.

2. Click **Set up a custom domain**.

3. Enter your domain (e.g., `divyapath.com` or `app.divyapath.com`).

4. If your domain is already on Cloudflare:
   - The DNS record will be added automatically.

5. If your domain is elsewhere:
   - Add a CNAME record pointing to `your-project.pages.dev`.

6. Wait for the SSL certificate to be provisioned (usually takes a few minutes).

## Step 6: Update Supabase Auth Redirect URLs

After deployment, update your Supabase Auth configuration:

1. Go to your Supabase dashboard **Authentication > URL Configuration**.

2. Update the **Site URL** to your production domain:
   ```
   https://your-domain.com
   ```

3. Add redirect URLs for both production and preview:
   ```
   https://your-domain.com/auth/callback
   https://your-domain.com/auth/confirm
   https://your-project.pages.dev/auth/callback
   https://your-project.pages.dev/auth/confirm
   ```

4. If using OAuth providers (Google, GitHub), update the callback URLs in those provider consoles to include your production domain.

## Build Configuration

The project uses `@cloudflare/next-on-pages` to build Next.js for the Cloudflare Pages runtime. Key configuration:

### wrangler.toml
```toml
name = "divyapath"
compatibility_date = "2024-12-01"
compatibility_flags = ["nodejs_compat"]
pages_build_output_dir = ".vercel/output/static"
```

### Package Scripts

```json
{
  "build": "next build",
  "pages:build": "npx @cloudflare/next-on-pages",
  "pages:deploy": "npx wrangler pages deploy .vercel/output/static"
}
```

## Troubleshooting

### Build Failures

- **Module not found errors**: Ensure all dependencies are in `package.json`. Cloudflare Pages runs a fresh `npm install` during build.
- **Node.js version issues**: Set `NODE_VERSION=18` in environment variables.
- **Edge runtime issues**: Some Next.js features may not be available on Cloudflare Workers. Check the [@cloudflare/next-on-pages docs](https://github.com/cloudflare/next-on-pages) for compatibility.

### Runtime Issues

- **Auth not working**: Verify `NEXT_PUBLIC_SITE_URL` matches your deployed URL exactly (including https://).
- **OAuth redirect errors**: Ensure redirect URLs are configured in both Supabase Auth settings and the OAuth provider (Google/GitHub) console.
- **Database connection errors**: Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set correctly in Cloudflare Pages environment variables.
- **CORS errors**: Add your production domain to the allowed origins in Supabase dashboard under Settings > API.

### Performance

- **Cold starts**: Cloudflare Pages uses edge functions which have minimal cold starts compared to traditional serverless.
- **Caching**: Static assets are cached automatically on Cloudflare's CDN. Consider adding cache headers for API responses where appropriate.
- **Database latency**: Choose a Supabase region close to your primary user base. Consider enabling Supabase connection pooling for better performance.

## Environment Variables Reference

| Variable | Description | Where to Set |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Cloudflare Pages env vars |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public API key | Cloudflare Pages env vars |
| `NEXT_PUBLIC_SITE_URL` | Your production site URL | Cloudflare Pages env vars |
| `NODE_VERSION` | Node.js version for build | Cloudflare Pages env vars |

## Continuous Deployment

Once connected to GitHub, Cloudflare Pages automatically deploys:
- **Production**: Every push to the `main` branch
- **Preview**: Every push to any other branch or pull request

Preview deployments get a unique URL like `https://abc123.your-project.pages.dev` which is useful for testing changes before merging to main.
