#!/usr/bin/env python3
"""Builds one real page per game (play/<game>.html) from play.html, and the ready-made game list inside play.html itself.
The list and the pages are plain HTML, so search engines and slow phones see them before any script runs; games/hub.js then takes over.
Run after changing play.html or GAMES below:  python3 scripts/build_game_pages.py && python3 scripts/bust_cache.py
A game switched off in admin keeps its page; the page then shows the other games."""
import html, json, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = 'https://marketerr.divinegamingblogspot.workers.dev'
CAT = {'3d': ('3D world', '3D worlds', 'Explore, fight and drive with Aiko'), 'arcade': ('Arcade', 'Arcade and action', 'Quick reflex runs'), 'puzzle': ('Puzzle and board', 'Puzzle and board', 'Slow down and think')}
# slug: title, category, tagline, page description, intro, how to play, tips, questions
GAMES = {
 'aikos-quest': ("Aiko's Quest", '3d', '3D anime action adventure: quests, elements, gliding and a boss.',
  "Play Aiko's Quest free in your browser: a 3D anime action adventure with a story, six elements, friends to meet, bosses, an abyss and daily quests.",
  "Aiko's Quest is a 3D action adventure that runs in the browser. You explore Marketerr Village and eight regions beyond it, follow a story in five acts, meet friends who fight beside you and take on world bosses that return every day.",
  ['Walk with W A S D or the round stick, and look around by dragging.', 'Attack with J, use a skill with K and dodge with L. Enemies mark the ground before a heavy blow, so step out in time.', 'Change element with Q. Two different elements on one enemy cause a reaction that hits much harder.', 'Hold J for a strong blow. Call the stag with H, and see hidden things with V.', 'Press T or tap the target button to keep one enemy in view.', 'Open the menu for your party, artifacts, wishes, the shop and the settings.'],
  ['Clear the daily commissions and one world boss first. They pay the most Stardust for the time.', 'The first 15 Dungeon Raider floors each day pay in full, so do those before anything repeatable.', 'Lock an artifact you like. Locked pieces are never recycled when the bag fills up.', 'Use Equip best after every domain. It picks for the role of each character and counts set bonuses.'],
  [("Is Aiko's Quest free?", 'Yes. There is nothing to buy. Stardust for wishes and the shop comes only from playing.'), ('Can I play on a phone?', 'Yes, in the browser or installed to the home screen. The graphics level adjusts to the phone.'), ('Does it work with a gamepad?', 'Yes. Connect a standard gamepad and press any button. Keys and camera speed can be changed in Settings.'), ('Is my progress saved?', 'It is saved in your browser. Sign in on the game page to keep it in the cloud and play on another device.')]),
 'gali-monsters': ('Gali Monsters', '3d', 'Catch 300 monsters in an Indian gali, by day and by night.',
  'Play Gali Monsters free in your browser: a 3D monster-catching adventure with 300 original monsters, five leagues, gyms in 36 Indian cities, a sea floor to explore and battles with friends.',
  'Gali Monsters is a 3D adventure set in an Indian neighbourhood and thirteen places around it, from tea hills to a town above the clouds. Monsters turn up on streets, terraces, ghats and in the jungle. You catch them in a matka, raise a team, beat eight Ustads and follow a story in Hinglish, English or Hindi. Then board Bharat Rail: five leagues take you to 36 real cities, from Delhi and Mumbai to Kavaratti, each with its own landmark, gym, heal centre, dukan, festival and a monster that lives nowhere else. Imli travels with you, and a gang that steals public places needs stopping. Walk inside Golghar, a cave below Udayagiri and the Hampi ruins, or dive to the sea floor between the four islands. Fly over the rooftops, grow plants on Dadi’s terrace, fight giants with up to three friends, or begin again as Kavya with a story of her own. The game is played upright, like a phone.',
  ['Walk with W A S D or the left side of the screen, and look around by dragging.', 'Press E or tap the button on screen to talk, open, ride or start a battle.', 'Weaken a wild monster in battle, then throw a matka to catch it.', 'Pick moves by type. Paani beats Aag, and the button tells you when a move is strong.', 'Open the phone with P for tasks, the legend journal, the teleport map, saved runs and friends. Press C for the camera and Q to greet someone.', 'After two bille, tap Fly to take off on a Hawa monster. Space goes up, X goes down.', 'After two bille, talk to TT Babu at the railway station to travel to the League cities.', 'On an island of the Dweep League, talk to the diver on the shore to go under the sea. Jump again and again to swim up.', 'Open Ranked on the phone for the monthly table, and Toli to form a group and fight a giant together every week.'],
  ['Walk the same street at night. Different monsters come out after dark, in the rain and at festivals.', 'Cook at home before an Ustad battle. A meal helps the whole team.', 'Set the picture to Low or Medium in Settings if the game feels slow on your phone.', 'Rare monsters appear only in the golden circle of each place, once a day, or on a hunt you start from the Journal.', 'In a 2 vs 2 battle, keep both monsters standing for two turns and the Jodi Vaar is ready.', 'Open Stats on the phone to see talents, training and the type chart. A coach at any gym can train one stat.', 'Keep Virat Roop, Maha Roop and Shakti Vaar for the last monster of a leader. Each works once per battle.', 'Save to a file from Saves before you change your phone or clear the browser.', 'Visit a city on the real date of its festival. The host gives double gifts, and the city monster comes out more.', 'Settings has a text size: Normal, Large and Extra large.'],
  [('Is Gali Monsters free?', 'Yes. Nothing in the game costs real money.'), ('Can I play with friends?', 'Yes. Open the game at the same time, and use the phone in the game: Online for battles and trades, Giants to fight a giant together. With a free player account you can also join the monthly Ranked table and form a Toli of up to ten friends.'), ('Is there an app?', 'Yes, for Android. Download it from this page, or from the Android app button on the first screen of the game. The app also plays without internet. Android may ask you to allow installs from your browser.'), ('Does it work with a controller?', 'Yes. Connect a standard gamepad by Bluetooth or cable and press any button. The buttons are listed in Settings.'), ('Which cities are in the game?', 'Delhi, Agra, Lucknow, Varanasi, Amritsar, Jaipur, Dehradun, Shimla, Mumbai, Pune, Surat, Ahmedabad, Udaipur, Jodhpur, Goa, Nagpur, Hyderabad, Bengaluru, Mysuru, Chennai, Madurai, Kochi, Thiruvananthapuram, Hampi, Kolkata, Patna, Ranchi, Bhubaneswar, Puri, Gangtok, Guwahati, Shillong, Port Blair, Swaraj Dweep, Kavaratti and Minicoy.'), ('Can I save a battle as a video?', 'Yes. Open Replays on the phone in the game, choose a battle and press Make a video. Chrome, Edge and Safari can do this.'), ('Is my progress saved?', 'It is saved in your browser, and you can keep six separate runs. Make a free player account under Online on the phone in the game to copy the run you are playing to the cloud, or save any run to a file.'), ('Does it need a strong computer?', 'Low and Medium are made for phones and laptops. High and Ultra need a good graphics card.')]),
 'city-drive': ('Open City Drive', '3d', 'Deliver across a neon city before time runs out.',
  'Drive a sports car through a neon city at night, reach the glowing beacons and beat the clock. Free 3D driving game in the browser.',
  'Open City Drive gives you a fast car, a wet neon city and a clock that never stops. Every delivery adds a little time, and each one adds less than the last.',
  ['Drive with W A S D, the arrow keys, the round stick or a gamepad.', 'Head for the glowing column of light. Driving into it completes the delivery.', 'Each delivery scores 300 points plus 5 for every second left on the clock.'],
  ['Slow down before a corner. Hitting a building costs more time than braking.', 'Look for the beacon above the roofs, then plan two turns ahead.', 'Move the camera distance back in Settings for a better view of the streets.'],
  [('How long does a run last?', 'You start with 60 seconds and gain up to 18 more for a delivery, so a good run lasts several minutes.'), ('Can I use a gamepad?', 'Yes. The right trigger accelerates, the left one brakes and the left stick steers.')]),
 'nova-run': ('Nova Run', 'arcade', 'Jump the bugs and collect coins.', 'Nova Run is a free one-button runner: jump over bugs, double jump for coins and see how far you get as the pace picks up.',
  'Nova Run is an endless runner with a single button. The ground speeds up a little every second, and the bugs come closer together.',
  ['Tap, click or press Space to jump.', 'Tap again in the air for a double jump.', 'Each coin is worth 25 points. You also score 10 points for every second.'],
  ['Jump late for small bugs and early for tall ones.', 'Keep the second jump for coins, or for a bug that lands under you.'],
  [('How do I score more?', 'Time gives 10 points a second and a coin gives 25, so coins matter most early on, while they are easy to reach.'), ('Does it get faster?', 'Yes, the speed rises steadily for as long as you survive.')]),
 'space-shooter': ('Space Shooter', 'arcade', 'Survive the waves and beat the boss.', 'Free browser space shooter: clear waves of enemies, dodge their fire and beat a boss every fourth wave. Three lives, no download.',
  'A classic shooter with automatic fire. You only steer, which leaves your full attention for dodging.',
  ['Drag, or use the left and right arrow keys. The ship fires by itself.', 'An ordinary enemy is worth 20 points and a boss 500.', 'You have three lives and a moment of safety after each hit.'],
  ['Stay near the middle so that you can escape to either side.', 'A boss arrives on every fourth wave. Clear its shots first and shoot second.'],
  [('When does the boss appear?', 'On wave 4, 8, 12 and so on. Each one takes more hits than the last.'), ('Do I need to press a fire button?', 'No, the ship fires on its own.')]),
 'neon-racer': ('Neon Racer', 'arcade', 'Dodge traffic as the road speeds up.', 'Neon Racer is a free top-down racing game: weave through traffic on a three-lane neon road that keeps getting faster.',
  'Three lanes, a growing speed and traffic that never lets up. One touch ends the run.',
  ['Drag to steer, or use the left and right arrow keys.', 'Hold the up arrow to go faster and score faster.', 'Every car you pass adds 20 points.'],
  ['Watch the top of the road, not your own car.', 'Use the boost on an empty stretch and let go before the next group.'],
  [('How is the score counted?', 'By distance over time, plus 20 points for every car you pass. Boosting raises both.'), ('Can I play with one hand on a phone?', 'Yes, drag anywhere on the road with your thumb.')]),
 'tower-defence': ('Tower Defence', 'arcade', 'Place turrets and stop the waves.', 'Free browser tower defence: place turrets along the path, upgrade them up to level 4 and hold off endless waves.',
  'Enemies follow a winding road and you decide what waits for them. Gold is short at first, so the first few turrets decide the game.',
  ['Tap empty ground to place a turret for 50 gold.', 'Tap a turret to upgrade it, up to level 4.', 'A defeated enemy gives 8 gold. You lose a life for each one that gets through, and you have ten.'],
  ['Build where the road bends, so that a turret covers it twice.', 'Upgrade a turret in a good place before adding one in a poor place.', 'Save gold for every fifth wave. It ends with one very strong enemy.'],
  [('How many waves are there?', 'There is no last wave. Enemies grow stronger until your lives run out.'), ('How do I earn gold?', 'From defeated enemies, and 30 gold at the start of each new wave.')]),
 'bubble-pop': ('Bubble Pop', 'puzzle', 'Shoot and match three colours.', 'Bubble Pop is a free bubble shooter: match three or more of one colour, drop whole groups and keep the field from filling up.',
  'Aim, bounce off the walls and join three bubbles of one colour. Bubbles that lose their hold fall as well, and they are worth double.',
  ['Move to aim and tap to shoot. Shots bounce off the side walls.', 'Three or more touching bubbles of one colour pop for 10 points each.', 'Bubbles left hanging in the air fall for 20 points each.'],
  ['Aim for the bubbles that hold up a big group.', 'Shots that pop nothing count against you: after a few, a new row appears at the top.', 'Clearing the whole field gives 500 points.'],
  [('When does the game end?', 'When the bubbles reach the thirteenth row.'), ('Can I see the next colour?', 'Yes, the next bubble waits at the bottom of the field.')]),
 'block-stack': ('Block Stack', 'puzzle', 'Time each drop and build high.', 'Block Stack is a free timing game: drop each block on the tower, keep the overhang small and build as high as you can.',
  'One tap, one block. Whatever hangs over the edge is cut off, so the tower only stays wide if your timing is good.',
  ['Tap, click or press Space to drop the moving block.', 'The part that hangs over is lost, and the next block is that much smaller.', 'A near-perfect drop gives 2 points instead of 1 and loses nothing.'],
  ['Tap with the rhythm, not when you see the edges meet.', 'The block speeds up as you score, so build a wide base early.'],
  [('What is a good score?', 'Twenty is a solid tower. Beyond that the blocks are both small and fast.'), ('Does a perfect drop help?', 'Yes. It keeps the full width and scores double.')]),
 'typing-blaster': ('Typing Blaster', 'arcade', 'Type the word before it lands.', 'Free typing game: type each falling word before it lands. Practise speed and accuracy in your browser, with a leaderboard.',
  'Words fall and you type them away. It starts gently and turns into a real test of typing speed.',
  ['Type a falling word. It disappears as soon as the last letter is right.', 'Press Enter or Space to clear what you typed.', 'A word is worth 10 points per letter. The game ends when three words have landed.'],
  ['Go for the lowest word first, even when a longer one is worth more.', 'Accuracy beats speed. A wrong letter means clearing and starting the word again.'],
  [('Does it help me type faster?', 'It is good practice for short words under time pressure. The pace rises slowly, so your score shows progress well.'), ('Can I play on a phone?', 'Yes, though a real keyboard is much easier.')]),
 'reflex-tap': ('Reflex Tap', 'arcade', 'Hit as many targets as you can in 30 seconds.', 'Reflex Tap is a free 30 second reaction game: hit the target, find the next one and beat your best score.',
  'Thirty seconds, one target at a time. It moves the moment you hit it, and also when you take too long.',
  ['Tap or click the target. Each hit is worth 10 points.', 'The target moves by itself after about a second.', 'The round lasts 30 seconds.'],
  ['Rest your hand near the middle of the field between hits.', 'On a phone, use both thumbs and split the field in two.'],
  [('What is a good score?', 'Around 250 is good. Above 400 is very fast.'), ('Does a miss cost points?', 'No, but it costs time.')]),
 'memory-match': ('Memory Match', 'puzzle', 'Find every pair against the clock.', 'Free memory card game: find all eight pairs with as few moves and as little time as possible.',
  'Sixteen cards hide eight pairs. Both your moves and your time count, so a calm start pays off.',
  ['Turn over two cards. A matching pair stays open.', 'Find all eight pairs.', 'You start from 5000 points and lose 30 a second and 60 a move, but never drop below 1600 once you finish.'],
  ['Open the cards in a fixed order at first, for example row by row.', 'Say the picture to yourself as you turn it. It is easier to remember.'],
  [('What is a good score?', 'Above 2500 is good. It needs about 40 seconds and 20 moves.'), ('Are the cards shuffled every time?', 'Yes, every round is new.')]),
 'code-breaker': ('Code Breaker', 'puzzle', 'Crack the four digit code.', 'Code Breaker is a free logic game: find the secret four digit code in ten tries, using hints after every guess.',
  'The code has four different digits. After every guess you learn how many are right and in place, and how many are right but somewhere else.',
  ['Enter four different digits.', 'Read the hint: "in place" means the right digit in the right spot, "wrong place" means the digit is in the code but elsewhere.', 'You have ten tries. Solving it on the first gives 2000 points, and every extra try takes 200 off.'],
  ['Start with 0123 and 4567. The two hints tell you a lot about which digits are in the code.', 'Change one thing at a time, so that you know what caused the new hint.'],
  [('Can a digit repeat?', 'No, all four digits are different.'), ('How many codes are possible?', 'There are 5040. A careful player usually needs five to seven tries.')]),
 'tic-tac-toe': ('Tic-Tac-Toe vs Nova', 'puzzle', 'Beat Nova, if you can.', 'Play Tic-Tac-Toe online against Nova for free. Build a win streak: every win adds 100 points until you lose.',
  "The game everyone knows, against an opponent who blocks well but not always. One loss ends your streak.",
  ['You are X and always start.', 'Three in a row wins. A draw keeps your streak alive.', 'Each win in the streak is worth 100 points.'],
  ['Start in a corner. It leaves Nova the most chances to go wrong.', 'Try to make two threats at once. Nova can only block one of them.'],
  [('Can Nova be beaten?', 'Yes. Nova plays well most of the time, but sometimes makes a random move.'), ('Does a draw end the game?', 'No, the next round starts and your streak continues.')]),
 'ludo': ('Ludo', 'puzzle', 'You against three computer players.', 'Play Ludo online for free against three computer players. No sign-up and no download, on a phone or a computer.',
  'Classic Ludo on one board: you are green, and three computer players roll against you.',
  ['Roll a six to bring a token onto the board.', 'Tap a highlighted token to move it. A six, a capture or a token reaching home gives another roll.', 'Bring all four tokens home before the others do.'],
  ['Marked squares are safe. Wait there when someone is close behind you.', 'Bring out a second token early, so that a high roll is never wasted.', 'Winning in fewer rolls gives more points.'],
  [('Can I play Ludo with friends here?', 'Not yet. This version is one player against the computer.'), ('Do I need to sign up?', 'No, just open the page and roll.')]),
}
e = lambda t: html.escape(t, quote=True)
v = lambda t: e(t).replace('&#x27;', "'")
def tile(slug, hero=False, extra=''):
    t, c, tag = GAMES[slug][:3]
    img = f'<span class="g-thumb"><img src="/images/games/{slug}.webp" alt="" width="640" height="400"' + (' fetchpriority="high"' if hero else ' loading="lazy"') + '></span>'
    kick = f'<span class="g-kicker">Featured · {CAT[c][0]}</span>' if hero else ''
    return f'<a class="{"g-hero" if hero else "g-tile"}" href="/play/{slug}">{img}<span class="g-body">{kick}<strong>{v(t)}</strong><span class="g-tag">{v(tag)}</span><span class="g-foot"><span class="g-badge">Free</span><span class="g-cta">▶ Play{" now" if hero else ""}</span></span></span></a>'
def section(cat, num, skip=()):
    items = [s for s in GAMES if GAMES[s][1] == cat and s not in skip]
    n = f'{len(items)} game' + ('' if len(items) == 1 else 's')
    return f'<section class="g-sec"><div class="g-sechead"><b class="g-num">0{num}</b><h2>{CAT[cat][1]}</h2><span>{CAT[cat][2]}</span><em>{n}</em></div><div class="g-cards {"g-big g-flag" if cat == "3d" else "g-list"}">' + ''.join(tile(s) for s in items) + '</div></section>'
def listing():
    chips = ''.join(f'<button class="g-chip{" on" if i == 0 else ""}" type="button" disabled>{n}<i>{c}</i></button>' for i, (n, c) in enumerate([('All games', len(GAMES))] + [(CAT[k][1], sum(1 for g in GAMES.values() if g[1] == k)) for k in CAT]))
    wait = '<section class="g-pass g-wait" aria-hidden="true"></section>'
    bar = f'<div class="g-bar"><div class="g-chips">{chips}</div><input class="g-type g-search" type="search" placeholder="Search games" aria-label="Search games" disabled></div>'
    return '<div>' + tile('aikos-quest', True) + wait + bar + section('3d', 1, ('aikos-quest',)) + '<div class="g-duo">' + section('arcade', 2) + section('puzzle', 3) + '</div></div>'
def ld(obj): return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'
def crumbs(*items): return {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': BASE + u} for i, (n, u) in enumerate(items)]}

src = open('play.html', encoding='utf-8').read()
# ---- /play itself: the list as plain HTML
a, b = '<div id="arcade">', '</div><noscript><p>The games need JavaScript.</p></noscript>'
i, j = src.index(a) + len(a), src.index(b)
src = src[:i] + listing() + src[j:]
src = re.sub(r'<script type="application/ld\+json" data-games>.*?</script>', '', src, flags=re.S)
graph = {'@context': 'https://schema.org', '@graph': [crumbs(('Home', '/'), ('Free games', '/play')), {'@type': 'ItemList', 'name': 'Free online games', 'itemListElement': [{'@type': 'ListItem', 'position': n + 1, 'url': f'{BASE}/play/{s}', 'name': GAMES[s][0]} for n, s in enumerate(GAMES)]}]}
src = src.replace('</head>', ld(graph).replace('ld+json">', 'ld+json" data-games>') + '</head>', 1)
if 'games/pass.js' not in src: src = src.replace('<script src="games/hub.js', '<script src="games/pass.js" defer></script><script src="games/hub.js', 1)
src = src.replace('/images/share/contact.jpg', '/images/share/play.jpg')
open('play.html', 'w', encoding='utf-8').write(src)

# ---- one page per game
os.makedirs('play', exist_ok=True)
GUIDES = ('<h2>Guides</h2><p><a href="/aikos-quest-guide">Beginner guide</a>: elements, gliding, cooking and controls. <a href="/aikos-quest-world">Map, world bosses, fish and plants</a>. '
          '<a href="/aikos-quest-news">What is new in the Moonwell update</a>.</p>'
          '<h2>Play on your phone</h2><p><a href="/aiko">Get Aiko\'s Quest on your phone</a>: download the Android app, or add it to your home screen on iPhone. It opens straight into the game, full screen.</p>')
for slug, (title, cat, tag, desc, intro, how, tips, faq) in GAMES.items():
    s, url = src, f'{BASE}/play/{slug}'
    head = f'{title} - Play Free Online | marketerr Play'
    s = re.sub(r'<script type="application/ld\+json" data-games>.*?</script>', '', s, flags=re.S)
    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{v(head)}</title>', s, count=1)
    for k in ('name="description"', 'property="og:description"', 'name="twitter:description"'): s = re.sub(rf'(<meta {k} content=")[^"]*', lambda m: m.group(1) + v(desc), s)
    for k in ('property="og:title"', 'name="twitter:title"', 'property="og:image:alt"', 'name="twitter:image:alt"'): s = re.sub(rf'(<meta {k} content=")[^"]*', lambda m: m.group(1) + v(head), s)
    s = s.replace('workers.dev/play"', f'workers.dev/play/{slug}"')
    s = s.replace('/images/share/play.jpg', f'/images/share/play-{slug}.jpg')
    s = re.sub(r'(<(?:link|script|img)\b[^>]*?\s(?:href|src)=")(?!https?:|/|#|mailto:|data:|\.\./)', r'\1../', s)
    more = [x for x in GAMES if x != slug and GAMES[x][1] == cat][:3] + [x for x in GAMES if x != slug and GAMES[x][1] != cat][:1]
    wide = ' g-stage-wide' if cat == '3d' else ''
    stage = (f'<a class="g-back" href="/play">← All games</a><div class="g-top"><div><span class="g-kicker">{CAT[cat][0]}</span><h1 class="g-title">{v(title)}</h1><p class="g-lead">{v(tag)}</p></div><div class="g-stats"><div class="g-stat"><span>Score</span><b>0</b></div><div class="g-stat"><span>Your best</span><b>0</b></div></div></div>'
             f'<div class="g-stage{wide}"><div class="g-cover"><span class="g-thumb"><img src="/images/games/{slug}.webp" alt="" width="640" height="400" fetchpriority="high"></span><div class="g-dl"><button class="g-btn g-start" type="button" disabled>▶ Play</button></div></div></div>')
    li = lambda items: ''.join(f'<li>{v(x)}</li>' for x in items)
    get = ''
    if slug == 'gali-monsters':
        mb = lambda p: f'{os.path.getsize("games/gali-monsters/" + p) / 1e6:.1f} MB'
        get = ('<section class="g-get" id="download"><h2>Download the game</h2><div class="g-row"><a class="g-btn" href="/games/gali-monsters/download/gali-monsters.apk" download="gali-monsters.apk">Android app <span class="g-mb">' + mb('download/gali-monsters.apk') + '</span></a>'
                  '<a class="g-btn g-alt" href="/games/gali-monsters/offline/game.txt" download="Gali-Monsters.html">One file for a computer <span class="g-mb">' + mb('offline/game.txt') + '</span></a></div>'
                  '<p>Both play without internet. On Android, open the downloaded file and allow installs from your browser if it asks. On a computer, open the file in Chrome or Edge. On iPhone, play here in the browser.</p>'
                  '<p>The Android app updates itself: when a new version is out it shows “Update now”. An app from before 2 January 2027 has to be replaced once by hand. Open it, save your game to a file when it asks, remove it, then install this one.</p></section>')
    about = (f'<section class="g-about"><h2>About {v(title)}</h2><p>{v(intro)}</p><h2>How to play</h2><ol>{li(how)}</ol>{GUIDES if slug == 'aikos-quest' else ''}<h2>Tips for a better score</h2><ul>{li(tips)}</ul><h2>Questions</h2>'
             + ''.join(f'<details><summary>{v(q)}</summary><p>{v(x)}</p></details>' for q, x in faq) + '</section>')
    main = (f'<main class="inner-page portfolio-system g-page"><div class="portfolio-breadcrumb"><a href="/">marketerr.OS</a><b>/</b><a href="/play">Play</a><b>/</b><span>{v(title)}</span></div>'
            f'<div id="arcade" data-game="{slug}">{stage}</div><noscript><p>The games need JavaScript.</p></noscript>{get}{about}</main>')
    s = re.sub(r'<main.*</main>', lambda m: main, s, count=1, flags=re.S)
    graph = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'VideoGame', 'name': title, 'url': url, 'description': desc, 'image': f'{BASE}/images/games/{slug}.webp', 'genre': CAT[cat][0], 'gamePlatform': ['Web browser', 'Mobile'], 'applicationCategory': 'Game', 'operatingSystem': 'Any', 'playMode': 'SinglePlayer', 'inLanguage': 'en', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'INR'}, 'publisher': {'@type': 'Organization', 'name': 'marketerr', 'url': BASE + '/'}},
        crumbs(('Home', '/'), ('Free games', '/play'), (title, f'/play/{slug}')),
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': x}} for q, x in faq]}]}
    s = s.replace('</head>', ld(graph) + '</head>', 1)
    open(f'play/{slug}.html', 'w', encoding='utf-8').write(s)
# ---- sitemap
m = open('sitemap.xml', encoding='utf-8').read(); m = re.sub(r'<url><loc>[^<]*/play/[^<]*</loc>.*?</url>\n?', '', m)
line = re.search(r'<url><loc>[^<]*/play</loc>.*?</url>\n?', m).group(0); import datetime
today = datetime.date.today().isoformat(); fresh = re.sub(r'<lastmod>.*?</lastmod>', f'<lastmod>{today}</lastmod>', line)
m = m.replace(line, fresh + ''.join(fresh.replace('/play</loc>', f'/play/{s}</loc>') for s in GAMES)); open('sitemap.xml', 'w', encoding='utf-8').write(m)
print(len(GAMES), 'game pages')
