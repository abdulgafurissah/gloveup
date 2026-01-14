# How to Create an Admin User

Since the authentication is handled by your private Supabase project, there are no default "hardcoded" admin credentials. You must create a user and then promote them to the `admin` role.

### Step 1: Sign Up
1. Go to your local app: [http://localhost:3000/login](http://localhost:3000/login)
2. Click **"Sign Up"** and create a new account (e.g., `admin@gloveup.com`).
3. (Optional) If you have email confirmation enabled in Supabase, confirm your email.

### Step 2: Promote to Admin (SQL)
Run this SQL command in your [Supabase SQL Editor](https://supabase.com/dashboard/project/cmtrpdokxlaoyixwhqmc/sql/new) to change your user's role:

```sql
-- Replace 'admin@gloveup.com' with the email you used to sign up
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'admin@gloveup.com';
```

### Step 3: Verify
You can now access admin-only routes (if any are protected by `role === 'admin'`).
