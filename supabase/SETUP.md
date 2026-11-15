# Portfolio Admin Dashboard

The private admin dashboard is available at `/admin/` on the portfolio domain.

## Admin identity and sign-in

- The only authorized administrator is `engrrafi866@gmail.com`.
- Sign-in uses Supabase Auth email OTP / magic link; no password is stored in the website.
- The dashboard checks the signed-in email in the browser and every admin database function independently checks the signed JWT email.
- The dashboard can list pending/approved/rejected comments, save a reply, approve/reject comments, and delete comments.
- Replies are shown publicly underneath their comments only after the comment is approved.

## One-time Supabase setup

1. In Supabase → Authentication → URL Configuration, set the Site URL to `https://rafi-portfolio-blush.vercel.app`.
2. Add `https://rafi-portfolio-blush.vercel.app/admin/` to the Redirect URLs allowlist.
3. In SQL Editor, run `supabase/admin-dashboard.sql`. This migration has already been applied to the connected project `rafi-portfolio`; rerunning is safe.
4. Confirm Email provider is enabled in Authentication → Sign In / Providers.
5. For reliable delivery, configure a custom SMTP provider if Supabase's default email limits are insufficient.

The Vercel project already has `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` configured for Production, Preview, and Development. Keep the service-role/secret key out of browser code and Vercel `NEXT_PUBLIC_*` variables.

## Deployment

The repository is connected to Vercel. Commits to the production branch should trigger a deployment. After deployment, visit `https://rafi-portfolio-blush.vercel.app/admin/`, request a magic link for the authorized email, and open the email link on the same device/browser.

## Notes

Like/share records are based on random browser IDs and do not reveal a real-world identity. Email-based admin access does not identify anonymous visitors.
