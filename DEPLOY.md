# Deployment Guide for GloveUp

## 1. Prerequisites

- **GitHub Account**: To host the repository.
- **Vercel Account**: For hosting the application (recommended).
- **Supabase Account**: For the database and authentication.
- **Stripe Account**: For processing payments.

## 2. Environment Variables

You need to configure the following environment variables in your Vercel project settings:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Stripe
STRIPE_SECRET_KEY=sk_test_... 
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_... (Optional if used on client)
```

## 3. Database Setup (Supabase)

1. Create a new Supabase project.
2. Go to the **SQL Editor**.
3. Copy the contents of `/lib/supabase/schema.sql` from this repository.
4. Run the SQL query to create all necessary tables and RLS policies.
5. (Optional) Run the seeding script via the provided API route after deployment (`/api/seed`) or manually insert initial data.

## 4. Authentication Setup

1. In Supabase, go to **Authentication** -> **URL Configuration**.
2. Set the **Site URL** to your Vercel deployment URL (e.g., `https://gloveup.vercel.app`).
3. Add `https://gloveup.vercel.app/api/auth/callback` to the **Redirect URLs**.

## 5. Stripe Setup

1. Create a Stripe account.
2. Get your **Secret Key** from the Developer Dashboard.
3. Use the **Price IDs** from your Stripe Products dashboard to update the `plans` array in `app/(public)/membership/page.tsx` if you want real checkout flows.

## 6. Deployment to Vercel

1. Push your code to a GitHub repository.
2. Import the repository in Vercel.
3. Add the Environment Variables defined in Step 2.
4. Click **Deploy**.

## 7. Post-Deployment Verification

- Navigate to `/login` and sign up.
- Check the Dashboard.
- Try adding an item to the cart.

## Mock Mode
If you deploy without environment variables, the application will run in **Mock Mode**, allowing you to preview the UI without any backend connections.
