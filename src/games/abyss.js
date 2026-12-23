/* The Spiral Abyss: twelve floors of three chambers. In a chamber, name*n is that many enemies, @id is a duel with an echo of
   that character and !id is a boss. weak is the element enemies on the floor take extra damage from. */
const W = ['Fire', 'Ice', 'Volt', 'Water', 'Wind', 'Stone'];
const F = (name, weak, ...rooms) => ({ name, weak, rooms, text: 'Weak to ' + W[weak] });
export const FLOORS = [
  F('First Step', 0, 'slime*4', 'wisp*4', 'brute*1 slime*3'), F('Echoing Stair', 1, 'slime*3 wisp*2', 'hollow*3', '@taro'), F('Colossus Landing', 3, 'brute*2', 'hollow*4', '!sand'),
  F('Drowned Gallery', 2, 'wisp*5', 'hollow*3 brute*1', '@marisol'), F('Hall of Masks', 4, 'hollow*5', '@dorian', '@vex'), F('Frozen Turn', 0, 'hollow*4 wisp*2', '@sora', '!frost'),
  F('Clockwork Dark', 3, 'brute*3 wisp*2', '@zia', '!neon'), F('Twin Blades', 5, 'hollow*6', '@kael @rin', '@nyx'), F('Caldera Step', 1, 'brute*3 hollow*3', '@ashen', '!ember'),
  F('Court of Thorns', 0, 'hollow*6 wisp*2', '@kazan', '!grove'), F('Above the Storm', 5, 'brute*4 hollow*2', '@orin @rhea', '!skyreach'), F('The King\'s Echo', 2, '@isolde @nyx', '!queen', '!king')
];
/* one star for clearing, more for speed; the limits are set in admin */
export const starsFor = (time, conf) => 1 + (time <= conf.abyssPar2 ? 1 : 0) + (time <= conf.abyssPar3 ? 1 : 0);
export const parse = (room) => room.split(' ').map((w) => (w[0] === '@' ? { duel: w.slice(1) } : w[0] === '!' ? { boss: w.slice(1) } : { kind: w.split('*')[0], n: Number(w.split('*')[1]) || 1 }));
