/* People who are met in the world instead of through wishes. No imports, so every other module can read this first.
   Everyone listed here is a grown adult (see age). Pia, the forge apprentice, is a friend only: no romance and no offers.
   lines: [greetings, flirt line, their reply, kiss line, what they say after] · offer: [how generous, what they say, {kind} = what they ask for] */
export const FOLKS = {
  mira: { name: 'Elder Mira', age: 58, temper: 'warm', offer: [1.2, 'I have saved for sixty winters and spent it on nothing. Let me spend some on {kind}.'],
    lines: [['The lanterns look brighter since you came.', 'Sit. The kettle is slow and so am I.'], 'You must have broken a few hearts in your day.', 'Only the ones that deserved it. Yours is safe.', 'Come here, hero. Slowly. I have all evening.', 'Well. The old songs were right about that.'] },
  caspian: { name: 'Caspian', age: 36, temper: 'shy', offer: [1.3, 'The academy finally paid me. I have... no plans for it, except perhaps {kind}?'],
    lines: [['I found a footnote about you. It is three pages long.', 'Do you know how rare it is to be asked a good question?'], 'Read to me. Anything. I like your voice.', 'I have nine hundred books and suddenly no idea where any of them are.', 'I have read about this. Reading did not help.', 'I will need to correct several authors.'] },
  isolde: { name: 'Isolde', age: 34, temper: 'reserved', offer: [1.5, 'Commander\'s wages, untouched for months. I would like {kind}. That is an honest request.'],
    lines: [['Your guard has improved. I noticed.', 'The watch is quiet. Walk the wall with me.'], 'Do you ever take that armour off?', 'For very few people. You are becoming a problem.', 'No orders tonight. Only this.', 'If the watch asks, I was inspecting the wall.'] },
  nyx: { name: 'Nyx', age: 29, temper: 'bold', offer: [1.6, 'I was paid to be feared. I would rather pay for {kind}.'],
    lines: [['Still alive. Good. I was getting bored.', 'I sleep badly. Talk to me until I forget why.'], 'You look better without the mask.', 'Nobody has said that. Say it again.', 'You had a blade at my throat once. This is worse.', 'Do not make me gentle. ...Too late.'] },
  ren: { name: 'Ren', age: 41, temper: 'reserved', offer: [1.4, 'These coins are a century old. They are worth more spent on {kind}.'],
    lines: [['The stars moved while I was gone. I am learning them again.', 'You still leave the lamp on. Thank you.'], 'What did you miss most, down there?', 'Being asked. Ask me something else.', 'A hundred years. I can wait one more breath.', 'There it is. The world, all at once.'] },
  nadim: { name: 'Nadim', age: 38, temper: 'warm', offer: [1.1, 'The well pays for itself now. May I spend the first coin on {kind}?'],
    lines: [['Drink first. Then we talk.', 'The city sings at night when the wells are full.'], 'You carry the whole city on your shoulders.', 'And you make them feel light. That is dangerous.', 'The desert teaches patience. I have run out.', 'Sweeter than well water. Do not tell the well.'] },
  elin: { name: 'Elin', age: 27, temper: 'shy', offer: [.9, 'I sold two lanterns today. Would you have time for {kind}?'],
    lines: [['I left a lantern lit for you.', 'Your nose is red. Come nearer the fire.'], 'Is it the fire, or are you blushing?', 'The fire. It is the fire. ...It is not the fire.', 'Your hands are warm.', 'I think I just melted a little.'] },
  juno: { name: 'Juno', age: 26, temper: 'playful', offer: [1.4, 'Bounty cleared, wallet full. Swap you some for {kind}?'],
    lines: [['Full signal, zero sleep. Perfect.', 'I hacked a billboard to say hello to you. Look up.'], 'You talk to every machine but me.', 'Machines are easy. You make me buffer.', 'Hold still, establishing connection.', 'Connected. Never logging out.'] },
  garron: { name: 'Garron', age: 56, temper: 'warm', offer: [1.3, 'Forty years of good steel, and nobody to spend it on. Fancy {kind}?'],
    lines: [['Mind the sparks. You have enough of your own.', 'Sit. The anvil can wait, it always does.'], 'Those hands could bend iron.', 'They could. They would rather hold something kinder.', 'I am out of practice, mind.', 'Hah. Forge is not the hottest thing here.'] },
  willow: { name: 'Willow', age: 31, temper: 'warm', offer: [1, 'The grove gives more than I need. I would trade some for {kind}.'],
    lines: [['The trees said your name this morning. Badly, but they tried.', 'Take your boots off. The moss likes it.'], 'Do the trees ever hum for two?', 'They are doing it now. Listen.', 'Close your eyes. Let the wind go first.', 'That is the note they were missing.'] },
  oriel: { name: 'Oriel', age: 44, temper: 'reserved', offer: [1.5, 'An archive has no use for gold. I might, if it buys {kind}.'],
    lines: [['I have started a new shelf. It has your name on it.', 'The view is better when someone else is in it.'], 'What would you write about me?', 'That I ran out of ink. Willingly.', 'Some things are not written down.', 'I shall leave that page blank, and smile at it.'] },
  samir: { name: 'Samir', age: 33, temper: 'playful', offer: [1.2, 'Best market day in a year! Help me waste it on {kind}?'],
    lines: [['Taste this. No, do not ask what it is.', 'For you, half price. For your smile, free.'], 'Is there a spice for courage?', 'Yes, but you do not need it. I do.', 'Careful, I have been tasting peppers.', 'Saffron. Definitely saffron.'] },
  hale: { name: 'Hale', age: 47, temper: 'warm', offer: [1, 'The watch paid me in actual money this time. Could I have {kind} for it?'],
    lines: [['There is a bowl with your name on it. Really, I carved it.', 'Cold out. Warm here.'], 'You feed everyone. Who looks after you?', 'Nobody has asked me that in a while.', 'You will taste of thyme. Sorry.', 'Best thing I have had all winter, and I cook.'] },
  rook: { name: 'Rook', age: 25, temper: 'bold', offer: [1.3, 'Delivered nine parcels in an hour. I am rich until dinner. {kind}?'],
    lines: [['Beat my record again. Were you watching?', 'I took the long way so I could pass here.'], 'Would you deliver something to my heart?', 'Express. No signature needed.', 'Do not blink.', 'Worth missing a delivery for.'] },
  brisa: { name: 'Brisa', age: 35, temper: 'playful', offer: [1.1, 'Lime profits! Quick, before I buy more limes: {kind}?'],
    lines: [['Eat. You are fighting on an empty stomach, I can tell.', 'The captain says hello. I say it better.'], 'What is the secret ingredient?', 'Come into the galley and I will whisper it.', 'Salt, lime and a bit of nerve.', 'Needs a second helping.'] },
  tamsin: { name: 'Tamsin', age: 52, temper: 'shy', offer: [1, 'I spent years buying stamps. Let me buy {kind} instead.'],
    lines: [['I wrote you a letter. Then I thought I would just say it. Hello.', 'My sister sends her love. She has opinions about you.'], 'Would you write me a love letter?', 'I have written eleven. They are in the drawer.', 'I would only ruin it with words.', 'That is going in letter number twelve.'] },
  finch: { name: 'Finch', age: 30, temper: 'playful', offer: [1, 'Sold my best kite. Do not be sad, help me spend it: {kind}?'],
    lines: [['Wind is good. Company is better.', 'I named a kite after you. It keeps getting away.'], 'You always have your head in the clouds.', 'You should see the view. It has you in it.', 'Hold on to me, not the string.', 'My feet have left the ground. Is that normal?'] },
  neve: { name: 'Neve', age: 28, temper: 'reserved', offer: [1.4, 'I was paid to dance once and never spent it. Would you give me {kind}?'],
    lines: [['It snowed on my window. I did not do it this time.', 'I counted the lamps. There is one more than yesterday.'], 'Is your heart really made of ice?', 'It was. You keep standing too close to it.', 'Hold still. Snowflakes land better on people who do.', 'Oh. So that is what warm means.'] },
  pia: { name: 'Pia', friend: true, lines: [['Master let me hold the big hammer today!', 'I have burned nothing since breakfast. A record.']] }
};
/* only people with a romance entry; friends are left out on purpose */
const open = Object.entries(FOLKS).filter(([, f]) => !f.friend && f.age >= 21);
export const FOLK_LINES = Object.fromEntries(open.map(([id, f]) => [id, f.lines]));
export const FOLK_TEMPER = Object.fromEntries(open.map(([id, f]) => [id, f.temper]));
export const FOLK_OFFERS = Object.fromEntries(open.map(([id, f]) => [id, f.offer]));
