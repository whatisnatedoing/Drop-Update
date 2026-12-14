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
3. Copy `.env.example` to `.env.local` and fill in the Project URL and the **secret** key.
4. Restart `npm run dev`. The practice mode line should be gone.

The secret key is only used on the server. Never give it a `NEXT_PUBLIC_` name and
never commit `.env.local`.

If you ran the database script from the earlier HTML version, run this one too.
It upgrades the database and closes direct browser access, so the old HTML page
stops working.

## Put it online (Vercel)

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository.
3. Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` under Environment Variables.
4. Deploy, then post from one phone and check it on another.

Without those two variables a deployed site cannot keep posts.

## Where things are

| Folder | What is inside |
| --- | --- |
| `app/` | The page, styles and API routes |
| `components/` | Event cards, the posting form and photo screens |
| `lib/store/` | Database code (`supabase.ts`) and practice mode (`memory.ts`) |
| `lib/validate.ts` | Server-side checks on every new post |
| `supabase/setup.sql` | Tables, rules and limits |

## Looking after it

- Delete a fake post: Supabase > Table Editor > `updates`.
- Delete a bad photo: remove its row in `photos` and its file in Storage > `photos`.
- Three reports hide a post. Two reports hide a photo. Nothing screens photos before they appear.
- There is no login. Limits are per browser, so clearing cookies gets round them.
  Add phone login or a captcha if spam starts.
# Drop-Update
# Drop-Update
