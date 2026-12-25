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
      ['Sit close together', () => play(id,n,'lapSit',[['Aiko','May I sit close?'],[name,'Of course. Take your time.'],['Narrator','You settle beside each other, sharing a quiet moment.']],'lap-sitting-romance')],
      ['Tender neck-side kiss', () => play(id,n,'neckKiss',[['Aiko','Would a kiss here be all right?'],[name,'Yes. A gentle one.'],['Narrator','A brief, affectionate kiss, then you pause and smile.']],'neck-kiss')],
      ['Cuddle under a blanket', () => play(id,n,'blanketCuddle',[['Aiko','There is room under the blanket. Want to share?'],[name,'Only if you are comfortable too.'],['Narrator','You cuddle beneath the blanket, warm and unhurried.']],'blanket-cuddle')],
      ['Choose sleepwear together', () => story.choose('Pick a comfortable evening look together.', ['Wear Midnight lounge set','Wear Rose robe set','Keep current outfits'], i => {
        const outfit=['midnight','silkrobe',null][i], owned=outfit && ((save.outfits||{})[outfit]);
        if(outfit && owned && wear) wear(outfit);
        const line=outfit ? owned ? 'The '+OUTFITS[outfit][0]+' feels cosy. Let us get comfortable.' : 'I would like to try the '+OUTFITS[outfit][0]+'. I will unlock it in the wardrobe shop first.' : 'Let us stay as we are.';
        talk(id,[['Aiko',line],[name,'Wear whatever makes you comfortable.']],'sleepwear-choice');
      })],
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
      ['React to their outfit', () => { const outfit=wearing ? wearing() : null, label=outfit && OUTFITS[outfit] ? OUTFITS[outfit][0] : 'outfit'; talk(id,[['Aiko','That '+label+' really suits you. You look wonderful.'],[name,'You noticed. I chose it hoping you might.']],'outfit-compliment'); }],
      ['A more expressive romantic moment', () => play(id,n,'kiss',[['Narrator','A warm smile, a soft breath and a lingering pause.'],['Aiko','I like being this close to you.'],[name,'Then let us stay here a little longer.']],'expressive-romance')],
      ['Unexpected interruption', () => talk(id,[['Narrator','A friend approaches and interrupts your quiet moment.'],[name,'We can continue later. I would rather not rush this.'],['Aiko','Of course. We will find another moment.']],'romance-interruption')],
      ['Morning-after conversation', () => talk(id,[['Narrator','Morning light reaches the room. You share a quiet conversation about the night before.'],[name,'How are you feeling about everything?'],['Aiko','Good. And I am glad we can talk openly.']],'morning-after-talk')],
      ['Apologise & reconcile', () => story.choose('How will you try to repair the relationship?', ['Offer a sincere apology','Listen without defending yourself','Agree on clearer boundaries'], i => {
        const d=drama(); d[id]=d[id]||{}; d[id].reconciliation=['apology','listening','boundaries'][i];
        talk(id,[['Aiko',['I am sorry. I should have been more thoughtful.','I want to hear how this affected you.','Let us agree on boundaries we both understand.'][i]],[name,['Thank you for saying that.','That is what I needed most.','We can work on this together.'][i]]],'reconciliation');
      })],
      ['Let them plan a surprise', () => talk(id,[[name,'I planned a little surprise for us. No pressure: just a quiet dance and a favourite drink.'],['Aiko','You thought of this yourself? That is lovely.']],'npc-initiated-romance')],
      ['Show affection in public', () => talk(id,[['Aiko','Would you mind if I held your hand here?'],[name,'Not at all. I am happy to be seen with you.'],['Narrator','Nearby friends notice the affectionate moment and exchange knowing smiles.']],'public-affection')]
    ];
  }
  return { options };
}
