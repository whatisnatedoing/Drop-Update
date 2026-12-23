# Drop Update

Parties, festivals and free food, all over Nigeria.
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

## Turn on sign-in

Anyone can browse. Without signing in, people see the title, type, state, area and date of
each event and food post. Exact places, notes, photos, who posted, asking for food and
posting all need an account. The server hides the details itself, so they never reach a
signed-out browser. In practice mode you can sign in with any name. For real sign-in, in Supabase:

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

If the publishable key is missing, the sign-in sheet says sign-in is off.

Each person picks a display name the first time. Only that name is shown to others.
Emails and account ids never leave the server.

If you ran the database script from the earlier HTML version, run this one too.
It upgrades the database and closes direct browser access, so the old HTML page
stops working.

## Put it online (Vercel)

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository.
3. Add `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_PUBLISHABLE_KEY` and `ADMIN_EMAILS` under Environment Variables.
4. Deploy, then post from one phone and check it on another.

Without the URL and secret key a deployed site cannot keep posts.

## Where things are

| Folder | What is inside |
| --- | --- |
| `app/` | The page, styles and API routes |
| `components/` | Event cards, food cards, sign-in sheets, the bell, the posting forms and photo screens |
| `lib/store/` | Database code (`supabase.ts`) and practice mode (`memory.ts`, `memory-food.ts`) |
| `lib/auth.ts` | Checks who is signed in and who is an admin. The browser's word is never trusted. |
| `app/admin/` | The admin screen |
| `app/privacy/`, `app/cookies/` | The privacy policy and cookies pages |
| `lib/validate.ts` | Server-side checks on every new post |
| `supabase/setup.sql` | Tables, rules and limits |

## Chat

When someone approves a request for food, a text chat opens between those two people only.
It has quick replies ("I am here", "On my way", "Where exactly?"), no photos and no location
sharing. It closes two hours after the food post ends and is deleted with the post. Either
person can report it. The admin sees the message count on each connection and can read a
chat only when it has been reported (Reports > Chats).

After updating from an older version, run `supabase/setup.sql` again. It adds the messages
table, a column on requests and the chat functions.

## The look

The styles are in `app/globals.css`. Each kind of event has its own colour (`data-t` values near the top of that file, keys in `TYPE_KEY` in `lib/constants.ts`). Change a colour there and the cards, filter stickers and buttons follow.

## The admin screen

Go to `/admin`. It is not linked from anywhere and search engines are told to skip it.
It has no password of its own. It opens only when you are signed in with an email listed in
`ADMIN_EMAILS` (and Supabase has confirmed that email). Everyone else sees a plain 404.

1. Set `ADMIN_EMAILS=you@example.com` and restart or redeploy.
2. Sign in on the main site with that email, then visit `/admin`.

It shows totals, who asked whom for what, reported posts, photos and chats (delete, or clear the
reports), the latest posts, and people by display name. It never shows pickup spots or
emails. Deleting a post tells the person who posted it.

Practice mode: `/admin` opens for any signed-in name while running `npm run dev`.
In a production build it stays closed unless you set `PRACTICE_ADMIN=1`.

## Privacy, cookies and deleting accounts

- `/privacy` and `/cookies` are written for how the app really works (what is kept, who sees
  it, how long, Nigeria Data Protection Act rights, 18 and over). **Have a Nigerian lawyer
  read them before launch.** They are a plain-language draft, not legal advice. Check the
  contact line, the 18+ rule and the retention times.
- No analytics or advertising is used, so no cookie banner is needed. Only sign-in and a
  remembered state are stored on the device.
- **Delete my account** (in the account sheet) removes the person's name, posts, photos,
  requests and notices, then the account itself.
- Old data is cleaned up automatically: events 30 days after they end, food posts 1 day
  after they expire, notifications after 14 days.

## Looking after it

- Reported items are in `/admin` > Reports. Three reports hide a post. Two hide a photo.
  Nothing screens photos before they appear.
- Limits are per account: 5 posts an hour, 10 photos an hour, 3 food posts running at once,
  20 requests an hour.
- A pickup spot is only returned to the person who posted and the one person they approved.
- Notifications show in the bell while the app is open (checked every 20 seconds).
  There are no push notifications or emails yet.
- Food posts disappear after 1, 3, 6, 12 or 24 hours (the poster chooses).
