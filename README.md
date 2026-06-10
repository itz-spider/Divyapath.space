# DivyaPath

**Sacred Wisdom for the Modern Soul**

DivyaPath is a modern spiritual knowledge platform that allows users to explore sacred texts from world religions. Read, study, and find inspiration in the timeless wisdom of scriptures with a beautiful, responsive reading experience.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui patterns with Radix UI primitives
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth (Email/Password, Google OAuth, GitHub OAuth)
- **Animations:** Framer Motion
- **Fonts:** Inter (body), Lora (headings)
- **Icons:** Lucide React
- **Deployment:** Cloudflare Pages via @cloudflare/next-on-pages

## Features

- Browse sacred texts from multiple world religions
- Full-text search across all scriptures
- Beautiful verse reader with customizable font size and theme
- Bookmark favorite verses with personal notes
- Track reading progress across books
- User profiles with reading statistics
- Daily wisdom quotes
- Responsive design for all devices
- Dark mode support
- Keyboard shortcuts for navigation

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Supabase CLI (for local development)
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-org/divyapath.git
   cd divyapath
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase credentials in `.env.local`.

4. Start Supabase locally (optional, for local development):
   ```bash
   supabase start
   ```

5. Run database migrations:
   ```bash
   supabase db push
   ```

6. Seed the database:
   ```bash
   supabase db seed
   ```

7. Start the development server:
   ```bash
   pnpm dev
   ```

8. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous/public key | Yes |
| `NEXT_PUBLIC_SITE_URL` | The public URL of your deployed site (used for OAuth callbacks) | Production |

## Project Structure

```
divyapath/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages (login, signup)
│   ├── (main)/            # Main application pages
│   │   ├── book/          # Individual book pages
│   │   ├── books/         # Books listing
│   │   ├── bookmarks/     # User bookmarks
│   │   ├── profile/       # User profile
│   │   ├── read/          # Scripture reader
│   │   ├── religion/      # Individual religion pages
│   │   ├── religions/     # Religions listing
│   │   ├── search/        # Search page
│   │   └── settings/      # User settings
│   ├── auth/              # Auth route handlers (callback, confirm)
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── bookmarks/         # Bookmark-related components
│   ├── books/             # Book-related components
│   ├── home/              # Homepage components
│   ├── layout/            # Layout components (header, footer, nav)
│   ├── providers/         # Context providers
│   ├── reader/            # Reader components
│   ├── religions/         # Religion-related components
│   ├── search/            # Search components
│   └── ui/                # Shared UI primitives (shadcn/ui)
├── lib/                   # Utility functions and server actions
│   ├── actions/           # Server actions (auth, bookmarks, search, etc.)
│   ├── hooks/             # Custom React hooks
│   ├── supabase/          # Supabase client configuration
│   └── utils.ts           # Utility functions (cn, etc.)
├── supabase/              # Supabase configuration
│   ├── migrations/        # Database migration files
│   └── seed.sql           # Seed data
├── types/                 # TypeScript type definitions
│   └── database.ts        # Database types
├── public/                # Static assets
├── middleware.ts          # Next.js middleware (auth, session)
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── wrangler.toml          # Cloudflare Pages configuration
└── package.json           # Project dependencies
```

## Database

### Schema Overview

The database uses PostgreSQL via Supabase with the following main tables:

- **religions** - World religions (Hinduism, Buddhism, Christianity, etc.)
- **books** - Sacred texts belonging to religions
- **chapters** - Chapters within books
- **verses** - Individual verses with text, translation, and commentary
- **profiles** - User profiles linked to Supabase Auth
- **bookmarks** - User bookmarks for verses with optional notes
- **reading_history** - User reading progress tracking
- **daily_quotes** - Featured daily wisdom quotes

### Running Migrations

```bash
# Apply all migrations
supabase db push

# Create a new migration
supabase migration new my_migration_name
```

### Seeding Data

```bash
supabase db seed
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for a complete deployment guide covering Cloudflare Pages setup, Supabase configuration, environment variables, and custom domain setup.

### Quick Deploy

```bash
# Install the Cloudflare Pages build tool
npm install -g @cloudflare/next-on-pages

# Build for Cloudflare Pages
npx @cloudflare/next-on-pages

# Deploy (via Wrangler)
npx wrangler pages deploy .vercel/output/static
```

## Contributing

### Code Style

- Use TypeScript for all files
- Follow the existing patterns for component structure
- Use server components by default, `"use client"` only when needed
- Use `cn()` from `@/lib/utils` for className merging
- Import using the `@/` path alias

### Component Conventions

- UI primitives go in `components/ui/`
- Feature components go in `components/{feature}/`
- Pages use the App Router file convention (`page.tsx`, `layout.tsx`, `loading.tsx`)
- Server actions go in `lib/actions/`
- Custom hooks go in `lib/hooks/`

### Commit Messages

Use conventional commits:
- `feat:` - New features
- `fix:` - Bug fixes
- `chore:` - Maintenance tasks
- `docs:` - Documentation changes
- `refactor:` - Code refactoring

## License

MIT
