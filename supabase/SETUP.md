# Live portfolio statistics setup

The homepage clock runs from a same-origin external script, so it does not depend on React client hydration.

The visitor, like, comment, and share counters use Supabase. They will show a dash until the database is connected; no fake counts are displayed.

## 1. Create a Supabase project
Create a project at https://supabase.com. In Project Settings → API, copy the Project URL and the publishable/anon key. Never use or share the service_role/secret key in the website.

## 2. Create the database tables and functions
Open SQL Editor in Supabase, paste the complete contents of supabase/schema.sql, and run it once.

## 3. Add the public project values to Vercel
In the Vercel project settings, add these Environment Variables for Production (and Preview if desired):
- NEXT_PUBLIC_SUPABASE_URL = your Supabase Project URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY = your Supabase publishable/anon key

Then redeploy the latest commit. The public key is designed for browser use; the SQL file enables RLS, denies direct table access, and exposes only the limited database functions needed by this page.

## 4. Moderate comments
New comments are stored as pending and are not shown publicly until reviewed. In Supabase SQL Editor, approve a reviewed comment with:
update public.portfolio_comments set status = 'approved' where id = 1;

## Counting notes
- Visitors means unique browser installations that have a random ID stored locally. It does not identify a real person and may count the same person on multiple browsers/devices.
- Likes are one active like per browser ID and can be removed by pressing Like again.
- Shares count successful share actions, with a 30-second repeat limit per browser.
- Comments count submitted comments; only approved comments appear in the public list.
- This is lightweight portfolio analytics, not audited analytics or bot-proof measurement.
