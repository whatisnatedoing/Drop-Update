# Drop Update

Where the update dey? Parties, festivals and food, all over Nigeria.
Built with Next.js (App Router), React, TypeScript and Supabase.

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no database set up it runs in **practice mode**:
everything works, but posts disappear when the server restarts.

## Connect the database

1. Create a project at supabase.com.
2. Open **SQL Editor**, paste all of `supabase/setup.sql` and press **Run**.
3. Copy `.env.example` to `.env.local` and fill in the Project URL, the **secret** key
   and the **publishable** key (Project Settings > API Keys).
4. Restart `npm run dev`. The practice mode line should be gone.

The secret key is only used on the server. Never give it a `NEXT_PUBLIC_` name and
never commit `.env.local`. The publishable key is made for browsers. It can only start
a sign-in, and the database tables and functions refuse it.

`setup.sql` is safe to run again. Run it again whenever you update the app.

## Turn on sign-in (needed for Food now)

Browsing and events need no account. Posting or pinging in **Food now** needs one.
In practice mode you can sign in with any name. For real sign-in, in Supabase:

1. **Authentication > Providers > Email**: turn it on. People get a link by email.
2. **Authentication > Providers > Google**: turn it on and paste a Client ID and Secret from
   Google Cloud Console (APIs & Services > Credentials > OAuth client ID, type Web).
   In Google, add the callback URL that Supabase shows you as an authorised redirect URI.
3. **Authentication > URL Configuration**: set **Site URL** to your live address, and add
   `http://localhost:3000/**` and your live address with `/**` under **Redirect URLs**.
4. **Email sending**: Supabase's built-in sender only allows a few emails an hour.
   Before real people use it, add your own sender under Authentication > SMTP
   (Resend, Brevo and similar services have free plans).
5. Add `SUPABASE_PUBLISHABLE_KEY` to Vercel as well.

If the publishable key is missing, the sign-in sheet says sign-in is off. Events still work.

Each person picks a display name the first time. Only that name is shown to others.
Emails and account ids never leave the server.

If you ran the database script from the earlier HTML version, run this one too.
It upgrades the database and closes direct browser access, so the old HTML page
stops working.

## Put it online (Vercel)

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository.
3. Add `SUPABASE_URL`, `SUPABASE_SECRET_KEY` and `SUPABASE_PUBLISHABLE_KEY` under Environment Variables.
4. Deploy, then post from one phone and check it on another.

Without the URL and secret key a deployed site cannot keep posts.

## Where things are

| Folder | What is inside |
| --- | --- |
| `app/` | The page, styles and API routes |
| `components/` | Event cards, food cards, sign-in sheets, the bell, the posting forms and photo screens |
| `lib/store/` | Database code (`supabase.ts`) and practice mode (`memory.ts`, `memory-food.ts`) |
| `lib/auth.ts` | Checks who is signed in. The browser's word is never trusted. |
| `lib/validate.ts` | Server-side checks on every new post |
| `supabase/setup.sql` | Tables, rules and limits |

## Looking after it

- Delete a fake post: Supabase > Table Editor > `updates`.
- Delete a bad photo: remove its row in `photos` and its file in Storage > `photos`.
- Three reports hide a post. Two reports hide a photo. Nothing screens photos before they appear.
- Events have no login. Limits are per browser, so clearing cookies gets round them.
  Add a captcha if spam starts.
- Food now: delete a post in Table Editor > `offers`. Three reports hide a post.
  Limits are per account: 5 posts an hour, 3 running at once, 20 pings an hour.
- A pickup spot is only returned to the person who posted and the one person they approved.
- Notifications show in the bell while the app is open (checked every 20 seconds).
  There are no push notifications or emails yet.
- Food posts disappear after 1, 3 or 6 hours. Old ones are cleaned up when someone posts.
