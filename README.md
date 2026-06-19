# The Expectation Management Coach
### A free AI tool built on Gilbert Chihwayi's "The Power of Expectation Management"

This is a complete, ready-to-deploy web application: a chat coach grounded entirely in
the EMPOWER Framework™, the EXPECT Model™, and the 31 Expectation Management Formulas
from your book. It is designed as a free promotional tool — visitors get genuine value,
and the coach naturally points toward the book, workshops, and DE4ED training where it
makes sense, without ever being pushy.

---

## What's in this folder

```
expectation_coach_full/
├── index.html        ← the page visitors see (landing page + chat)
├── chat.js            ← frontend logic (talks to YOUR backend, never to Anthropic directly)
├── api/
│   └── chat.js         ← secure backend — holds your API key, talks to Claude
├── vercel.json        ← deployment configuration
├── package.json
└── README.md           ← this file
```

**Why the split matters:** `chat.js` (frontend) never touches your API key. It only
talks to `api/chat.js` (backend), which lives on the server and is the only place your
key is ever used. If you skip the backend and call Anthropic directly from the browser,
anyone could open developer tools and steal your key. This setup avoids that completely.

---

## Step 1 — Get an Anthropic API key

1. Go to **https://console.anthropic.com**
2. Create an account (or sign in)
3. Go to **API Keys** and create a new key
4. Copy it somewhere safe — you'll paste it into Vercel in Step 3, never into any file

You will be billed by Anthropic based on usage. For a tool like this, typical
conversations cost a few cents each — very low risk for a promotional tool.

---

## Step 2 — Create a free Vercel account

1. Go to **https://vercel.com** and sign up (you can use your GitHub, GitLab, or email)
2. Vercel's free "Hobby" plan is enough for this tool

---

## Step 3 — Deploy

**Option A — Easiest, no coding tools needed:**

1. Create a free GitHub account if you don't have one: **https://github.com**
2. Create a new repository (e.g. `expectation-coach`)
3. Upload all the files in this folder to that repository (GitHub's website lets you
   drag and drop files directly — look for "Add file" → "Upload files")
4. Go back to Vercel, click **Add New → Project**
5. Connect your GitHub account and select the repository you just created
6. Before clicking Deploy, click **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: *(paste the API key from Step 1)*
7. Click **Deploy**

Within about a minute, Vercel will give you a live URL like
`https://expectation-coach.vercel.app` — that is your tool, live on the internet.

**Option B — If you're comfortable with a command line:**

```bash
npm install -g vercel
cd expectation_coach_full
vercel
# follow the prompts, then add your API key when asked
# or run: vercel env add ANTHROPIC_API_KEY
vercel --prod
```

---

## Step 4 — Connect your own domain (optional but recommended)

Once deployed, in the Vercel dashboard go to your project → **Settings → Domains** and
add something like `coach.yourbookdomain.com` or `expectationcoach.com`. Vercel will
show you the DNS records to add at your domain registrar. This makes the tool feel like
a proper extension of your brand rather than a generic `.vercel.app` link.

---

## Step 5 — Test it

Open your live URL and have a real conversation. Try:
- "I'm waiting on a payment that's overdue"
- "Explain the EMPOWER Framework"
- "I prayed for something and it hasn't materialised"

Confirm the tone feels right, the book is mentioned naturally (not pushy), and the
EMPOWER Framework™ and EXPECT Model™ are referenced correctly.

---

## Customising the system prompt

All of the coach's personality, knowledge, and guardrails live in one place:
`api/chat.js`, inside the `SYSTEM_PROMPT` constant near the top of the file.

You can edit this directly to:
- Add more detail about specific chapters or formulas
- Adjust how often it mentions the book
- Add new safety guardrails
- Update your bio or business details as they change

After editing, just re-deploy (`vercel --prod` or push to GitHub if using Option A —
Vercel redeploys automatically on every push).

---

## Cost control

The backend already includes:
- **Rate limiting** — 12 messages per minute per visitor, to prevent abuse
- **Message length caps** — each message is capped at 4,000 characters
- **Conversation length caps** — only the last 24 messages are sent to the API per request

If usage grows significantly and cost becomes a concern, the simplest next step is
adding a daily spending cap inside your Anthropic Console under **Billing**.

---

## Safety notes already built in

The coach is explicitly instructed to:
- Never give financial, legal, or medical advice — it redirects to qualified professionals
- Respond with care and redirect to appropriate help if someone describes a crisis
  (severe distress, self-harm, abuse, medical emergency)
- Stay within the scope of expectation management, faith, business and personal growth
- Never invent content inconsistent with the actual book

These are not optional toggles — they are written directly into the system prompt in
`api/chat.js` and apply to every conversation.

---

## Questions or changes

If you want to:
- Add the EMPOWER Framework™ or EXPECT Model™ diagrams visually inside the chat
- Connect this to an email capture form (to build a mailing list of visitors)
- Add analytics to see how many people use it and what they ask
- Translate it into another language

All of these are straightforward additions to the existing files — just describe what
you want and the relevant file can be updated.

---

*"Expect wisely. Wait faithfully. Manage responsibly."*
— Gilbert Chihwayi · Live Forward. Arrive Proud.
