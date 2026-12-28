/* What people say to each other and to Aiko when nobody asks them. A talk is put together from parts: a topic that fits the moment, an answer,
   a line that belongs to somebody's character, and an ending that depends on how well the two know each other.
   {} is a name or a thing, # a number. Translations: scripts/quest-lang/u10-village.txt */
export const TOPICS = {
  rain: [['This rain will not stop before supper.', 'My boots are full of water. Both of them.'], ['The fields needed it. My hair did not.', 'Then we stand here and complain. I like that.'], 'think'],
  snow: [['Somebody iced the whole village.', 'My nose went numb an hour ago.'], ['Do not throw anything. I can see your hands.', 'Come closer, then. Two are warmer than one.'], 'happy'],
  petals: [['The petals got into my soup again.', 'It smells like spring all of a sudden.'], ['That is called seasoning.', 'Sit still. There is one on your head.'], 'smile'],
  night: [['The stars are loud tonight.', 'I should be asleep by now.'], ['So should I. And here we both are.', 'One more minute. Then one more.'], 'tender'],
  morning: [['You are up early.', 'Bread first. Then talking.'], ['The baker woke me. With the smell.', 'Agreed. Bread first.'], 'smile'],
  evening: [['They lit the lanterns before I could ask.', 'I like this hour best.'], ['It is the only hour that does not hurry.', 'You say that every evening.'], 'smile'],
  day: [['The market is full of plums today.', 'Somebody moved my chair again.'], ['Buy two. I forgot my purse.', 'I know who. I am not telling.'], 'smile'],
  won: [['Did you see Aiko out there?', 'She came back with slime in her hair and a smile.'], ['I saw. I forgot to breathe for a while.', 'Somebody should tell her to rest. Not me.'], 'wow'],
  tired: [['Aiko looks worn out.', 'She is limping. She says she is not.'], ['Then we carry the water today.', 'I will leave soup at her door.'], 'sad'],
  dance: [['Was Aiko dancing just now?', 'I saw that dance. I have questions.'], ['She was. I counted two good steps.', 'I clapped. Very quietly.'], 'laugh'],
  saw: [['You will not believe what I saw.', 'Promise you will not repeat this.'], ['Tell me. Slowly. From the start.', 'I never repeat things. I retell them.'], 'wow'],
  feast: [['The stalls are up! Have you eaten?', 'I love it when the whole place smells of sugar.'], ['Three times. I can eat again.', 'Meet me by the drums later.'], 'happy'],
  built: [['Have you seen the new {}?', 'That {} was a good idea, was it not?'], ['I helped. The crooked part is mine.', 'It looks as if it was always there.'], 'happy'],
  tiff: [['You said you would come, and you did not.', 'I asked you not to tell anyone.'], ['I know. I have felt bad all day.', 'You could have asked me first.'], 'angry'],
  mend: [['I was unfair to you the other day.', 'I do not like it when we are not talking.'], ['You were. Sit down, I saved you a seat.', 'Neither do I. Come here.'], 'tender']
};
export const COLOUR = {
  shy: ['I practised saying that.', 'Sorry, I talk too much. ...Do I?'], reserved: ['That is all I have to say about it.', 'I am enjoying this. This is my face when I do.'],
  warm: ['Here, take my scarf.', 'You look better than yesterday.'], playful: ['I have a terrible idea. Say yes.', 'Race you to the fountain!'], bold: ['I am right, as usual.', 'Say it louder, so everyone hears.']
};
export const CLOSE = [['We should talk more often.', 'Well. I have things to do.'], ['Same time tomorrow?', 'You still owe me a rematch.'], ['I would trust you with the lighthouse key.', 'You always know when I am having a day.']];
/* to Aiko, by how much they have been through together */
export const GREET = [['You are new here, are you not?', 'Good day to you.'], ['Hello again, Aiko.', 'Aiko! That was the name.'], ['Aiko! Over here!', 'There you are!'], ['I was just thinking about you.', 'Finally. The day was waiting for you.'], ['No need to say anything. Just stay a moment.', 'You walked in, and everything got easier.']];
export const NOTICE = { cold: ['...Hello.', 'Not now, Aiko.'], hurt: ['You are hurt. Sit down, please.', 'Who did that to you?'], soaked: ['You are soaked! Come under here.'], woke: ['Hm? Oh. It is only you.', 'I was not asleep. I was resting my eyes.'], broke: ['One moment. Hello, Aiko!', 'We were just talking about you.'], resume: ['Where were we?', 'As I was saying.'], long: ['# days without you! I counted.'], gift: ['# days ago you gave me a present. It is still on my shelf.'], helped: ['# days ago you helped me. I have not forgotten.'], met: ['We have known each other for # days now.'], danger: ['Behind you!', 'Aiko, be careful!'], cheer: ['That is our Aiko!', 'Did everyone see that?'], bump: ['Oh! After you.', 'Sorry, I was dreaming.'] };
export const HUM = ['Mhm.', 'Really?', 'No!', 'Go on.', 'Ha!'];
/* what happens in the village while nobody is looking: [text, change in friendship] */
export const NEWS = [['{} and {} mended a fence together.', 4], ['{} taught {} a card game.', 3], ['{} cooked too much soup. {} helped to eat it.', 3], ['{} lost a hat to the wind. {} caught it.', 5], ['{} and {} watched the sun go down.', 5], ['{} and {} argued about the price of plums.', -7], ['{} forgot a promise to {}.', -6]];
export const MENDED = '{} and {} are friends again.', BUILT = 'The village has something new: {}.';
export const STAGES = ['Just met', 'Getting to know each other', 'Friends', 'Close friends', 'Somebody to lean on'];
