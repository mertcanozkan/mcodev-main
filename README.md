# MCODev — Premium Frontend Developer Website

A feature-rich, production-ready portfolio and business website for the **MCODev** brand. Built with Next.js 16, Tailwind CSS v4, Prisma ORM, and MySQL.

---

## Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Framework   | Next.js 16 (App Router)                  |
| Styling     | Tailwind CSS v4                          |
| Language    | TypeScript                               |
| Database    | MySQL                                    |
| ORM         | Prisma                                   |
| Auth        | Custom JWT (jose) + httpOnly cookies     |
| Validation  | Zod + React Hook Form                    |
| Animations  | Framer Motion                            |
| Toasts      | react-hot-toast                          |
| Icons       | react-icons                              |
| Images      | Unsplash / Pexels (royalty-free)         |

---

## Prerequisites

- Node.js 18+ and npm
- MySQL 8.0+
- A running MySQL instance (local or remote)

---

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo-url> mcodev
cd mcodev
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Open `.env` and update the values:

```env
# Replace with your MySQL credentials
host=localhost
db-user=root
db-password=your_actual_password
db-name=mcodev_db

# Prisma connection string (keep in sync with above)
DATABASE_URL="mysql://root:your_actual_password@localhost:3306/mcodev_db"

# Generate secure random strings for production:
# node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_long_random_secret
SESSION_SECRET=your_long_random_secret
```

### 3. Create the database

```sql
-- In MySQL:
CREATE DATABASE mcodev_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. Run migrations and seed

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (development — no migration history)
npm run db:push

# Or run migrations (creates migration history):
npm run db:migrate

# Seed with demo data
npm run db:seed
```

The seed creates:
- Admin account: `admin@mcodev.com` / `Admin@MCODev2024!`
- 3 demo projects
- 4 testimonials
- 2 blog posts + categories
- Default site settings

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Project Structure

```
mcodev/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Demo data seeder
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router pages + API routes
│   │   ├── api/            # API endpoints
│   │   │   ├── contact/    # Contact form submission
│   │   │   ├── newsletter/ # Newsletter signup
│   │   │   ├── projects/   # Public projects API
│   │   │   ├── blog/       # Public blog API
│   │   │   ├── testimonials/
│   │   │   └── admin/      # Protected admin APIs (auth, CRUD)
│   │   ├── admin/          # Admin dashboard pages
│   │   │   ├── login/
│   │   │   ├── projects/
│   │   │   ├── testimonials/
│   │   │   ├── blog/
│   │   │   ├── enquiries/
│   │   │   └── settings/
│   │   ├── about/
│   │   ├── blog/[slug]/
│   │   ├── contact/
│   │   ├── portfolio/[slug]/
│   │   ├── services/
│   │   └── testimonials/
│   ├── components/
│   │   ├── admin/          # Admin sidebar
│   │   ├── layout/         # Navbar, Footer
│   │   ├── sections/       # Page sections (Hero, CTA, etc.)
│   │   └── ui/             # Reusable UI components
│   ├── lib/
│   │   ├── auth.ts         # JWT auth helpers
│   │   ├── config.ts       # Safe env var configuration
│   │   ├── db.ts           # Prisma singleton
│   │   ├── images.ts       # Centralised image URLs
│   │   ├── utils.ts        # Utilities (cn, formatDate, rateLimit…)
│   │   └── validation.ts   # Zod schemas
│   └── types/index.ts      # Shared TypeScript types
├── .env                    # Environment variables (git-ignored)
├── .env.example            # Example env vars template
└── next.config.ts          # Next.js configuration
```

---

## Pages

| Route               | Description                        |
|---------------------|------------------------------------|
| `/`                 | Home page                          |
| `/about`            | About MCODev                       |
| `/portfolio`        | Project listing with filters       |
| `/portfolio/[slug]` | Individual project case study      |
| `/services`         | Services and pricing               |
| `/testimonials`     | Client testimonials                |
| `/blog`             | Blog article listing               |
| `/blog/[slug]`      | Individual blog post               |
| `/contact`          | Contact form                       |
| `/admin`            | Admin dashboard overview           |
| `/admin/login`      | Admin login                        |
| `/admin/projects`   | Manage projects                    |
| `/admin/testimonials` | Manage testimonials              |
| `/admin/blog`       | Manage blog posts                  |
| `/admin/enquiries`  | View and manage contact enquiries  |
| `/admin/settings`   | Site settings                      |

---

## API Endpoints

| Method   | Endpoint                          | Auth     | Description                  |
|----------|-----------------------------------|----------|------------------------------|
| `GET`    | `/api/projects`                   | Public   | List published projects       |
| `GET`    | `/api/testimonials`               | Public   | List published testimonials   |
| `GET`    | `/api/blog`                       | Public   | List published blog posts     |
| `POST`   | `/api/contact`                    | Public   | Submit contact enquiry        |
| `POST`   | `/api/newsletter`                 | Public   | Subscribe to newsletter       |
| `POST`   | `/api/admin/auth`                 | —        | Admin login                   |
| `DELETE` | `/api/admin/auth`                 | Admin    | Admin logout                  |
| `GET`    | `/api/admin/auth`                 | Admin    | Check session                 |
| `GET/POST/PUT/DELETE` | `/api/admin/projects` | Admin | Projects CRUD           |
| `GET/POST/PUT/DELETE` | `/api/admin/testimonials` | Admin | Testimonials CRUD   |
| `GET/POST/PUT/DELETE` | `/api/admin/blog`     | Admin | Blog posts CRUD          |
| `GET/PATCH` | `/api/admin/enquiries`         | Admin    | View and update enquiries     |
| `GET/PUT`   | `/api/admin/settings`          | Admin    | Site settings                 |

---

## Security Features

- JWT authentication with httpOnly, secure, sameSite cookies
- Password hashing with bcryptjs (12 rounds)
- In-memory rate limiting on all public forms and admin login
- Server-side Zod validation on all user inputs
- HTTP security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- CSRF protection via sameSite cookies
- Role-based access control on all admin API routes
- No secrets in source code — environment variables only
- Constant-time password comparison to prevent timing attacks

---

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to DB (dev)
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed with demo data
npm run db:studio    # Open Prisma Studio
```

---

## Customisation

### Updating images
All image URLs are centralised in [src/lib/images.ts](src/lib/images.ts). Replace the Unsplash URLs with your own images.

### Adding projects
Either seed via the database directly, or use the admin dashboard at `/admin/projects`.

### Branding
Update brand colours in [src/app/globals.css](src/app/globals.css) under the `@theme` block.

---

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Connect to Vercel
3. Add all environment variables in Vercel dashboard
4. Set `DATABASE_URL` to your production MySQL connection string
5. Deploy

### Other platforms

Ensure `DATABASE_URL` points to your production MySQL database and all environment variables are set. Run `npm run db:migrate` on first deploy to apply migrations.

---

## Licence

Private — All rights reserved © MCODev
