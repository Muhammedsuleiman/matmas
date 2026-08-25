# Matmas Kiddies Store

Premium online storefront for Matmas Kiddies Store — a baby and children's product store in Ilorin, Kwara State, Nigeria.

Browse products, explore by age or category, and contact the store via WhatsApp to place orders.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Supabase (Auth, Database, Storage)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example and fill in your Supabase credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
```

### 3. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the migration file:
   - `supabase/migrations/001_initial_schema.sql`
3. This creates all tables, indexes, RLS policies, and seeds default age groups and store settings.

### 4. Create Storage Bucket

1. Go to **Storage** in Supabase Dashboard
2. Create a new bucket named `product-images`
3. Set it to **public**
4. Apply the storage policies from the migration file

### 5. Create Admin Account

1. Go to **Authentication > Users** in Supabase Dashboard
2. Click **Add User**
3. Enter email and password
4. This account can sign in at `/admin/login`

### 6. Run Locally

```bash
npm run dev
```

Visit `http://localhost:5173`

### 7. Build for Production

```bash
npm run build
```

Output is in the `dist/` directory.

### 8. Deploy

Deploy the `dist/` folder to any static host:
- Vercel
- Netlify
- Cloudflare Pages
- Firebase Hosting

## Project Structure

```
src/
├── components/    # Reusable UI components
├── contexts/      # React contexts (Auth, Selection)
├── hooks/         # Custom React hooks
├── lib/           # Supabase client, utilities
├── pages/         # Public and Admin pages
├── services/      # Supabase service functions
└── types/         # TypeScript type definitions

supabase/
└── migrations/    # SQL schema and policies
```

## Admin Features

- Dashboard with real statistics
- Product CRUD (add, edit, delete, search, filter)
- Image upload, replace, and delete
- Category management
- Age group management
- Store settings
- Featured, New Arrival, Gift flags
- Availability management

## Public Features

- Home page with hero, categories, age groups
- Shop with search and filtering
- Product detail with image gallery
- WhatsApp ordering
- My Selection (curated product list)
- About and Contact pages

## License

Private — Matmas Kiddies Store
