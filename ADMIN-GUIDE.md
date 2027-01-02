# marketerr admin guide

Open `/admin` on your site (for example `https://marketerr.divinegamingblogspot.workers.dev/admin`) and sign in with the admin email.

## What you can do
- **Dashboard**: views today / 7 / 30 days, a 14-day chart, top pages, referrers, devices, newest enquiries.
- **Leads**: every enquiry from Start a project. Set status (new / contacted / won / lost / spam), add private notes, reply by email, search, delete.
- **Site content**: announcement bar, availability line, Book-a-call button, social links, and the home-page featured card. Changes appear on the public site within about 5 minutes (browsers cache for that long).
- **Testimonials** and **Updates**: add, edit, publish or hide, reorder, pin. Only publish real feedback with permission.
- **Media**: upload images (5 MB max) and copy their links.
- **Account**: optional password so you do not need an email link each time.

## How it is secured
- The site only holds the public Supabase key. All admin powers come from your login plus Row Level Security (`public.is_admin()` checks the `admins` table).
- To add or remove an admin, run in the Supabase SQL Editor: `insert into public.admins(email) values ('new@example.com');` or `delete from public.admins where email='old@example.com';`
- `/admin` is noindex, not in the sitemap, and sent with `no-store`.

## What stays in code
Blog posts, case studies and most page text stay as static files on purpose (fast, good for SEO). Changing them means editing the HTML in the repo.

## Email alerts for new enquiries
A database trigger calls the `lead-alert` Edge Function, which emails demonicspirit888@gmail.com through Resend. It needs the `RESEND_API_KEY` secret. Until it is set, enquiries are still saved and visible in /admin.

## v2 additions
- **Leads board:** drag cards between New / Contacted / Proposal / Won / Lost, or use List view (default on phones). Each lead has deal value, follow-up date, notes, lead source and one-click reply templates. "Convert to client" creates a client and marks the lead won.
- **Clients:** contacts, project, status, private notes and invoices (draft / sent / paid / overdue) with totals in INR, EUR, USD, GBP or AED.
- **Site content:** pricing packages and FAQ for the Studio page (FAQ also adds FAQ schema), reply templates, WhatsApp floating button.
- **Dashboard:** open pipeline, follow-ups due, invoices outstanding. Light/dark Theme toggle.
- Lead source records the website or campaign a visitor came from, kept in the visitor's tab and sent only if they submit an enquiry.

## Blog posts (new)

1. **One-time set-up:** open Supabase > SQL Editor, paste the contents of `supabase/blog-posts.sql` and press Run. It is safe to run twice.
2. In `/admin` open the **Blog** tab > **Add post**. Fill in the title, page address, summary (this is the Google description) and the article, tick **Published** and Save.
3. The post appears on the Blog page and at `/post?s=your-address`.
4. Article formatting: blank line = new paragraph, `## ` = heading, `### ` = small heading, `- ` = bullet list, `1. ` = numbered list, `**bold**`, `[text](https://link)`.

Note on SEO: posts written in the admin are loaded by the browser after the page opens. Google can read these, but they are slower to index than the fixed pages in the `blog/` folder and are not listed in `sitemap.xml` automatically. For your most important articles, ask to have them turned into fixed pages.

## Cost estimator prices (new)

`/admin` > **Site content** > **Cost estimator prices**: edit each service's lowest and highest price, the add-ons and the rush percentage. The public `/quote-estimator` page uses these numbers.

## 3D elements (new)
Admin → Website → **3D elements** lets you put 3D pieces on any page and take them off again.
1. Pick a page (or "Every page" / a group such as "All blog articles").
2. Choose from the library of 34 advanced, multi-part 3D models (search or filter by category). Hover a card to see it move, press **Add**.
3. Under "On this page now" set the placement (banner, bottom-left or bottom-right corner) and size, or **Remove** it.
4. Press **Save changes**. Live pages pick it up within a few minutes.

The "Built-in 3D already on the site" box switches the DNA helix, gimbal machine, project cube and career orbit on or off site-wide. The six 3D buttons on Home are the site menu; hide them under Site design > Home sections.

Speed: pages with no element added download none of the 3D code. Elements use only GPU-friendly transforms, stop moving when scrolled out of view, are static for visitors who prefer reduced motion, and are limited to 6 per page (3 on phones). No database change was needed: the choices are stored in the existing `site_settings` table under the key `three_d`.

## Added in December 2026

- **Weekly summary** (Overview): visits, enquiries, wins, follow-ups due, calls and unpaid invoices for the last 7 days. Copy it or email it to yourself.
- **Leads board**: drag cards between columns on a computer, or use the "Move to..." menu on each card on a phone.
- **3D elements**: "Preview on the real page" opens the live page with your current (even unsaved) choices. The library has 34 models.
- **Account > Restore from a backup**: pick a backup file. You see what is in it first. Content tables are restored as in the file; enquiries, calls, clients and invoices are only added if missing. Nothing is deleted.
- **Site content > Availability line**: tick the badge option to show a small green "available" badge on the main pages.
- **Testimonials**: "Ask a real client for feedback" gives a link and a ready message. Their answer arrives in Leads as "Testimonial submission". Open it and press "Save as testimonial draft". It stays unpublished until you publish it.
- **Case studies, before/after slider**: on its own line in the case study text write `[before-after] https://before-image | https://after-image | optional caption`. Images must be https links (upload them in Media first).
- **Blog**: long articles get a reading-progress bar, an "In this article" list (3 or more `##` headings) and related articles picked by category and tags.

## 3D elements: one dedicated page
- 3D pieces now live on a single page: /3d-elements. No other page can show them.
- In Admin -> 3D elements, add, remove, resize (Small / Medium / Large / Huge) and reorder pieces for that page. Every change saves automatically.
- "Preview" shows your choices on the real page before visitors see them; "Open the live page" opens it.
- The page is in the sitemap but not in the main menu. Link to it wherever you want.


## Members and one-time-code sign-in

- **Sign in:** the admin page asks for your email or mobile number, sends a one-time code, and you type it in. There is no password. (The email also contains a link that works.) Phone codes work only after an SMS service is connected in Supabase (Authentication > Providers > Phone).
- **Make emails show the code:** in Supabase > Authentication > Email Templates, edit the "Magic link" template and add `Your code is {{ .Token }}` to the body. Until then the email contains only the link.
- **Members tab (owner only):** Add member = name, email, optional mobile (with country code) and the sections they can open. Presets: Everything, Content editor, Sales inbox. You can change sections, block or unblock a member, or remove them at any time.
- **Permissions are enforced in the database:** a hidden section cannot be read or changed by that member even through the API. The owner row always has full access and cannot be edited or removed from the Members tab.
- **Technical:** edge function `admin-members` (owner only, uses the service role); SQL notes in `supabase/members.sql`.

## Site design (templates, fonts, colours)
Admin > Website > Site design. Everything shows in the live preview first; visitors see it only after **Publish to website**. Undo and Redo work until you leave the page. Choose **Original** and publish to go back to the old design.
- **Templates:** 26 whole-site looks, and "Surprise me" for a random mix. One part of the site can have its own template.
- **Colours and text, Boxes, Layout, Header and buttons, Effects:** box styles and shapes, sliders for sizes, how boxes sit together, sections, header, backgrounds, scroll effects, seasonal effects with dates, pointer.
- **Home box:** what stands on the right side of Home: the Hire me box, one of the 34 models, a slideshow, Helix, Aiko, skill sphere, 3D card, terminal, game scenes, numbers, website check, clock, photo, video, own text, a mix, or nothing. Frame, size, height, side, caption, button and phone behaviour can be set.
- **Home sections:** hide or move parts of Home.
- **My looks:** keep up to 12 looks and use them again; copy a look as text.
Code: `site-look.js` (options, templates, sliders), `site-look.css` and `src/css/look-plus.css` (styles; run `python3 scripts/build_look_css.py` after a change), `home-box.js` (the box), `look-fx.js` (effects), `admin-design.js` (admin screen). All of it is saved in `site_settings`, key `site_design`.

## Aiko's Quest: the Moonwell update (25 December 2026)
Nothing was taken out of the game. The new parts live in `src/games/plus/`.

**One step is still open.** Friend codes need two new tables. Run `supabase/friend-codes.sql` once in Supabase (SQL editor). Until then the game hides that section, and chapters 25 to 34 plus fishing, cooking, gliding, camps, events and festivals are not counted in Player stats.

What you can change in Admin > Games > Aiko's Quest:
- **World > Exploring**: world events on or off, seconds between them, pay for camps, events, trials and digging, what Tobin the trader spends per day, Voyage log rewards, and the health of camp enemies.
- **World > World bosses**: the Tide Moth of the Moonwell Isles is in the list.
- **Menu and art**: the two new pages, Voyage log and Field notes, can be renamed, moved or hidden.
- **Player stats**: shows 44 chapters, wishes and the new activities.

What players set for themselves (Menu > Settings > Comfort): Easy, Normal or Hard, text size, element names, strong contrast, calm effects, low data mode.

After changing the game: `sh scripts/build_world3d.sh`, then `python3 scripts/bust_cache.py`. Extra steps for some changes:
- Story text: `node scripts/build_story.mjs` first (the lines for "Watch again").
- A character model: `node scripts/lite_models.mjs` first (the light files for low data mode).
- Items, fish or dishes in `src/games/plus/data.js`: `python3 scripts/build_quest_pages.py` (the three public guide pages use the same numbers).

## Aiko's Quest: new in the December 24 update
Admin > Games > **Aiko's Quest**:
- **Economy:** weapon wish odds, daily limits on repeatable pay (Dungeon Raider and challenge bosses), essence, artifact bag size and the Stardust shop.
- **Events:** timed bonuses between two dates or every weekend: more Stardust, more domain rewards, cheaper resin. Press **Save changes**; players get an event the next time they open the game.
- **Gifts and codes:** create gift codes with a limit and an end date, or send a present to one player or to everyone. These save at once, no Save button needed.
- **Player stats:** how many players reach each chapter and level, how long visits last and which modes get played. The counts are anonymous.

Database pieces: `supabase/game-tools.sql` (migration `game_tools`).

## Site menu
The header menu is one file: `src/nav-menu.json`. After a change run `scripts/bust_cache.py`. The language button at the bottom left is put on every page by `scripts/add_nav_plus.py`.

## Game pages
Every game has its own page, for example `/play/ludo`. Texts live in `scripts/build_quest_pages.py`. After a change run it, then `scripts/bust_cache.py`. A game switched off in admin keeps its page, which then shows the other games.

## Aiko's Quest: hills, movement and the app (28 December 2026)
- **The app opens the game.** From the home screen or the Android app: loading screen (`games/app.js`), then the village as title screen, one tap to play. Loading picture: `images/aiko/load.webp`. Tips: the list `TIPS` in `games/app.js`.
- **Hills** are lists in `src/games/hill.js`: `HILLS` for the island, `FAR_HILLS` for each region (place, radius, height). Everything stands on them by itself.
- **The ground of each map** is one line in the table `GROUNDS` in `src/games/relief.js`: which picture, how fine, how deep.
- **Emotes** (smiley button, G key) are the list `E` in `src/games/plus/emotes.js`: page, sign, name, seconds and the poses. The Flirty page is hidden for players under 18. Names in Hindi and Hinglish: `scripts/quest-lang/u9-emotes.txt`.
- **Sitting**: the benches are the list `BENCHES` in the same file; sofas and chairs at home work by themselves.
- **Mirror**: `src/games/plus/mirror.js`. It is drawn only when Aiko is near, and stays a still picture on the Lite level.
- **Recorded movement**: `games/motion.bin`, made by `scripts/motion/build_motion.py` from the CMU motion-capture database.
- **What Aiko does when left alone** is chosen by a small network: `src/games/plus/instinct.js`, trained by `scripts/motion/train_instinct.py`.
- **Ground, stone and wood pictures** are painted by the graphics card at the start: 1K on phones, 2K, 4K or 8K on computers (`src/games/relief.js`). Players can switch them off under Settings, Picture, Every switch.

## Aiko's Quest: the living village (28 December 2026)
- **What people say to each other and to Aiko**: lists in `src/games/plus/talks.js`. Translations: `scripts/quest-lang/u10-village.txt`. Run `scripts/build_quest_lang.py`, then build the game.
- **How people behave**: `src/games/plus/minds.js`. `CHARACTER` holds walking speed, posture and talkativeness for each of the five temperaments, `ACT` the poses.
- **Village news and what gets built**: `src/games/plus/village.js`, list `BUILDS`. **Small favours**: `src/games/plus/errands.js`.
- **How close somebody is** (Just met to Somebody to lean on) comes from the long memory `save.life.log`: different kinds of moments and different days, see `closeness` in `src/games/life.js`.
- **The house**: `src/games/livein.js` (door, cupboards, drawers, lights, soft seats, small things).
- **Sound**: `src/games/audio.js`. Voices per character are the list `VOICE`.
- **Saved moments and repair**: `src/games/saves.js`. Up to 16 per player, kept in the player's browser. The online save works as before.
- **For testers** (Settings, at the bottom): numbers (F3), bodies and minds (F4), and a ten second self-test.
- **Testing before going live**: `node scripts/quest-tests/run.mjs`, or on GitHub: Actions > Test Aiko's Quest > Run workflow. It only runs when you start it.

## App updates: "Update now" inside both Android apps
Both apps (Gali Monsters and Aiko's Quest) look for a newer version each time they open, and again every three hours while they stay open.
- **What the player sees**: a window with the new version, its size, what is new, and **Update now** or **Later** (quiet for a day). Update now downloads the file with a progress bar and installs it. The first time Android asks the player to switch on "Allow from this source". After that, Android 12 and newer install by themselves; older phones ask for one tap on Update. The app closes for a moment while Android swaps it.
- **How to send out an update**: push to main. A change in `android/` (Aiko), `android-gali/` or `games/gali-monsters/offline/` (Gali Monsters) or `android-common/` (both) builds a new app, puts it on the website and writes `games/<game>/download/version.json`, which the installed apps read. Nothing else to do.
- **What is new**: the lines in `android/update.json` and `android-gali/update.json`. Change them before you push. `min` is the oldest version number that may still play; leave it at 0. With a number there, older apps get no "Later" button.
- **The games themselves** do not wait for an app update. They come live from the website; an open game offers "Update available" within three minutes of a change.
- **The signing key**: Android only accepts an update signed with the same key. Each app's key sits in a draft release, `app-key-gali` and `app-key-aiko`, which only people with write access to the repository can see. Never publish or delete those drafts. Download both files once and keep a copy somewhere private. If a key is missing, the build stops instead of making a new one.
- **Apps from before 2 January 2027** were each signed with a different key, so Android refuses to update them. They tell the player how to move: save the game (file in Gali Monsters, account in Aiko's Quest), remove the old app, install the new one.
- **Saves inside the apps**: each app also writes the saved game into its own folder when it goes to the background and before an update (`keep` and `kept` in `Updater.java`). The browser part of a phone writes its storage only about once a minute, so this keeps the last minute.
- **Test**: Actions > Test the app updates > Run workflow plays a whole update of both apps on Android emulators and keeps pictures of every step. Code: `android-common/java/app/marketerr/Updater.java`, `scripts/apps/`.
- The Play Store version has none of this: Google updates it, and its rules forbid apps from updating themselves.

## Aiko's Quest on the Play Store
The normal build is for direct installs only. For the Play Store:
1. Make a signing key once and keep it safe (without it you cannot update the app): `keytool -genkeypair -v -keystore upload.jks -alias aiko -keyalg RSA -keysize 2048 -validity 10000`
2. Turn it into text: `base64 -w0 upload.jks > key.txt` (on a Mac: `base64 -i upload.jks -o key.txt`).
3. On GitHub: Settings > Secrets and variables > Actions, add `ANDROID_KEYSTORE_B64` (the text in key.txt), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (aiko) and `ANDROID_KEY_PASSWORD`. Never put the key or passwords in the repository or in a chat.
4. Actions > **Build Play Store version (signed)** > Run workflow, then download the `.aab` file and upload it in the Play Console.

## Rebuilding styles, scripts and the game
- Styles: `bash scripts/build-home-css.sh` and `python3 scripts/build_css_bundles.py` (both also run `scripts/trim_css.mjs`, which removes rules nothing uses).
- Scripts: `python3 scripts/minify_js.py`. Files without a readable copy in `src/js` are edited directly.
- Game: `sh scripts/build_world3d.sh` (also packs the 3D models). Always finish with `python3 scripts/bust_cache.py`.

## New in this version (24 December 2026)

- **Phones play in landscape.** Players can switch it off in the game under Settings, "Always landscape".
- **3D Photo Studio** at `/photo-studio`: model, outfit, fabric, set, light, pose, photo and short clip. The page is built by `scripts/build_photo_studio.py`; the studio itself is `src/games/studio.js`.
- **Characters** are shaped and painted in `src/games/look.js`, movement is `src/games/stride.js`, the village is `src/games/scenery.js`. Run `scripts/build_world3d.sh` after changing any of them.
- **Aiko's wardrobe** (game menu > Wardrobe): outfits, six hairstyles, fringes, jewellery, colours and cloth, shown live on her. Outfits and jewellery are in `src/games/dress.js`, the page is `src/games/wardrobe.js`. New outfits: velvet suit (her usual one), trench coat, winter coat, cocktail dress, knight armour, bridal lehenga, and New Year, Holi and Diwali looks.
- **Dates and partner** (`src/games/dates.js`, players of 18 and over only): grown-up characters ask Aiko out, she can ask them, and she can choose one partner. Lantern Night is a story evening with that partner. Admin > Aiko's Quest > Balance has "Dates and partner" to switch it off or set how many people ask per day.
- **Evenings for two** (`src/games/evenings.js` for the sets, poses and words, `src/games/offers.js` for who asks and pays; players of 18 and over only): lantern walk, slow dance, dinner for two, garden bench, serenade, stargazing and back-hug. Each has its own set and hour of the night, and the words fit the character's temperament and the point in the story. Prices are in Admin > Aiko's Quest > Balance > "Romance" (the lines starting with "Evening"); "Paid moments with one person per day" under "Companion offers" limits how often one person pays. Finished evenings are listed in the game's Journal. After changing anything in `src/games/`, run `sh scripts/build_world3d.sh` (esbuild 0.25.0) and `python3 scripts/bust_cache.py`, or the change will not reach the game.
- **Film camera and poses** (`src/games/director.js`, `scenes.js`, `poses.js`): every scene is cut like a short film. The camera follows whoever speaks, moves in for kisses, and people walk up to each other before a pose starts. New: passionate kiss, neck kiss, sharing a blanket, spin hug, side hug, nose touch, temple kiss, close dance.
- **Interact wheel** (`src/games/social.js`, `bonds.js`): Friendly (everyone, all ages: wave, high five, handshake, selfie, jokes, snack, toast, rock paper scissors, view, silly dance), Close and Kisses (18 and over). Each of the 36 characters also has one activity only they do.
- **Together** (`src/games/together.js`, 18 and over): eight evenings at Aiko's home, a rooftop party and the Low Tide club at Neon Harbor, talks about "us" (only each other, or both free), being hurt and making up, telling the truth, staying over (the screen goes dark, then morning coffee). Nothing here is paid. Rooms and props are in `rooms.js`; the house has a kitchen now.
- **A slow dance by candlelight** (home evenings, from about 42 affection and 21 trust): starts apart, moves closer each verse and ends in the passionate kiss. That kiss now has a pause with foreheads together and a heartbeat sound.
- **Plans:** a paid evening can be planned for the next day (three at most). Plans are listed, and can be cancelled, in the Journal.
- **Personal stories** (`src/games/tales.js`): a three-part story for each of the 19 townspeople, for all ages. **Act four, "Dead Letters"** (`act4.js`) is chapters 25 to 29. Player stats still count chapters 1 to 24.
- **Animals** (`src/games/pets.js`): stroke the cat, hug the sheep, feed the hen, call the deer and the fox.
- **New outfits:** starry pyjamas, midnight lounge suit, silk robe. "Get comfortable" in the home menu changes into them.
- **Balance settings** (Admin > Aiko's Quest > Balance > Romance): closeness needed (lower is easier, now 0.6), how fast affection grows (now 1.5), strangers at the club on or off, staying over on or off.
- **Romance content rule:** every romance character is a stated adult, players under 18 see none of it, scenes stay at kissing and holding, and either person can stop at any time.
- **Menu pictures** are retaken with `scripts/quest-art` after the characters change.
- **Admin menu** groups can be folded by clicking their name. The page title and its buttons stay at the top while you scroll.

## New on 25 December 2026

- **Overview > Visitor funnel:** page views, actions (WhatsApp, calls, downloads, free tools), enquiries and clients, by source. Tick "Do not count visits from this browser" on your own devices.
- **Overview > Google search:** in Search Console open Performance, press Export, Download CSV, unzip, and add `Queries.csv` and `Pages.csv` here. It shows what is close to page one, what is seen but not clicked, and pages Google has not shown.
- **Inbox > Money:** income, expenses, repeat invoices (a draft is made on the day, nothing is sent by itself) and a CSV export.
- **Website > Page text:** change the words of any main page. Visitors see it within 5 minutes. An hourly GitHub job (**Build admin content**) also writes it into the page for Google.
- **Website > Google profile:** steps and text for a Google Business Profile. The Maps and review links you save show in the footer.
- **System > Site health** (owner): follow-up email at 8:30 am when something is due, weekly backup (last 8 kept) and weekly broken-link check. Each has an on/off switch and Run now.
- **Blog:** unsaved text is kept on your device. Published posts get a fixed page at `/blog/address` within an hour.
- **Hindi:** pages in `hi/` are built from the English pages and `i18n/hi.json`. After changing a page: `python3 scripts/build_hi.py && python3 scripts/bust_cache.py`. The script lists text that still needs a translation.
- **Page builders:** `scripts/build_extra_pages.py` (playbook, calculator, templates), `scripts/build_templates.py` (the sheets), `scripts/build_resume_pdf.py` (resume PDF, run after editing the resume).
- Database: `supabase/growth.sql`. Scheduled jobs: `supabase/functions/daily-jobs`.

### Search Console connection (optional)
1. In Google Cloud create a project, turn on the **Search Console API**, create a **service account** and download its JSON key.
2. In Search Console, Settings > Users and permissions, add the service account email as a **Restricted** user.
3. In Supabase, Edge Functions > Secrets, add `GSC_SERVICE_ACCOUNT` with the whole JSON as its value. Never put it in the repository or in a chat.
4. The Google search page then fills itself every morning.

### Romance update (from pull request #7, tidied and connected, 18 and over)
- **More intimate moments** (`src/games/intimacy.js`) in a companion's menu: close moments, dances and surprises, talks, little everyday scenes, a rumour about their past, and **The hidden letters**, a three-part story whose ending changes the real agreement between the two. Each line shows a lock and what it needs until the companion is ready.
- **Lap sit** (`onLap` in `poses.js`, `lapsit` in `bonds.js`): in the Interact wheel under Close, in Close moments, and after a slow dance.
- Answers depend on the companion's character (shy, reserved, warm, playful, bold), and four stories from the past are told differently by each kind.
- **Relationship profile:** what the player says they like changes the surprises and invitations that follow.
- **Neon Harbor** (`together.js`): the dance circle, people who remember you, contacts you can meet again, and a reputation with a one-time Stardust reward at 5, 15 and 40.
- **Invitations:** a companion with 70 affection or more (after the closeness setting) may ask first, at most every few minutes, never during fishing, riding, a panel or a fight, and never after "take things slowly". Turn them off with Balance > Romance > Companion invitations.
- The content rule above still holds: no scene goes past kissing and holding, and players under 18 see none of it.

## Website tools added on 25 December 2026 (evening)
- **Instant website check** on `/free-audit`: the server function `instant-audit` opens one page and scores it (rules in `supabase/functions/instant-audit/check.ts`). Limits: 8 checks per visitor in 30 minutes, 400 a day.
- **SEO checklist** `/seo-checklist` and **recruiter page** `/hiring`: text in `scripts/build_growth_pages.py`. Add `--pdf` to rebuild the PDF.
- **Size table** on the Services page follows the cost estimator prices you set in Site content.
- **Hire pages:** 24 weak pages were merged into stronger ones (`MERGE` in `scripts/hire_data.py`); old addresses redirect. New: gym, clinic and coaching.
- **Nova by voice:** the microphone button in her chat. She answers aloud when spoken to.
- **Intro video** on Home: `scripts/video/intro.html` and `intro.py`.
- **Database:** `supabase/site-tools.sql` is already applied.
- **Phone alerts** (Account): turn on once per phone or computer. Server function `push-alert`; it makes its own signing key.
- **AI writer** (Leads, Blog, Headline test): server function `admin-ai`, 150 drafts a day, uses the same Gemini key as Nova.
- **Hot, warm, cold** (Leads): rules in `T.score` in `admin-tools.js`; the reasons are shown in each lead. **Import** reads Excel and CSV.
- **Blog:** SEO score while you write, and "Show it later" to schedule a post. The Blog page shows it on time; its fixed page follows within an hour.
- **Page text > History:** go back to any earlier wording. **Headline test** and **Page speed** are new tabs.

## Aiko's Quest: the Deep update (December 2026)
- New systems live in `src/games/plus/`: `body.js` and `deep.js` (swimming, diving, climbing), `temples.js` with the rules in `puzzles.js`, `garden.js`, `forge.js`, `cards.js`, `titles.js`, `ghosts.js`, `coop.js` (two players), `board.js` (Boss Gauntlet times), `reef.js` and `act6.js` (region and story), `rich.js` (grass, lights, footprints), `lang.js` (languages).
- **Graphics levels**: Extreme, Max, Ultra, High, Lite. The game picks one and steps down by itself when a device is slow. Extreme is only chosen by hand, with the Graphics button.
- **First start**: loads the small model of Aiko (about 2 MB) and changes to the full one in a quiet moment.
- **Play together** uses Supabase Realtime. The free plan has a monthly message limit; two people playing for an hour use roughly 60,000 messages.
- `supabase/aiko-deep.sql` switches on the weekly Gauntlet board and counts chapters above 24. `supabase/silent-import.sql` stops alert emails for imported leads.

### Hindi and Hinglish in Aiko's Quest
Players choose the language in Menu > Settings, or on the "?" card. The story, quests, tasks, menus and messages are translated. Still in English: small talk with villagers, the house, the evenings with companions, texts changed in Admin, and AI chat replies.
To change a translation, edit `scripts/quest-lang/*.txt`, run `python3 scripts/build_quest_lang.py`, then rebuild the game. Any English text without a translation is simply shown in English.

## New on 25 December 2026

- **Site design > Click and edit:** click anything in the preview and change its words, colour, size, picture, link, or hide it. Words are saved in "Page text", so History works for them too. Words that come from Site content, Case studies or Blog are changed there.
- **Site design > Looks by date:** the site changes between two days and changes back (Indian time). Holi and Diwali move every year, so set those dates again each year.
- **Site design > Show boxes:** pick a page first. Home, Services, Work, Blog, About, Contact and more can each have their own box. "My own 3D" takes a `.glb` file, an `.svg` logo or a word.
- **Page maker:** pages made of blocks. Drafts are private (`admin_prefs`), published pages have their own address, `/name` (`site_settings` key `pages`). The server script `server/index.js` puts the title, text and picture into the page, so Google and WhatsApp see them.
- **Shop:** `/shop`, and every product has its own page at `/shop/name`. Paste a payment link for each product (Razorpay Payment Page or another). Without one, the button opens WhatsApp. No money or card details touch the site.
- **Client site watch:** up to 40 websites, checked once a day by the function `site-watch`, started by the 8:30 am job in the database (`daily-jobs`, `reminders`). The GitHub job is only a second chance: GitHub often runs it hours late. An email comes only when a site is down or works again. The list is private.

## New on 26 December 2026

- **Sheet prices** (menu: Website): every price on `/sheets`. Type a price, press **Save prices**, done. You can also hide a sheet, add your own, raise or lower all prices by a percentage, and change the line under the prices. The 102 single pages show the new price too.
- The big parts of the admin now load when you open their tab, so the first screen comes faster.

**Website**
- All main pages use short, simple words. 3D models stand on the pages and on the cards; they come alive when the mouse is on them.
- `/refer`: anyone can make a link like `/r/asha`. A client who comes through it is marked `ref-asha` in Leads for 30 days.
- `/free-audit`: visitors can save their score as a picture with your name on it.

**Admin**
- **Refer and earn** (Inbox): make links for people, see who sent which client, write the reward text for `/refer`. Empty = no reward is mentioned.
- **Client report** (Inbox): PDF for each client from the morning checks in Client site watch, plus broken links and a page score.
- **Click map** (Overview): needs the database update `supabase/click-map.sql` first. Then press "Start counting".
- **Instagram posts** (Website): blog post, project or product in, pictures and caption out.
- **Site design > AI designer**: write a feeling, get a look. **Old looks**: every design you had before (kept from now on, each time you publish).
- **Page maker > Let the AI write it**: one line in, a whole page as a draft.
- The AI needs the same key as the AI writer. Always read its text before you publish.

**Aiko's Quest**
- Act seven (chapters 40 to 44) and the Daily Challenge. Its board needs `supabase/aiko-deep.sql`.


- **3D models:** all 34 are now real 3D (metal, glass, light, shadow). Source: `src/js/models3d/`, built with `esbuild core.js --bundle --minify --format=esm --outfile=vendor/models3d.js` (needs `three`). `3d-lib.js` only shows a picture from `images/3d/` first and loads the 3D when a model is about to be seen. Weak devices and data saver keep the picture.

## Gali Monsters: upright, with an app (2 January 2027)
Admin > Games > **Gali Monsters** (`admin-gali.js`, saved in `games.config.gali`, read by `games/gali-monsters/js/remote.js`):
- **On and off**: every new part has its own switch: League story, landmarks, sea, city festivals, ranked season, Toli, controllers, 2 vs 2, Mahashakti, hidden abilities, giants, flying, Kavya's story, terrace farm, real festival dates, replays, cheats. Also the line under the game on /play and a news line on the first screen of the game.
- **Rates**: experience, money, catching, sparkling monsters, plant growth, money and health of giants.
- **Events and festivals**: timed or weekend bonuses, a monster that comes out more often, a decoration, and the real dates of six festivals. Check Eid each year, it depends on the moon.
- **City festivals** (in Events and festivals): every League city has its own festival on its real date. Fixed days are written MM-DD and come back every year. Festivals that move with the moon (Dev Deepawali, Goa Carnival, Chandi Padvo, Dasara, Pongal, Onam, Durga Puja, Chhath, Rath Yatra, Ganeshotsav, Eid) are filled in up to 2028, so add 2029 when it comes.
- **Online**: the ranked table of this month and the Toli groups. Reset a bad name, take a cheater off the table or close a group.
- **Gift codes**: only a fingerprint of the code is stored, so write the code down when you make it. Players type it in the game's phone, under Gift code.
- **App and saves**: the newest Android file, its downloads, plays per day, and whether anyone has a cloud save.

Where things are:
- The whole game is in `games/gali-monsters/`: `js/` is the source (no build step), `data/` the words, motion and faces, `offline/game.txt` the same game packed into one file.
- After changing the game run `cd scripts/gali && npm install && python3 build_offline.py`, then `python3 scripts/bust_cache.py`, and push to main.
- **Bharat League** (`js/leaguedata.js`, `js/cities.js`, `js/league.js`): five leagues and 36 real cities. Switch the whole League or a single league off, and change how strong the leaders are with *League leader levels*. To change a city's leader, type, badge, challenge or lines, edit its row in `leaguedata.js`. A new city is one more row there plus a landmark in `MARK` in `cities.js`.
- **Powers**: Shakti Vaar (one powered-up attack, needs the Shakti Mani of that type), Virat Roop (giant for three turns, needs the Virat Kada) and Maha Roop. Each has its own switch. Numbers are in `js/dex.js` (`VAAR`, `VIRAT`, `mahaOf`).
- **Stats**: base, talent (0 to 31), Mehnat (training, 60 per stat and 130 in all) and nature. The pages are in `js/stats.js`.
- **Android app**: the source is `android-gali/`, portrait only. The finished file is `games/gali-monsters/download/gali-monsters.apk`, so the website hands it out itself: https://marketerr.divinegamingblogspot.workers.dev/games/gali-monsters/download/gali-monsters.apk. When `offline/game.txt` or the app's source changes, GitHub builds a new one (Actions > Build Gali Monsters APK), commits it to that path as `github-actions[bot]` with `version.json`, and also puts it under Releases > gali-apk. Run `git pull` before you push again. The app opens the live game, and without internet it plays the packed copy with the same saves.
- **Cloud saves, the shared ranked table and online Toli are on** since 2 January 2027 (`supabase/gali-monsters.sql`, a reference copy of what is live). Players need a free account: Phone > Online > Player account, the same account as Aiko's Quest. Without one, or offline, the season and the Toli run on the player's own phone with neighbours played by the game. Each account holds one cloud save, and the game never replaces a different one without asking. To change a function, edit the SQL file, test it locally (`npm i @electric-sql/pglite`), then run it again: it is safe to run twice.
- **Ranked season** (`js/daur.js`, `js/saath.js`): months follow Indian time. A live win is about 26 points, a shadow win 10. Six tiers, Mitti to Kesari. The point sum exists twice, in `gain()` in `js/saath.js` and in `gali_rank_report()` in the SQL file: change both together. Results are sent by the players' own phones, so a determined cheater can get in. Runs that used the cheat menu are never counted.
- **Toli** (`js/toli.js`): up to ten friends, one code, a giant each week (from Monday), three tries a day. The giant's health is 3,500 for each member, in `giantHp()` in `js/saath.js` and in `gali_toli_hit()` in the SQL.
- **New places and stories**: `js/andar.js` (inside Golghar, the cave, Hampi), `js/sagar.js` (sea floor), `js/kabza.js` (League story and camps), `js/utsav.js` (city festivals) with `js/khel.js` (festival games), `js/pad.js` (controllers and text size), `js/inaam.js` (awards).
- Online play (battles, trades, giants, ranked matches) uses Supabase Realtime, channel `gali-monsters-2`.
