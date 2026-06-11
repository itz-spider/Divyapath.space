# Deploying to Hostinger Shared Hosting

## Build
1. Clone the repo locally
2. Run `pnpm install`
3. Create `.env.local` with your Supabase credentials
4. Run `pnpm build`
5. This generates an `out/` folder

## Upload to Hostinger
1. Log in to Hostinger hPanel
2. Go to File Manager
3. Navigate to `public_html`
4. Delete existing files (backup first)
5. Upload ALL contents of the `out/` folder to `public_html`
6. Ensure `.htaccess` is uploaded for routing

## .htaccess for Client-Side Routing
Create a `.htaccess` file in public_html:
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## Domain Setup
Point divyapath.space to Hostinger nameservers in your domain registrar.

## Environment Variables
Since this is a static site, environment variables are baked in at build time.
Make sure `.env.local` has:
- NEXT_PUBLIC_SUPABASE_URL=your_url
- NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
- NEXT_PUBLIC_SITE_URL=https://divyapath.space
