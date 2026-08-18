# Mini Mina's Bites

This repository contains the Mini Mina's Bites storefront (Sprint 1 scaffold).

Local setup (high level):

1. Copy .env.example to .env.local and set DATABASE_URL and other env vars.
2. Install dependencies: npm install
3. Generate Prisma client: npm run prisma:generate
4. Run migrations (local Postgres required): npm run prisma:migrate
5. Seed sample data: npm run seed
6. Start dev server: npm run dev

Environment variables (examples):
- DATABASE_URL=postgresql://user:pass@localhost:5432/mini_minas
- NEXTAUTH_URL=http://localhost:3000
- NEXTAUTH_SECRET=some_long_secret
- NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxx
- PAYSTACK_SECRET_KEY=sk_test_xxx
- SUPABASE_URL=... (optional)
- SUPABASE_SERVICE_ROLE_KEY=... (optional)

