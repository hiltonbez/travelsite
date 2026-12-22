# TribeTravel SEO Agent: user guide

*Version 3 Nov 2026 (phase 1 + phase 2). For Hilton, to learn it and to test it.*

---

## Contents

1. [What the SEO Agent does](#1-what-the-seo-agent-does)
2. [Who can use it and where to find it](#2-who-can-use-it-and-where-to-find-it)
3. [The SEO screen, top to bottom](#3-the-seo-screen-top-to-bottom)
4. [The to-do list and its buttons](#4-the-to-do-list-and-its-buttons)
5. [Settings](#5-settings)
6. [Trip and destination pages on the website](#6-trip-and-destination-pages-on-the-website)
7. [Google Business Profile](#7-google-business-profile)
8. [Test scripts (tick as you go)](#8-test-scripts)
9. [Admin › SEO agent (platform admins only)](#9-admin--seo-agent)
10. [Messages you might see and what they mean](#10-messages-you-might-see-and-what-they-mean)
11. [Quick reference](#11-quick-reference)

---

## 1. What the SEO Agent does

Think of it as a staff member who looks after the agency's Google presence. On every check it:

1. **Reads the agency's website** the way Google does: the home page, robots.txt, the sitemap and up to 25 of the site's own pages.
2. **Looks for problems**: a missing or bad page title, a missing description, more than one main heading, slow pages, broken pages, no sitemap, thin trip descriptions, and so on.
3. **Asks Google** (if connected) how many people saw and clicked the site, which searches found it, where it ranks, and how fast it is on a phone.
4. **Reads the Google Business Profile** (once Google approves us): times shown, calls, website clicks, directions, rating and unanswered reviews.
5. **Gives a score out of 100** and a **to-do list**, sorted into three kinds:
   - **Fix now**: the agent can fix it with one click (only on websites we host).
   - **Draft for approval**: the agent writes something (a description, a review reply, a Google post, a blog post). The agency checks and edits it, then presses the button.
   - **Needs you**: something only a person can do (e.g. add photos, get reviews).

> **Nothing goes public without a person pressing a button.** The agent never publishes a blog post, never replies to a review and never posts to Google by itself.

---

## 2. Who can use it and where to find it

| Who | Where | What they see |
|---|---|---|
| An agency with the **SEO Agent** add-on (or an owner grant, or a demo agency) | Left menu › **SEO** | Their own score, to-do list and settings |
| Platform admins (you) | **Admin › SEO agent** | Every agency using the agent, their scores, Run now, the Google connection |

To give an agency the agent for testing: Admin › the agency › extra modules › tick **seo_agent**. Demo agencies (like Sun-Set Travel) have it already.

Each agency gets **8 checks a month** (scheduled ones and "Check now" presses together).

---

## 3. The SEO screen, top to bottom

**Top right buttons**

| Button | What it does |
|---|---|
| 🔎 **Check now** | Starts a check straight away. Takes a minute or two. The page updates by itself when it's done. Greyed out while a check is running. Hover to see how many checks are left this month. |
| ✉️ **Email me the report** | Emails the latest report to you. |

**First time only: "Start here" box.** It says: set the website address and searches under Settings, then press Check now.

**While a check runs:** a box says *"The SEO Agent is checking … It reads every page, then asks Google."*

**After a check, five score cards:**

| Card | What it shows | If it shows "–" |
|---|---|---|
| **SEO score** | 0–100. Green 80+, orange 55–79, red under 55. Shows the last score too. | No check yet |
| **Pages checked** | How many pages the agent read, and when | – |
| **Google clicks (28 days)** | Clicks from Google, times shown, average position | Search Console not connected (see set-up 3B) |
| **Speed on a phone** | Google's mobile speed score and when the main picture appears | PageSpeed not connected, or Google was busy |
| **Google profile (28 days)** | Times shown in Search and Maps, calls, website clicks, ★ rating | Google Business Profile not connected yet |

**"The agent says:"** a short summary written by the AI about this check.

**Lower down:**

- **Your SEO to-do list** (section 4).
- **Google searches you're found for**: the top searches from Search Console.
- **Where you rank (Google South Africa)**: position for each search you listed in Settings (needs DataForSEO).
- **Pages the agent read**: every page address it checked. A red "error" chip means that page is broken.
- **⚙️ Settings** (section 5).

---

## 4. The to-do list and its buttons

Tasks are grouped under **Fix now**, **Draft for approval** and **Needs you**. Each shows how important it is and why.

**Buttons you'll see on a task** (hover any button for a tip):

| Button | On which tasks | What happens |
|---|---|---|
| **Apply** | A new home page title or description | Edit the suggestion in the box first if you like. Apply saves it and republishes the website (about 2 minutes). |
| **Fix it** | Sitemap / Google business info | Republishes the website with the fix. |
| ✍️ **Write it** | A trip description, review reply or Google post | The agent writes a draft into the box. Nothing is sent. |
| ↻ **Rewrite** | Same, once a draft exists | Throws the draft away and writes a new one. |
| **Save to the special** | "Write a fuller description for …" | Saves the box's text as the special's description and republishes the website. |
| **Post reply** | "Reply to … 's review" | Posts the reply under the review on Google. **Public.** |
| **Post to Google** | "Post … to Google" | Posts the special on the Google profile with a photo and a "Learn more" button to its trip page. **Public.** |
| ✍️ **Draft it** | A blog post idea | Writes a draft blog post in **Marketing › Blog**. Not published. |
| ✓ **Done** | Any | You've done it yourself. The next check confirms it; if the problem is still there, the task comes back. |
| **Dismiss** | Any | Not needed. **The agent won't suggest it again.** |

**Done and dismissed** (at the bottom of the list, click to open): every closed task, with a **Reopen** button.

**How tasks close by themselves:** if a later check no longer finds the problem, its task closes with "no longer finds". A review that already has a reply, or a special already posted to Google, is never suggested again.

---

## 5. Settings

Click **⚙️ Settings** near the bottom of the SEO screen. Press **Save settings** when done.

| Field | What to put in |
|---|---|
| **Website address** | Leave empty to use the website from Website settings. Or type the full address, e.g. `https://www.sunsettravel.co.za`. |
| **Your area** | The town or region the agency serves, e.g. `Pretoria`. Filled in once from the agency's address; change it if it's wrong. |
| **Searches you want to be found for** | Filled in once from the area and specials; edit freely. One per line, up to 10 are ranked. What travellers type, e.g. `Mauritius holiday packages`, `travel agent Pretoria`. Click an **Ideas** link to add a suggestion. |
| **Search Console property** | Leave empty for a website we host: the agent sets this up by itself over two checks and shows its progress here. For a site we don't host, type it as Search Console names it: `sc-domain:yoursite.co.za` or `https://www.yoursite.co.za/`. |
| **Google Business Profile** (text) | Says whether the profile is linked, or tells the agency which email to add as Manager. |
| **Google Business Profile link** | The profile's share link (`https://g.page/...`). Tells Google the website and profile belong together. |
| **Check** | Every week / Every month / Only when I press Check now. |
| **Email me a report after each check** | Tick to get a short email after each scheduled check. |
| **Your website's title in Google** | The blue link in Google. Empty = the agency's name. |
| **Your website's description in Google** | The two lines under the link. |

> A new title or description in Settings only goes live when the website is published (Website › **Publish my website**). Pressing **Apply** on a task does that for you.

---

## 6. Trip and destination pages on the website

**New in phase 2.** Before, an agency website was one page, so Google could only find it for a few searches. Now every special and every destination gets its own page that Google can show.

**What gets made** (when the website is published):

| Page | Address | What's on it |
|---|---|---|
| A **trip page** for every live special | `/trips/<name-of-special>`, e.g. `/trips/mauritius-easter-escape` | Photo(s), price, nights, travel dates, description, what's included / not included, **Get a quote** button, other trips to the same place |
| A **destination page** for every destination with specials | `/destinations/<place>`, e.g. `/destinations/mauritius` | A description of the place and all the agency's specials there |

**Behind the scenes, each page has:**

- its own **title** and **description** for Google,
- a **canonical** link (tells Google the page's one true address),
- **structured data** (hidden facts Google reads: a TouristTrip with the price in rand and the valid-until date, or a TouristDestination),
- a **link preview** (picture and text when shared on WhatsApp or Facebook).

**The sitemap** (`/sitemap.xml`) now lists every trip and destination page, so Google finds them.

**On the home page,** the trip cards now link to their trip page (before, they went straight to the quote form).

**Where the words come from:**

- **Trip page:** from the special in Tribe (Website › Specials).
- **Destination page:** the agent writes a short description of each destination with AI (up to 6 new ones per check). One description is shared by every agency.

**Thin specials:** if a special's description is **under 40 words**, the agent adds a task: *"Write a fuller description for …"*. Press **Write it**: the AI writes 80–150 words using only the special's own facts (it doesn't invent prices or hotels). Check it, edit it, press **Save to the special**.

> The pages are only made when the website is **published**. Add or change a special, then publish.

---

## 7. Google Business Profile

*Built and tested against a fake Google. It starts working once Google approves our project (see SEO-SETUP-TODO.txt, part 5).*

**How it's connected:**

1. One Google account (ours) is signed in once at **Admin › SEO agent › Connect Google account**.
2. Each agency adds that account as a **Manager** on its own Business Profile.
3. The agent links the profile by itself: the one whose website is the agency's site, else the one with the agency's exact name. If two match, you pick in Admin.

**What the agent then does on each check:**

| What | Where it shows | What the agency does |
|---|---|---|
| **Stats** for the last 28 days: times shown in Search and Maps, calls, website clicks, direction requests, ★ rating and number of reviews | The "Google profile (28 days)" card and the report email | Nothing; just read it |
| **Reviews without a reply** (up to 10) become tasks "Reply to …'s review". Reviews with 1–3 stars are marked important. | To-do list › Draft for approval | **Write it** › edit › **Post reply** |
| **New specials** become tasks "Post … to Google" (3 open at most) | To-do list › Draft for approval | **Write it** › edit › **Post to Google** |

> Google shows its stats about 3 days late, so the 28 days end 3 days ago.

---

## 8. Test scripts

Do these in order. Each test says what to do and what you should see. Tick ✅ or write what went wrong.

**Before you start:** do SEO-SETUP-TODO.txt parts 1 and 2 (phase 2 deployed, three specials added to the demo agency, website published). Log in to Tribe as the **Sun-Set Travel** demo agency.

### Test 1: The SEO screen opens

1. Left menu › **SEO**.

**You should see:** the "🔎 SEO Agent" page with **Check now** and **Email me the report**. If it was never run: the "Start here" box.

- [ ] Pass

### Test 2: Settings save

1. Open **⚙️ Settings**.
2. Your area: `Pretoria`.
3. Searches, one per line: `Mauritius holiday packages`, `Zanzibar holidays`, `travel agent Pretoria`.
4. Check: **Every week**. Tick **Email me a report after each check**.
5. Press **Save settings**.

**You should see:** a "saved" message; when you reopen Settings, everything is still there.

- [ ] Pass

### Test 3: Run a check

1. Press **🔎 Check now**.
2. Wait 1–2 minutes; don't press it again.

**You should see:**

- the "checking…" box, then the page refreshes by itself;
- five score cards with an SEO score;
- "The agent says:" with a short summary;
- a to-do list;
- **Pages the agent read** listing the home page **and the /trips/… and /destinations/… pages**.
- Cards for services you haven't set up show "–" with a reason. That's correct.

- [ ] Pass   Score: ____ / 100

### Test 4: The thin special gets a task

1. In the to-do list, under **Draft for approval**, find *"Write a fuller description for Le Morne beach week"* (the special with the short description).
2. Check there is **no** such task for "Mauritius Easter escape" (it has a long description).

- [ ] Pass

### Test 5: Write, edit and save a description

1. On the Le Morne task, press **✍️ Write it**.
2. **You should see:** the page jumps back to the task; a box with an 80–150 word description using only facts from the special. The button now says **↻ Rewrite**.
3. Change a few words in the box.
4. Press **Save to the special**.
5. Go to **Website › Specials** › Le Morne beach week.

**You should see:** the description is your edited text. The task has moved to **Done and dismissed**. The website republishes by itself (wait about 2 minutes).

- [ ] Pass

### Test 6: Rewrite

1. Find another draft task (or reopen the Le Morne one from **Done and dismissed › Reopen**) and press **Write it**, then **↻ Rewrite**.

**You should see:** a different draft each time.

- [ ] Pass

### Test 7: Dismiss is permanent

1. Pick any task you don't care about and press **Dismiss**.
2. Press **Check now** again and wait.

**You should see:** the dismissed task does **not** come back as an open task. It stays under **Done and dismissed**.

- [ ] Pass

### Test 8: Apply a new title (only on a website we host)

1. If there's a **Fix now** task for the home page title or description, edit the suggestion in its box and press **Apply**.
2. Wait about 2 minutes, then open https://webdev.aifundi.io and look at the browser tab's name.

**You should see:** your new title on the tab.

- [ ] Pass   - [ ] No such task this time (that's fine)

### Test 9: The trip page

Open https://webdev.aifundi.io/trips/mauritius-easter-escape

**You should see:** the photo, price ("7 nights from R…"), travel dates, the description, what's included and not included, a **Get a quote** button and, below, the other Mauritius trip (Le Morne beach week).

- [ ] Pass

Then check what Google sees:

1. Right-click the page › **View page source**.
2. Press Ctrl+F and search for each of these:

| Search for | You should find |
|---|---|
| `<title>` | `Mauritius Easter escape \| Sun-Set Travel` |
| `name="description"` | A sentence about the trip |
| `rel="canonical"` | `https://webdev.aifundi.io/trips/mauritius-easter-escape` |
| `TouristTrip` | The trip's structured data with `"priceCurrency":"ZAR"` |
| `og:image` | A full picture address starting `https://` |

- [ ] Pass

### Test 10: The destination page

Open https://webdev.aifundi.io/destinations/mauritius

**You should see:** a short description of Mauritius (it may be one plain sentence until the agent has written the AI description on a check) and both Mauritius specials as cards. Clicking a card opens its trip page.

- [ ] Pass

### Test 11: Home page cards link to trip pages

1. Open https://webdev.aifundi.io and scroll to the trips.
2. Click a trip card.

**You should see:** it opens that trip's `/trips/…` page (not the quote form).

- [ ] Pass

### Test 12: The sitemap

Open https://webdev.aifundi.io/sitemap.xml

**You should see:** a list of addresses including all three `/trips/…` pages and `/destinations/mauritius` and `/destinations/zanzibar`.

- [ ] Pass

### Test 13: A page that doesn't exist

Open https://webdev.aifundi.io/trips/does-not-exist

**You should see:** a "page not found" page, not an empty trip.

- [ ] Pass

### Test 14: Google's own check of the structured data

1. Go to https://validator.schema.org
2. Paste `https://webdev.aifundi.io/trips/mauritius-easter-escape` › **Run test**.

**You should see:** a **TouristTrip** (with an Offer) and no red errors.

- [ ] Pass

### Test 15: A special that's switched off disappears

1. In Tribe, switch off "Zanzibar in winter" › Save › **Publish my website** › wait 2 minutes.
2. Open https://webdev.aifundi.io/trips/zanzibar-in-winter

**You should see:** "page not found". The Zanzibar destination page is gone too, and the sitemap no longer lists them.
3. Switch it back on and publish again.

- [ ] Pass

### Test 16: Phone view

Open a trip page on your phone (or make the browser window narrow).

**You should see:** everything readable, no sideways scrolling, the Get a quote button easy to press.

- [ ] Pass

### Test 17: The report email

1. Press **✉️ Email me the report**.

**You should see:** an email with the score, the top tasks and (once connected) a Google profile line.

- [ ] Pass

### Test 18: Monthly limit

Hover over **Check now**.

**You should see:** "… of 8 checks used this month".

- [ ] Pass

### Test 19: Admin › SEO agent

Log in as a platform admin › **Admin › SEO agent**.

**You should see:** the "Connected" line (AI, Search Console, Rankings, Speed key with ✓ or ✗), the Google Business Profile line, and a row for Sun-Set Travel with its score, open tasks and **Run now**.

- [ ] Pass

### Test 19b: Automatic set-up on a new agency

1. Pick an agency we host that has never been checked (or a new test one with **site_service** and **seo_agent**, an address and specials).
2. Open its **SEO** screen, then ⚙️ Settings.

**You should see:** Your area and Searches already filled in.

3. With Search Console connected (3B), press **Check now**, wait for the website to republish (about 2 minutes), then press **Check now** again.

**You should see:** after the first check, a note about Google's ownership tag. After the second, "Search Console property" holds the site's address and the Google clicks card has no error.

- [ ] Pass

### Tests 20–23: once each service is connected

| # | After you set up… | Do | You should see |
|---|---|---|---|
| 20 | Search Console (set-up 3B) | Check now | "Google clicks (28 days)" shows a number; "Google searches you're found for" has a list |
| 21 | DataForSEO (3C) | Check now | "Where you rank" shows a position (or "not in top 100") per search; Admin shows this month's spend |
| 22 | PageSpeed (3D) | Check now | "Speed on a phone" shows a score out of 100 |
| 23 | Daily cron (3A) | Wait a day (schedule set to Every week, last check over a week ago) | A new check appears by itself and the report email arrives |

- [ ] 20  - [ ] 21  - [ ] 22  - [ ] 23

### Tests 24–28: Google Business Profile (after Google approves)

| # | Do | You should see |
|---|---|---|
| 24 | Admin › SEO agent › **Connect Google account**, sign in | "Google Business Profile: ✓ your-email" and a **Google profile** column |
| 25 | Add our account as Manager on a profile whose website is the agency's, then open Admin › SEO agent (it links by itself) › **Run now** | The agency's "Google profile (28 days)" card shows numbers and ★ rating |
| 26 | Have a friend leave a test review on the profile, then Check now | A task "Reply to …'s review" with the review text |
| 27 | **Write it** › edit › **Post reply** | The reply appears under the review on Google Maps; the task moves to Done; the next check doesn't bring it back |
| 28 | On a "Post … to Google" task: **Write it** › **Post to Google** | A post on the profile with the photo and a "Learn more" button that opens the trip page |

- [ ] 24  - [ ] 25  - [ ] 26  - [ ] 27  - [ ] 28

> To test without a real agency, use TribeTravel's or aifundi's own Business Profile, and delete the test post on Google afterwards.

---

## 9. Admin › SEO agent

*For platform admins only.* It exists because some things can't be done by an agency:

- **The "Connected" line** shows which services Tribe has keys for. A ✗ shows the exact Coolify variable that's missing.
- **The Search Console robot's email**: every agency's Search Console must add it as a user.
- **Google Business Profile**: **Connect Google account** / **Disconnect**, and the redirect address to give Google.
- **One row per agency**: website, score, open tasks (Fix now / Drafts / Needs them), Google clicks, last check, the agency's Google profile picker, and **Run now** (counts toward that agency's 8 checks). **Edit** under the website sets the site the agent checks and its Search Console property, without logging in as the agency.
- **Rankings spend this month** in US$, so DataForSEO costs don't surprise you.

---

## 10. Messages you might see and what they mean

| Message | What it means | What to do |
|---|---|---|
| "Google's ownership tag is being added to your website…" | The agent is setting Search Console up. Normal on the first check. | Wait for the site to republish, then Check now |
| "Google can't see its ownership tag on your website yet…" | The website hasn't republished with the tag | Website › Publish my website, then Check now |
| "…the Site Verification API isn't switched on…" | The API is off in Google Cloud | Set-up 3B.2 |
| "Search Console not connected" | No `GOOGLE_SEO_SERVICE_ACCOUNT_JSON` in Coolify, or no property in Settings | Set-up 3B |
| Search Console error about permission | The robot's email isn't a user on that property | Add it in Search Console › Settings › Users and permissions |
| Speed card "–" with Google busy / 429 | No PageSpeed key, so Google limits us | Set-up 3D |
| "Google Business Profile isn't connected on the platform yet." | Nobody has pressed Connect Google account | Set-up 5C |
| "No Google Business Profile picked for this agency yet." | The agency hasn't added our account as Manager, or two profiles matched | Set-up 5D.1, or pick it in Admin › SEO agent |
| "Google hasn't switched the Business Profile API on for the platform yet." | Not approved yet, or the APIs aren't enabled | Wait for Google's email; set-up 5B.1 |
| "The platform's Google account can't see this profile. Add it as a Manager on the profile." | The agency didn't add our account as Manager | Set-up 5D.1 |
| "Google's sign-in has expired. Connect the Google account again…" | The Google sign-in was revoked, or the consent screen is in "Testing" (7-day limit) | Set-up 5B.4, then Connect again |
| "Google didn't give a lasting sign-in…" | Google remembered an older sign-in | In the Google account › Security › Third-party access, remove TribeTravel, then Connect again |
| "That sign-in did not match this browser session." | The sign-in took too long or was started in another tab | Press Connect Google account again |
| "The last check didn't finish." | Usually the website was down or very slow | Open the website; try Check now again later |
| No trip pages on the website | The website wasn't published after adding specials, or the specials are switched off | Website › Publish my website |

---

## 11. Quick reference

| I want to… | Go to |
|---|---|
| Check a website now | SEO › **Check now** |
| Change the searches to rank for | SEO › ⚙️ Settings |
| Fix a thin trip description | SEO › to-do › **Write it** › **Save to the special** |
| Reply to a Google review | SEO › to-do › "Reply to…" › **Write it** › **Post reply** |
| Post a special on Google | SEO › to-do › "Post … to Google" › **Write it** › **Post to Google** |
| Bring back a dismissed task | SEO › Done and dismissed › **Reopen** |
| Put changes live on the website | Website › **Publish my website** |
| See every agency's SEO | Admin › SEO agent |
| Connect Google Business Profile | Admin › SEO agent › **Connect Google account** |
| Set up the keys | SEO-SETUP-TODO.txt (this folder) |
