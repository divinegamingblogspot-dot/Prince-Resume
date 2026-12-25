/* Optional, non-graphic adult relationship moments. Uses the shared scene system and records memories. */
import { AGE } from './conf.js';
import { OUTFITS } from './shop.js';

export function createIntimacy(x) {
  const { save, story, saga, life, keep, wearing, wear, figure } = x;
  const drama = () => save.relationshipDrama || (save.relationshipDrama = {});
  const note = (id, key) => { if (life && life.remember) life.remember(id, key); keep(); };
  const play = (id, n, kind, lines, key) => {
    if (AGE.minor || !n || !n.g || !n.g.visible || !saga || !saga.romance) return;
    saga.romance(kind, n, lines, () => note(id, key), () => story.play([['Narrator', 'You stop. No pressure; the moment ends there.']]));
  };
  const talk = (id, lines, key) => {
    story.play(lines, { scene: true, done: () => {
      note(id, key);
      if (key === 'public-affection' && life && life.witnessed && figure) life.witnessed(id, 'publicAffection', figure);
    } });
  };
  function options(id, n) {
    if (AGE.minor || !n) return [];
    const name = n.name || 'Your companion';
    return [
      ['A lingering, unhurried kiss', () => play(id,n,'deepkiss',[['Aiko','May I kiss you for a little longer?'],[name,'Yes. We can take our time.'],['Narrator','You share a lingering kiss, pause to smile, and stay close.']],'lingering-kiss')],
      ['Practice a partner spin', () => play(id,n,'partnerSpin',[['Aiko','Show me that turn again?'],[name,'Take my hand. I will guide the spin, and we can stop whenever you like.'],['Narrator','You practise a playful turn together, laughing when you lose the beat.']],'partner-spin')],
      ['Sit close together', () => play(id,n,'lapSit',[['Aiko','May I sit close?'],[name,'Of course. Take your time.'],['Narrator','You settle beside each other, sharing a quiet moment.']],'lap-sitting-romance')],
      ['Tender neck-side kiss', () => play(id,n,'neckKiss',[['Aiko','Would a kiss here be all right?'],[name,'Yes. A gentle one.'],['Narrator','A brief, affectionate kiss, then you pause and smile.']],'neck-kiss')],
      ['Cuddle under a blanket', () => play(id,n,'blanketCuddle',[['Aiko','There is room under the blanket. Want to share?'],[name,'Only if you are comfortable too.'],['Narrator','You cuddle beneath the blanket, warm and unhurried.']],'blanket-cuddle')],
      ['Choose sleepwear together', () => {
        const looks=[['Starry pyjamas','sleepwear'],['Midnight lounge suit','midnight'],['Silk robe','silkrobe'],['Satin jumpsuit','jumpsuit'],['Keep current outfits',null]];
        story.choose('Pick a comfortable evening look together.',looks.map(v=>v[0]),i=>{
          const outfit=looks[i][1], owned=outfit && ((save.outfits||{})[outfit]);
          if(outfit && owned && wear) wear(outfit);
          const line=outfit ? owned ? 'The '+OUTFITS[outfit][0]+' feels cosy. Let us get comfortable.' : 'I would like to try the '+OUTFITS[outfit][0]+'. I will unlock it in the wardrobe shop first.' : 'Let us stay as we are.';
          talk(id,[['Aiko',line],[name,owned?'That look suits you. I like seeing you comfortable.':'Wear whatever makes you comfortable.']],'sleepwear-choice');
        });
      }],
      ['Playful lap-dance scene', () => play(id,n,'lapDance',[['Aiko','Would you enjoy a playful dance? You can say no.'],[name,'I would. Keep it fun.'],['Narrator','You share a playful, close dance; either of you can stop at any time.']],'lap-dance-scene')],
      ['Close rhythmic dance', () => play(id,n,'closeDance',[['Aiko','Shall we dance a little closer?'],[name,'Yes, as long as we both like the pace.'],['Narrator','You move together to the rhythm, checking in with each other.']],'close-dance')],
      ['Secret messages & hidden flirting', () => story.choose('A private message appears on the companion’s phone.', ['Read it together','Ask who sent it','Respect their privacy','Admit you hid a flirtatious message'], i => {
        const d=drama(); d[id]=d[id]||{ trust: 0, jealousy: 0 }; const agreement=(save.relationshipAgreements||{})[id]||'undecided';
        d[id].secretMessageChoice=['shared','asked','respected','admitted'][i];
        if(i===3 && agreement==='exclusive'){d[id].trust=Math.max(0,(d[id].trust||0)-8);d[id].jealousy=Math.min(100,(d[id].jealousy||0)+8);}
        else if(i===3 && agreement==='open') d[id].trust=Math.min(100,(d[id].trust||0)+3);
        else if(i!==3) d[id].trust=Math.min(100,(d[id].trust||0)+2);
        keep();
        talk(id,[['Aiko',['Can we read it together?','Who sent this message?','I will respect your privacy.','I should tell you honestly: I hid a flirtatious message.'][i]],
          [name,i===3?(agreement==='exclusive'?'I am hurt that you hid it after we agreed to be exclusive.':agreement==='open'?'Thank you for being honest. Let us keep our agreement clear.':'Thank you for telling me. We should discuss what we both expect.') : ['Thank you for being open with me.','I will explain honestly.','I appreciate that.'][i]]],'secret-message');
      })],
      ['Talk about romantic preferences', () => story.choose('What would you like to discuss?', ['Favourite affectionate gestures','Romantic daydreams','Personal boundaries'], i => talk(id,[['Aiko',['What little gestures make you feel loved?','What would your perfect romantic evening look like?','What boundaries help you feel safe?'][i]],[name,['Thoughtful touches and unhurried time.','Somewhere quiet, with no pressure.','Honesty, patience and being able to say no.'][i]]],'romantic-preferences'))],
      ['React to their outfit', () => {
        const outfit=wearing ? wearing() : null, label=outfit && OUTFITS[outfit] ? OUTFITS[outfit][0] : 'outfit';
        const prefs=(save.romancePreferences||{})[id]||{}, reply=prefs.affection==='playful'?'You are trying to make me blush. It is working.':'You noticed. I chose it hoping you might.';
        talk(id,[['Aiko','That '+label+' really suits you. You look wonderful.'],[name,reply]],'outfit-compliment');
      }],
      ['A more expressive romantic moment', () => play(id,n,'kiss',[['Narrator','A warm smile, a soft breath and a lingering pause.'],['Aiko','I like being this close to you.'],[name,'Then let us stay here a little longer.']],'expressive-romance')],
      ['Unexpected interruption', () => talk(id,[['Narrator','A friend approaches and interrupts your quiet moment.'],[name,'We can continue later. I would rather not rush this.'],['Aiko','Of course. We will find another moment.']],'romance-interruption')],
      ['Morning-after conversation', () => talk(id,[['Narrator','Morning light reaches the room. You share a quiet conversation about the night before.'],[name,'How are you feeling about everything?'],['Aiko','Good. And I am glad we can talk openly.']],'morning-after-talk')],
      ['Apologise & reconcile', () => story.choose('How will you try to repair the relationship?', ['Offer a sincere apology','Listen without defending yourself','Agree on clearer boundaries'], i => {
        const d=drama(); d[id]=d[id]||{}; d[id].reconciliation=['apology','listening','boundaries'][i];
        talk(id,[['Aiko',['I am sorry. I should have been more thoughtful.','I want to hear how this affected you.','Let us agree on boundaries we both understand.'][i]],[name,['Thank you for saying that.','That is what I needed most.','We can work on this together.'][i]]],'reconciliation');
      })],
      ['Let them plan a surprise', () => talk(id,[[name,'I planned a little surprise for us. No pressure: just a quiet dance and a favourite drink.'],['Aiko','You thought of this yourself? That is lovely.']],'npc-initiated-romance')],
      ['Build our relationship profile', () => story.choose('What makes this relationship feel right to you?', ['Gentle and reassuring affection','Playful and spontaneous affection','Quiet and private dates','Lively and social dates','Always ask before a new kind of touch','Keep private moments private'], i => {
        const all=save.romancePreferences||(save.romancePreferences={}), p=all[id]||(all[id]={});
        const keys=['affection','affection','dates','dates','boundaries','boundaries'], vals=['gentle','playful','quiet','social','ask-first','privacy'];
        p[keys[i]]=vals[i]; p.updated=Date.now(); keep();
        const replies=['I like knowing you will be gentle and patient.','I like when we can laugh and surprise each other.','A quiet evening together is my favourite.','I love going out and meeting people with you.','I will always check in. Your comfort matters.','I will respect what we choose to keep between us.'];
        talk(id,[['Aiko','I want us to understand what feels good and safe for both of us.'],[name,replies[i]]],'romantic-preferences');
      })],
      ['A story from their past', () => {
        const all=save.companionHistories||(save.companionHistories={}), h=all[id]||(all[id]={chapter:0});
        const chapters=[
          [['Aiko','What was your first real crush like?'],[name,'I was young enough to mistake a grand gesture for kindness. I learned that being listened to matters more.']],
          [['Aiko','Have you ever kept a relationship secret?'],[name,'Once. It made every ordinary day feel complicated. I would rather choose honesty now.']],
          [['Aiko','What did you learn from your hardest goodbye?'],[name,'That missing someone does not mean the relationship was right. I try to remember both truths.']],
          [['Aiko','What would you want our future to feel like?'],[name,'Safe enough to be honest, exciting enough to keep choosing each other.']]
        ];
        const lines=chapters[Math.min(h.chapter,chapters.length-1)]; h.chapter=Math.min(h.chapter+1,chapters.length-1); keep(); talk(id,lines,'companion-history');
      }],
      ['Secret-affair story arc', () => {
        const all=save.affairStories||(save.affairStories={}), a=all[id]||(all[id]={stage:0});
        const agreement=(save.relationshipAgreements||{})[id]||'undecided';
        const stages=[
          {q:'A familiar stranger sends a flirtatious invitation. What do you do?',opts:['Tell your partner','Reply with a clear boundary','Hide the message']},
          {q:'Your partner notices the conversation continuing. How do you respond?',opts:['Show the messages','Explain honestly','Delete them and deny it']},
          {q:'The truth is out. What happens next?',opts:['Reaffirm exclusivity','Agree on open boundaries','Take time apart']}
        ];
        const stage=Math.min(a.stage,2), s=stages[stage];
        story.choose(s.q,s.opts,(choice)=>{
          a.choices=a.choices||[]; a.choices.push(choice); a.stage=Math.min(3,a.stage+1);
          const d=drama(); d[id]=d[id]||{trust:0,jealousy:0};
          if(stage===0 && choice===2){d[id].trust=Math.max(0,(d[id].trust||0)-7);d[id].jealousy=Math.min(100,(d[id].jealousy||0)+6);}
          else if(choice===0){d[id].trust=Math.min(100,(d[id].trust||0)+4);}
          if(stage===2){save.relationshipAgreements=save.relationshipAgreements||{};save.relationshipAgreements[id]=['exclusive','open','undecided'][choice];a.ending=['exclusive-recommitment','open-agreement','time-apart'][choice];}
          keep();
          const lines=[
            [['Aiko','Someone has been flirting with me. I wanted you to hear it from me.'],[name,'Thank you for trusting me with that. Let us decide together what is okay.']],
            [['Aiko','I should have been clearer about this sooner.'],[name,'I need honesty more than a perfect answer. Tell me what happened.']],
            [['Aiko','I do not want us to drift into an agreement we never made.'],[name,choice===0?'Then let us choose each other clearly.':choice===1?'Then let us agree on boundaries and keep communicating.':'I need time. We can talk again when we are ready.']]
          ][stage];
          if(choice===2 && stage<2) lines[1][1]='I am hurt by the secrecy. I need us to talk honestly.';
          talk(id,lines,'affair-story-'+stage);
        });
      }],
      ['Pillow-talk & tomorrow plans', () => play(id,n,'bedtalk',[['Narrator','You settle against the pillows, the room quiet around you.'],['Aiko','What is one thing you want us to do tomorrow?'],[name,'Something ordinary, together. We do not need to make every moment extraordinary.']],'pillow-talk')],
      ['Show affection in public', () => talk(id,[['Aiko','Would you mind if I held your hand here?'],[name,'Not at all. I am happy to be seen with you.'],['Narrator','Nearby friends notice the affectionate moment and exchange knowing smiles.']],'public-affection')]
    ];
  }
  return { options };
}
