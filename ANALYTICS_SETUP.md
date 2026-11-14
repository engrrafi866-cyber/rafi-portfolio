# Portfolio live statistics setup

The homepage includes a responsive activity dashboard for desktop, tablet, and mobile. It tracks unique browser IDs, likes, submitted comments, and successful share-button actions.

## 1. Create the database

1. Create a Supabase project.
2. Open **SQL Editor** in the Supabase dashboard.
3. Open `supabase/schema.sql` from this repository, copy the full SQL, paste it into the SQL Editor, and run it.
4. The SQL creates the tables and public RPC functions. Row Level Security is enabled; visitors cannot read or write the tables directly. Comments are saved as **pending** until reviewed.

## 2. Add the public project settings to Vercel

In Vercel, open this project:

**Settings → Environment Variables**

Add these two variables for the **Production** environment (and Preview too, if you want the preview site to use the dashboard):

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase public anon key or publishable key |

Use only the public anon/publishable key. **Never use a Supabase service-role key or secret key in a browser-facing variable.** Do not publish or share secret keys.

After saving the variables, redeploy the latest commit. Next.js static export reads these variables at build time, so simply refreshing the page is not enough.

## 3. Check the dashboard

Open the homepage after the Vercel deployment succeeds. The dashboard should show numeric totals and the Like, Comment, and Share controls should be enabled.

- **Visitors:** unique browser IDs stored in that browser. This is not a guaranteed count of distinct human beings.
- **Likes:** one active like per browser ID; a visitor can remove their own like.
- **Comments:** all submitted comments, including those awaiting review. Only approved comments are shown publicly.
- **Shares:** successful actions through the website's Share button. It cannot detect messages forwarded elsewhere or count shares made outside the website.

The visitor ID is a random value stored in local browser storage. The analytics setup does not need names, email addresses, phone numbers, or IP addresses to count visits.

## 4. Review and approve comments

Open **Table Editor → portfolio_comments** in Supabase. Review pending entries, then change the `status` field to `approved` or `rejected`.

You can also approve a comment from SQL Editor:

```sql
update public.portfolio_comments
set status = 'approved'
where id = 1;
```

The public comments feed displays only approved entries. The database limits a browser ID to three comment submissions per hour.

## Notes

- The clock displays live Bangladesh time (Asia/Dhaka) and works independently of the analytics database.
- The dashboard is responsive: four statistic cards across on wide desktop screens, two columns on smaller screens, and a stacked comment form/feed on tablet and mobile.
- Until the Supabase project URL and public key are added to Vercel and a new deployment succeeds, counters remain unavailable rather than showing invented numbers.
