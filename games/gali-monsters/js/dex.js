// The rule book: 15 types, moves, 300 original species, items, natures. Pure data and arithmetic.
export const TYPES = { Masti: '#8a7866', Aag: '#d9532b', Paani: '#2478b8', Patta: '#3f8b2f', Bijli: '#c79a06', Mitti: '#9a5a2c', Hawa: '#5f8fc4', Baraf: '#3a9fb5', Zehar: '#8a3fa0', Keeda: '#7d8f1e', Raat: '#4a3a86', Loha: '#66737d', Dimaag: '#c93a78', Pehelwan: '#a8362c', Naag: '#1f7a6a' };
const UP = { Masti: 'Raat', Aag: 'Patta Keeda Baraf Loha', Paani: 'Aag Mitti', Patta: 'Paani Mitti', Bijli: 'Paani Hawa', Mitti: 'Aag Bijli Zehar Loha', Hawa: 'Patta Keeda Pehelwan', Baraf: 'Patta Mitti Hawa Naag', Zehar: 'Patta Paani', Keeda: 'Patta Dimaag Raat', Raat: 'Dimaag Raat', Loha: 'Baraf Keeda', Dimaag: 'Pehelwan Zehar', Pehelwan: 'Masti Loha Baraf Raat', Naag: 'Naag' };
const DN = { Masti: 'Loha Mitti', Aag: 'Aag Paani Mitti Naag', Paani: 'Paani Patta Naag', Patta: 'Aag Patta Zehar Hawa Keeda Loha', Bijli: 'Bijli Patta Naag', Mitti: 'Patta Keeda', Hawa: 'Bijli Loha', Baraf: 'Aag Paani Baraf Loha', Zehar: 'Zehar Mitti Loha', Keeda: 'Aag Hawa Zehar Loha', Raat: 'Pehelwan Masti', Loha: 'Aag Paani Bijli Loha', Dimaag: 'Dimaag Loha', Pehelwan: 'Hawa Zehar Dimaag', Naag: 'Loha' };
const NO = { Bijli: 'Mitti', Mitti: 'Hawa' };
export const effect = (t, types) => types.reduce((m, d) => m * (NO[t] === d ? 0 : UP[t].includes(d) ? 1.6 : DN[t].includes(d) ? .6 : 1), 1);
export const strongAgainst = (t) => UP[t].split(' ');

// name, type, power, accuracy, uses, look, extra. st: status [name, chance]; up/dn: stat steps; heal; drain; rec: recoil; crit; pri; weather
const MV = `Dhakka Mukki|Masti|40|100|35|hit
Poonchh Chaanta|Masti|60|100|25|hit
Seeti Maar|Masti|65|95|20|mind|st:chakkar,20
Dhamaal|Masti|85|95|15|hit
Hangama|Masti|120|90|8|hit|rec:.25
Muh Chidhana|Masti|0|100|25|dark|dn:def,1
Uchhal Kood|Masti|0|100|20|buff|up:atk,1
Tez Kadam|Masti|40|100|25|slash|pri:1
Aaraam|Masti|0|100|8|heal|heal:.5
Chingaari|Aag|40|100|30|flame|st:jala,10
Garam Chhalka|Aag|60|100|22|splash|st:jala,20
Tandoor|Aag|85|95|14|flame|st:jala,10
Jwala Toofan|Aag|115|85|6|flame|st:jala,20
Dhoop Sek|Aag|0|100|15|buff|up:spa,1|up2:atk,1
Tapan|Aag|0|85|15|flame|st:jala,100
Chhapaak|Paani|40|100|30|splash
Pichkari|Paani|60|100|22|splash
Baadh|Paani|85|95|14|splash
Nadi Toofan|Paani|115|85|6|splash
Thandi Phuhaar|Paani|0|100|10|heal|heal:.4
Baarish Bulao|Paani|0|100|5|splash|weather:rain
Patta Phenk|Patta|40|100|30|leaf
Kadwa Patta|Patta|60|100|22|leaf|crit:1
Bel Jakad|Patta|75|100|14|leaf|drain:.5
Jungle Raj|Patta|115|90|6|leaf
Neem Ras|Patta|0|100|10|heal|heal:.35|cure:1
Neend Beej|Patta|0|75|12|leaf|st:neend,100
Jhatka|Bijli|40|100|30|spark|st:sunn,10
Taar Kaat|Bijli|62|100|22|spark|st:sunn,10
Gaaj|Bijli|90|95|12|spark|st:sunn,15
Transformer Phaad|Bijli|120|75|6|spark|st:sunn,30
Voltage Up|Bijli|0|100|15|buff|up:spa,2
Load Shedding|Bijli|0|100|15|dark|dn:acc,1|dn2:atk,1
Dhool Uda|Mitti|38|100|28|rock|dn:acc,1,30
Matka Slam|Mitti|60|100|22|rock
Zameen Hila|Mitti|90|100|12|rock
Pahaad Tod|Mitti|115|85|6|rock
Pakki Mitti|Mitti|0|100|18|buff|up:def,1|up2:spd,1
Hawa Jhonka|Hawa|40|100|30|wind
Manjha Cut|Hawa|60|100|22|slash|crit:1
Aandhi|Hawa|85|95|14|wind|st:chakkar,10
Aasmaan Phaad|Hawa|115|85|6|wind
Oonchi Udaan|Hawa|0|100|15|buff|up:spe,2
Thandi Phoonk|Baraf|40|100|30|ice|st:jama,8
Gola Maar|Baraf|60|100|22|ice
Himpaat|Baraf|88|95|12|ice|st:jama,12
Barfeela Toofan|Baraf|115|75|6|ice|st:jama,15
Kohra|Baraf|0|100|15|ice|dn:acc,2
Dank|Zehar|40|100|30|poison|st:zehar,30
Zehreeli Phuhaar|Zehar|64|100|20|poison|st:zehar,20
Kaala Dhuaan|Zehar|82|95|14|poison|st:zehar,20
Zehar Baadh|Zehar|110|80|6|poison|st:zehar,40
Zehar Chakh|Zehar|0|90|12|poison|st:zehar,100
Kaatna|Keeda|40|100|30|hit
Bhinbhinaahat|Keeda|60|100|20|mind|st:chakkar,15
Jhund Hamla|Keeda|82|95|14|slash
Keeda Raj|Keeda|105|85|7|slash
Jaala|Keeda|0|95|18|dark|dn:spe,2
Parchhai Panja|Raat|40|100|30|slash
Andhera Panja|Raat|62|100|20|slash|crit:1
Daraavna Sapna|Raat|82|95|14|dark|st:neend,8
Amavas|Raat|112|88|6|dark
Bhootiya Hasi|Raat|0|100|12|mind|st:chakkar,100
Lori|Raat|0|70|12|mind|st:neend,100
Tann|Loha|42|100|28|metal
Chimta Daab|Loha|64|100|20|metal|dn:def,1,25
Hathauda|Loha|86|90|14|metal
Rail Takkar|Loha|118|85|6|metal|rec:.2
Zang Rodhak|Loha|0|100|15|buff|up:def,2
Ulta Sawaal|Dimaag|40|100|28|mind
Dimaag ka Dahi|Dimaag|64|100|20|mind|st:chakkar,20
Shatranj Chaal|Dimaag|86|100|12|mind
Maha Gyaan|Dimaag|112|88|6|mind
Dhyaan|Dimaag|0|100|12|buff|up:spa,1|up2:spd,1
Thappad|Pehelwan|42|100|28|hit
Dhobi Pachaad|Pehelwan|66|95|20|hit
Dangal Daav|Pehelwan|88|95|12|hit
Mahadangal|Pehelwan|118|80|6|hit
Dand Baithak|Pehelwan|0|100|15|buff|up:atk,2
Phunkaar|Naag|44|100|28|dark
Ajgar Lapet|Naag|66|95|18|hit|dn:spe,1,30
Ajgar Jakad|Naag|88|95|12|hit
Naag Raj|Naag|118|85|6|flame|rec:.15
Kenchuli|Naag|0|100|10|heal|heal:.35|cure:1
Taara Toota|Raat|90|100|10|spark
Kahaani Khatam|Dimaag|130|90|5|mind
Megh Garajna|Bijli|120|95|5|spark|st:sunn,30
Suraj Nach|Aag|120|95|5|flame|st:jala,30
Barfeeli Dahaad|Baraf|120|95|5|ice|st:jama,20
Patal Kampan|Mitti|120|95|5|rock
Samundar Mann|Paani|120|95|5|splash|dn:spa,1
Kaali Dahaad|Raat|120|95|5|dark|st:chakkar,20
Kaat|Patta|55|100|20|slash
Dhakka|Pehelwan|60|100|18|rock
Roshni|Bijli|50|100|20|spark|dn:acc,1
Tairna|Paani|70|100|16|splash
Udaan|Hawa|72|95|16|wind
Chillam Chilli|Masti|25|95|15|hit|multi:2,4
Gali Ka Raja|Masti|100|95|8|hit|up:atk,1,40
Koyla Barsaat|Aag|28|95|14|flame|multi:2,4
Bhatti Bhadak|Aag|100|90|8|flame|dn:def,1,30
Lapat|Aag|50|100|22|slash|pri:1
Bhanwar|Paani|70|100|14|splash|dn:spe,1,60
Boond Baan|Paani|26|95|15|splash|multi:2,5
Jad Pakad|Patta|68|100|15|leaf|dn:spe,1,100
Phool Dhamaka|Patta|98|95|8|leaf|dn:spd,1,20
Chaska|Bijli|50|100|20|spark|pri:1
Bijli Ki Taar|Bijli|78|100|13|spark|drain:.33
Ret Ka Bhanwar|Mitti|75|95|14|rock|dn:acc,1,60
Kankad Barsaat|Mitti|27|92|15|rock|multi:2,5
Pankh Vaar|Hawa|74|100|15|slash|crit:1
Chakravaat|Hawa|100|85|8|wind|dn:spd,1,30
Baraf Ka Bhala|Baraf|72|100|14|ice|crit:1
Jamti Saans|Baraf|60|100|18|ice|dn:spe,1,100
Neela Zehar|Zehar|100|85|8|poison|st:zehar,50
Zehar Ki Chuski|Zehar|70|100|13|poison|drain:.5
Ankh Phod|Keeda|68|100|15|slash|crit:1
Resham Jaal|Keeda|55|100|18|leaf|dn:spe,2,100
Chhaya Chhalaang|Raat|72|100|15|dark|pri:1
Aadhi Raat|Raat|100|90|8|dark|dn:spd,1,40
Loha Chakkar|Loha|78|95|13|metal|crit:1
Kawach Tod|Loha|66|100|15|metal|dn:def,1,60
Paheli|Dimaag|70|100|14|mind|st:chakkar,30
Sapna Chor|Dimaag|80|100|10|mind|drain:.5
Dhobi Pachhad|Pehelwan|78|100|13|hit|dn:spe,1,40
Akhri Daanv|Pehelwan|112|85|6|hit|rec:.2
Naagphani|Naag|72|100|14|poison|st:sunn,20
Naagraj Krodh|Naag|102|90|7|slash|up:atk,1,30
Rang Barse|Masti|80|100|10|mind|st:chakkar,30
Chaand Raat|Raat|80|100|10|dark|drain:.4
Modak Prahaar|Masti|80|100|10|hit|up:def,1,50
Phuljhadi|Aag|80|100|10|spark|st:jala,30
Manjha Jaal|Hawa|80|100|10|slash|dn:spe,1,100
Ghanti Naad|Loha|80|100|10|mind|dn:spa,1,100`;
export const MOVES = {}; for (const l of MV.split('\n')) { const [name, type, pow, acc, pp, fx, ...ex] = l.split('|'), m = MOVES[name] = { name, type, pow: +pow, acc: +acc, pp: +pp, fx, phys: /hit|slash|rock|metal/.test(fx) }; for (const e of ex) { const [k, v] = e.split(':'); m[k] = isNaN(+v) ? (v.includes(',') ? v.split(',').map(q => isNaN(+q) ? q : +q) : v) : +v; } }
export const STATUS = { jala: ['Jala hua', '#d9532b'], zehar: ['Zehar', '#8a3fa0'], sunn: ['Sunn', '#c79a06'], neend: ['Neend', '#66737d'], jama: ['Jama hua', '#3a9fb5'], chakkar: ['Chakkar', '#c93a78'] };

// name ; types ; role ; evolves (level, item or bond) ; body ; size ; found (region letter + place, n night, d day, x rain) ; rarity 1 common to 5 ; note
const SP = `Chaiku;Aag Paani;spa;16;@chaiku;.62;Ms Bs;3;Born from the first cup of the morning. It leaves when the chai goes cold, so nobody lets the chai go cold.
Kadakchai;Aag Paani;spa;34;obj k:kettle c:#b9bcc0/#8a4a1c/#d9532b x:steam arm:1;.82;-;4;Boils when insulted. Two spoons of sugar calm it down.
Chaibadshah;Aag Paani;spa;;obj k:samovar c:#d39a2e/#7a1420/#fff2d8 x:steam,crown,mooch arm:1;1.15;-;5;Has served tea to four generations and remembers who still owes money.
Bijlu;Bijli Hawa;spe;17;@bijlu;.6;Ms Mr Bs Br;3;A crow that sat on the wrong wire and liked it. Its two-pin tail fits most sockets. Please do not test this.
Taarkauwa;Bijli Hawa;spe;35;bird c:#1b2a4e/#8794ad/#5fe3ff crest:spike tail:plug wing:big bk:long glow:1;.85;Br Mr;4;Untangles street wires at night, then tangles them again for fun.
Bijlibaaz;Bijli Hawa;spe;;bird c:#14203c/#5fe3ff/#ffd24a crest:bolt tail:fork wing:big bk:hook leg:.16 glow:1;1.15;-;5;When it lands, three streets lose power and one gains cable TV.
Matkoo;Mitti Paani;def;16;@matkoo;.72;Ms Bs;3;Carries a painted matka instead of a shell. The water inside stays cold even in June.
Ghadoor;Mitti Paani;def;34;quad c:#b98a5a/#e8d2a8/#a8431f back:pots ear:none tail:stub sn:.05 hr:.15 r:.19 pat:none;.95;-;4;Two pots, one for water and one for gossip.
Surahiraj;Mitti Paani;def;;quad c:#9c6a42/#ead9b4/#8a3018 back:surahi ear:none tail:club horn:up x:sash r:.22 lt:.075 hr:.16;1.25;-;5;Its long-necked surahi has never once run dry, not even in the drought year.
Natkhat;Masti Pehelwan;atk;18;@natkhat;.8;Ms Bs Hs Mr Br Hr Js;3;Steals bananas, spectacles and one chappal at a time. It returns the chappal only if you say sorry.
Langoorma;Masti Pehelwan;atk;36;biped c:#8f8a82/#e4dccb/#2a2320 face:#2a2320 ear:round tail:long x:scarf arm:.3 fur:.03;1;-;4;Can cross the whole city without touching the ground or paying for a bus.
Hullardada;Masti Pehelwan;atk;;biped c:#6e6a66/#f0e6d0/#c9185b face:#2a2320 ear:round tail:long x:scarf,specs back:mane arm:.36 bw:.22 fur:.04;1.3;-;5;Every rooftop is his. He lets you use yours as a courtesy.
Patangi;Hawa Masti;spe;18;@patangi;.75;Mr Br;3;Every kite that is cut goes somewhere. The lucky ones grow a face and come back angry.
Manjhira;Hawa Masti;spe;36;kite c:#1b8f8a/#f39a12/#d81f6a n:2;.95;-;4;Its string is sharper than your maths teacher.
Gaganpatang;Hawa Naag;spe;;kite c:#d81f6a/#ffd24a/#6a3a9a n:3 crown:1;1.3;-;5;The one kite nobody has cut since 1974.
Neemli;Patta Zehar;spd;17;@neemli;.6;Mg Kg;2;Tastes terrible and knows it. Dadi says one leaf from its tail fixes any stomach.
Neemgirgit;Patta Zehar;spd;35;frog c:#5c9a34/#d9dd9a/#8a3fa0 tail:curl back:leaf crest:1 pat:stripe eyes:big;.9;-;4;Changes colour to match whichever wall you are leaning on.
Kadwasaur;Patta Zehar;spd;;quad c:#3f7a2a/#c9d07a/#8a3fa0 back:tree tail:leaf horn:up sn:.1 r:.21 lt:.08 pat:spot;1.35;-;5;A whole neem tree with legs. Villages follow it around for the shade.
Bhaunku;Masti;atk;18;quad c:#c98a4a/#f3e3c4/#5a3420 ear:flop tail:curl pat:patch x:collar fur:.018;.6;Ms Bs Ks Ss;1;Belongs to nobody and everybody. Has eleven names and answers to all of them.
Galisher;Masti Pehelwan;atk;36;quad c:#b06f34/#efdcb8/#3c2214 ear:point tail:curl pat:patch x:scarf r:.17 fur:.024;.9;-;3;Knows every scooter in the lane by sound and disapproves of two.
Pahredaar;Masti Loha;atk;;quad c:#7a4a26/#e8d2a8/#66737d ear:point tail:bushy x:armor back:mane r:.2 lt:.07 fur:.035;1.2;-;5;Has not slept since the bicycle theft of last winter.
Raatori;Raat;spa;item:chaand;@raatori;1.25;-;5;The cat that walks across every road first. It collects stories because it has nobody to tell them to.
Chandratori;Raat Dimaag;spa;;quad c:#1e1640/#6a4ab0/#ffe08a ear:point tail:long horn:moon pat:stars x:none len:.27 leg:.24 glow:1;1.45;-;5;The moon follows it home, not the other way round.
Kabutu;Masti Hawa;spe;14;bird c:#8f9aa8/#c8ced6/#4aa88a crest:none tail:short bk:short pat:band;.45;Ms Mr Bs Br Hr Ss;1;Will not move for a truck but flies off if you say hello.
Gutargoon;Masti Hawa;spe;30;bird c:#6f7c90/#b8c4d4/#3a9f86 tail:fan bk:short pat:band wing:big x:sash;.7;Br;2;Its love songs have three words and last four hours.
Shantidoot;Hawa Dimaag;spd;;bird c:#f2efe8/#ffffff/#d9b24a tail:fan crest:plume wing:big bk:short;1;-;4;Carries letters that arrive the day before they are written.
Gillu;Masti Patta;spe;15;quad c:#9c7a54/#efe2c8/#4a3322 ear:round tail:bushy pat:stripe sn:.03 leg:.08 r:.11 len:.13 hr:.12 fur:.02;.42;Mg Ms Kg Mr;1;Three stripes, two cheeks full, zero regrets.
Gillaudi;Masti Patta;spe;;biped c:#7a5434/#f3e6c8/#3a2414 ear:tuft tail:bushy pat:stripe arm:.2 x:sash fur:.03;.8;Kg;3;Buries walnuts and forgets them. Half the forest is its fault.
Machhru;Keeda Zehar;spe;20;bug c:#4a4a52/#b8b0a0/#c21f1a w:long bk:needle leg:6 seg:3;.4;Msn Gsn Ksn Jg;1;You heard it. You will not find it.
Bhinbhinak;Keeda Zehar;spe;;bug c:#33313c/#d9b24a/#c21f1a w:long bk:needle leg:6 seg:3 st:1 horn:up;.8;Gsn;3;Sleeps all day beside the cooler. Hunts at 2 a.m. precisely.
Jugni;Keeda Bijli;spa;19;bug c:#3a3226/#5a4a30/#c8ff5a w:round tailglow:1 seg:2 leg:6;.42;Mgn Kgn Ggn Mrn Jgn;2;Lights up when it hears its name. Pretends not to otherwise.
Jugnoor;Keeda Bijli;spa;;bug c:#2a2436/#7a5a2a/#e8ff7a w:round tailglow:1 seg:3 leg:6 horn:antler x:crown;.85;Kgn;4;One of these can light a wedding. Two can end one.
Titlu;Keeda;def;8;worm c:#8fbf3a/#e8e08a/#d9532b horn:up n:5;.42;Mg Kg Mrd Jg;1;Eats one leaf a day and complains about the other leaves.
Koshika;Keeda;def;16;pod c:#b8a05a/#8a7434/#d8c88a;.5;Kg;2;Do not disturb. It has an appointment.
Titlirani;Keeda Hawa;spa;;bug c:#3a2a3a/#e8478a/#ffb81f w:butter seg:2 leg:6 horn:curl;.85;Kgd;3;Lands only on people who are telling the truth.
Makdoo;Keeda Raat;atk;21;spider c:#5a3a4a/#c99ab0/#ffcf4a;.45;Hs HD Ms Jg;1;Owns the corner above your cupboard. Rent is one mosquito a week.
Jaalbaba;Keeda Raat;atk;;spider c:#2e2434/#8a5a9a/#ff7a3a st:1 x:mooch;1;HD;3;Weaves the news. Rarely wrong, always late.
Cheentu;Keeda Mitti;atk;20;bug c:#6a2a1a/#8a3a22/#3a1410 w:none seg:3 leg:6 horn:ant x:sugar;.38;Ms Bs Kg;1;Has carried your entire sugar jar away, one grain at a time.
Cheentaraja;Keeda Mitti;atk;;bug c:#3a1410/#a8431f/#ffb81f w:none seg:3 leg:6 horn:ant x:crown st:1;.95;Ks;3;Commands forty thousand and still stands in line.
Bichhkoo;Zehar Keeda;atk;24;crab c:#4a3a2a/#8a6a42/#8a3fa0 tail:sting;.5;Ks Hs Rs;2;Lives in the shoe you did not check.
Dankbichh;Zehar Loha;atk;;crab c:#241a2a/#66737d/#c93a78 tail:sting st:1 back:plates;1.05;Hs Rs;4;Its shadow alone has emptied a picnic.
Diyu;Aag Raat;spa;18;obj k:diya c:#b5613a/#e8a04a/#ffb84a x:flame arm:1 glow:1;.42;Msn Hs HD Mrn Hr;2;One small flame, extremely proud of it.
Laltenu;Aag Raat;spa;36;obj k:lantern c:#7a5a2a/#ffd98a/#d9532b x:flame arm:1 glow:1;.75;HD;3;Walks beside lost travellers and gives slightly wrong directions.
Jhoomarani;Aag Dimaag;spa;;obj k:jhoomar c:#d9b24a/#fff2d0/#ff9a3a float:.35 glow:1 x:crown;1.15;-;5;Hung in a palace for a century. Heard everything. Says nothing.
Seetiya;Loha Aag;def;25;obj k:cooker c:#c9ccd0/#17181a/#d9532b x:steam arm:1;.55;Bs Ms;2;Three whistles and the dal is done. Four and you should run.
Prasharak;Loha Aag;def;;obj k:cooker c:#9aa0a8/#7a1420/#ff8a3a x:steam,mooch arm:1 leg:2 st:1;1.15;-;4;Holds in every argument since 1998.
Samosu;Aag Mitti;hp;22;obj k:samosa c:#c8843a/#e8b46a/#5a9a2f arm:1;.45;Bs Ms Ss;1;Crisp outside, very emotional inside.
Samosaur;Aag Mitti;hp;;quad c:#b8702a/#e8b46a/#5a9a2f back:samosa ear:none tail:club horn:tri sn:.1 r:.22 lt:.085;1.25;-;4;Sixty-five million years old. Still best with green chutney.
Jalebu;Aag Naag;spa;24;snake c:#f08a1c/#ffc44a/#d8541a hood:0 coil:1;.5;Bs;2;Curled up once and never found the way out.
Imartinaag;Aag Naag;spa;;snake c:#d8541a/#ffb02a/#a81f3a hood:1 coil:1 st:1 pat:rings x:crown;1.2;-;4;Its trail is sticky and every ant in the state follows it.
Ladookoo;Masti;hp;20;blob c:#f2a51c/#ffd06a/#c23a24 pat:dots;.42;Bs Ms;1;Rolls into weddings uninvited. Nobody has ever minded.
Motichoorma;Masti Mitti;hp;;blob c:#e8841a/#ffc65a/#c9185b pat:dots x:pagdi,mooch arm:1;1.05;-;3;The groom's uncle. All the grooms.
Golgappu;Paani Masti;spe;22;blob c:#d9a85a/#f0d08a/#4a8a3a k:gol arm:1;.4;Bs Br Ss Ts;2;One bite. No second chances.
Paanipurak;Paani Zehar;spe;;blob c:#c8924a/#3f8b2f/#8a3fa0 k:gol arm:1 x:crown n:3;.95;-;4;The spice level is not a number. It is a warning.
Barfgolu;Baraf Masti;spa;24;obj k:gola c:#d81f6a/#f0f6fa/#2478b8 arm:1;.45;Bsd Ps;2;Three flavours, one stick, ten minutes to live. It spends them well.
Rangolaa;Baraf Masti;spa;;obj k:gola c:#d9532b/#ffd24a/#3f8b2f arm:1 x:crown,specs st:1;1.05;Ps;4;Melts upward. Scientists have stopped asking.
Kulfu;Baraf;def;26;obj k:kulfi c:#efe0b8/#d8b87a/#6fa63e arm:1;.45;Bsn Ps;2;Dense, slow and unbothered by summer.
Faloodant;Baraf Paani;def;;obj k:faluda c:#f2c4d0/#fff4e0/#d81f6a arm:1 x:crown;1.05;-;4;Served in a tall glass. Leaves when it wants.
Aamu;Patta Masti;hp;23;obj k:mango c:#f2a51c/#e0632a/#3f8b2f arm:1;.42;Kg Mg;1;Asleep eleven months a year. The twelfth is a riot.
Aamraj;Patta Masti;hp;;biped c:#f2b32a/#ffd98a/#3f7a2a ear:leaf x:crown,mooch arm:.22 bw:.24 tail:leaf;1.15;-;3;King of fruits. Has the paperwork.
Nariyalu;Patta Mitti;def;25;blob c:#6a4a2c/#a8845a/#3f8b2f k:coco arm:1;.45;Gs Ks Ts;2;Falls from great heights and asks if you are all right.
Nariyodha;Patta Pehelwan;def;;biped c:#5a3c22/#c8a878/#5a9a2f ear:leaf arm:.3 bw:.23 x:sash back:mane fur:.03;1.15;-;4;Cracks itself open before every fight, as a warm-up.
Mirchu;Patta Aag;atk;24;obj k:chilli c:#c21f1a/#e8472a/#3f8b2f arm:1;.4;Bs Kg Mr Br;2;Small. Green cousins say it is not that hot. They lie.
Bhutmirch;Aag Raat;atk;;ghost c:#c21f1a/#ff6a2a/#3f8b2f x:flame horn:up;1;-;4;Haunts the back of your throat until Tuesday.
Gendu;Patta;spd;item:suraj;plant c:#4f8a34/#f2a51c/#ffcf4a n:14;.4;Mg Kg Bs;1;Every garland is a family photo.
Gendarani;Patta Dimaag;spd;;plant c:#3f7a2a/#f08a12/#ffe08a n:22 x:crown arm:1 st:1;1;-;4;Weddings wait for her. She is always exactly on time.
Kamlu;Paani Patta;spd;26;plant c:#2f8f7a/#f0a0c0/#ffe08a n:9 pad:1;.45;Gw;2;Spotless, no matter what the pond has been up to.
Kamaldal;Paani Patta;spd;;plant c:#1f7a6a/#e8478a/#fff0c0 n:16 pad:1 arm:1 st:1;1;Gw;4;Closes at dusk with whoever is standing on it.
Bargadu;Patta Mitti;hp;30;quad c:#6a5038/#8a6a48/#5a9a34 back:bush ear:none tail:stub r:.17 lt:.06 pat:bark;.6;Kg Mg Jg;2;Puts down a new leg every monsoon.
Bargadbaba;Patta Mitti;hp;;quad c:#5a4230/#8a6a48/#4a8a2c back:tree ear:none tail:none r:.25 lt:.1 leg:.22 x:mooch pat:bark;1.6;-;5;Village meetings are held under him. He always votes last.
Mendhku;Paani;spa;16;frog c:#5f9a3c/#e8e8b0/#3f6a2a eyes:big;.42;Gw Ksx Msx Jw Jgx;1;Sings only when it rains. Then nobody sleeps.
Tarrtarr;Paani;spa;34;frog c:#3f8a5a/#f0e8b0/#f2a51c eyes:big pat:spot x:scarf;.75;Gw Jg;3;Its band has nine members and one song.
Mendhakraj;Paani Pehelwan;spa;;frog c:#2f7a5a/#f4e6a0/#c23a24 eyes:big pat:spot x:crown,mooch st:1;1.25;-;5;Predicts the monsoon. The weather office calls him.
Rohoo;Paani;atk;22;fish c:#8a9aa0/#e8dcc8/#c26a4a fin:1;.5;Gw Kw Jw Tw;1;Has escaped eleven curries.
Rohuraja;Paani Loha;atk;;fish c:#5a7a94/#f0e4c8/#d9a441 fin:2 x:crown,mooch st:1;1.2;Gw;3;Swims upstream out of spite.
Kekdu;Paani;def;24;crab c:#d8642a/#f0c08a/#7a2a14;.42;Gs Gw Tw Ts;1;Walks sideways and blames the road.
Kekdacharya;Paani Loha;def;;crab c:#7a2a3a/#c8a45a/#66737d x:specs,mooch st:1 back:plates;1.1;Gs;4;Teaches geometry. Only the sideways parts.
Susuri;Paani Dimaag;spd;28;fish c:#8fa0b0/#dce4ea/#c93a78 fin:1 k:dolphin;.65;Gw Tw;3;Blind, kind and always first to know when the river is upset.
Nadirani;Paani Dimaag;spd;;fish c:#5a7ab0/#e8eef4/#ffd98a fin:2 k:dolphin x:crown st:1;1.4;-;5;Boatmen touch the water twice for her. She counts.
Magru;Paani Naag;atk;30;quad c:#5a6a3a/#d0c88a/#3a4a24 sn:.17 sr:.055 leg:.07 len:.25 tail:thick back:spikes ear:none;.65;Gs Gw Jw;3;Smiles constantly. This is not a good sign.
Magarmachha;Paani Naag;atk;;quad c:#3a4a2c/#c8b878/#8a2a1a sn:.24 sr:.075 leg:.1 len:.32 r:.2 tail:thick back:spikes ear:none lt:.08;1.5;-;5;Has been floating beside that ghat longer than the ghat.
Kachhu;Paani Mitti;def;28;quad c:#7a8a4a/#dcd8a0/#6a5030 back:shell leg:.07 r:.16 ear:none tail:stub sn:.04 hr:.12;.5;Gs Gw Tw Jw;2;Won one race and has not run since.
Kachhuadhir;Paani Mitti;def;;quad c:#5a6a3a/#c8c08a/#4a3a28 back:shell2 leg:.12 r:.24 ear:none tail:club sn:.06 lt:.1;1.4;-;4;There is a small garden on its back, and someone tends it.
Bagulu;Paani Hawa;spe;27;bird c:#f0eee6/#ffffff/#e8a02a leg:.3 neck:.2 bk:long tail:short;.75;Gs Ks Jw;2;Stands on one leg to look innocent.
Bagulabhagat;Paani Hawa;spe;;bird c:#e4e8ee/#7a94b0/#e8842a leg:.36 neck:.26 bk:long crest:plume wing:big tail:fan;1.2;Gs;4;Looks deep in thought. It is thinking about fish.
Phanni;Zehar Naag;atk;22;snake c:#6a5a34/#e0cc8a/#2a2214 hood:1;.55;Ks Hs Rs Js;2;Dances because it likes to, not because of the flute.
Naagphan;Zehar Naag;atk;40;snake c:#3a4a2a/#d8c46a/#8a3fa0 hood:2 pat:rings;1;Hs Jg;4;Opens its hood indoors to dry the washing.
Naagmanik;Zehar Naag;atk;;snake c:#1e3a34/#e0c86a/#ff5a9a hood:2 pat:rings x:gem st:1 glow:1;1.45;-;5;The gem on its brow is real. So is the bite.
Nevlu;Pehelwan;spe;26;quad c:#9a7a4e/#d8c08a/#c23a24 ear:round tail:bushy sn:.09 leg:.09 len:.22 r:.1 hr:.11 fur:.02;.5;Ks Hs;2;Has a list of snakes. Works through it daily.
Nevlaveer;Pehelwan;spe;;biped c:#8a6438/#e4d09a/#c23a24 ear:round tail:bushy arm:.26 x:scarf,sash fur:.03;1;-;4;Undefeated. Mostly because it does not accept draws.
Chamgu;Raat Hawa;spe;24;bat c:#4a3a4a/#a88a9a/#d9532b;.42;Hsn HD Msn Mrn Brn Hrn Jgn Ssn;1;Sleeps upside down and thinks you are the strange one.
Chamkaal;Raat Hawa;spe;;bat c:#2a2030/#7a3a5a/#ff5a4a st:1 horn:up;1.05;HD;3;Turns a street quiet just by opening its wings.
Ulti;Dimaag Hawa;spa;27;bird c:#8a6a4a/#e8d8b8/#f2a51c face:owl crest:ears bk:short tail:short;.5;Msn Hsn Kgn Mrn Brn Rsn Jgn;2;Awake all night, asked for nothing, judged everything.
Ulloostaad;Dimaag Hawa;spa;;bird c:#6a4a34/#f0e2c4/#c23a24 face:owl crest:ears bk:short tail:fan wing:big x:specs;1.1;Hsn;4;Knows the answer. Wants to see your working.
Bhootu;Raat;spa;bond;ghost c:#dfe4f0/#ffffff/#6a4ab0;.5;Hsn HD Msn Hrn;2;Says boo. Then apologises.
Bhootraja;Raat;spa;;ghost c:#8a94c0/#e8ecff/#ffd24a x:crown,mooch st:1 glow:1;1.25;-;4;Only haunts houses with good Wi-Fi.
Taalu;Loha Raat;def;30;obj k:lock c:#c9973c/#8a5a24/#2a2214 arm:1;.42;Bsn Hs Ss;2;Its key is in the last place you will look.
Tijoreek;Loha Raat;def;;obj k:safe c:#4a5a5a/#c9973c/#a8362c arm:1 leg:2 st:1;1.25;HD;4;Full of everyone's secrets and one old coin.
Gajju;Mitti;hp;18;quad c:#8f8e94/#c0bcc0/#e0a0a0 ear:fan tr:1 tail:tuft r:.19 lt:.075 sn:.01 hr:.17;.7;Kg Ks Jg;2;Remembers your birthday. Everyone's birthday.
Gajvir;Mitti Pehelwan;hp;38;quad c:#7a7a84/#b8b4bc/#d9a441 ear:fan tr:1 tu:1 tail:tuft r:.23 lt:.095 x:sash sn:.01 hr:.19;1.15;-;4;Carried a stuck bus out of a ditch, passengers included.
Gajadhiraj;Mitti Loha;hp;;quad c:#5f6270/#d9a441/#a8203a ear:fan tr:1 tu:2 tail:tuft r:.27 lt:.115 leg:.22 x:armor,crown sn:.01 hr:.21;1.75;-;5;Doorways apologise to him.
Bhainsu;Mitti Paani;hp;32;quad c:#3a3a42/#5a5862/#d8c8a0 ear:flop horn:buff tail:tuft r:.21 lt:.075 sn:.09 sr:.075;.95;Ks Gs;1;In the pond. Will be in the pond tomorrow.
Bhainsabhari;Mitti Pehelwan;hp;;quad c:#26262e/#4a4a56/#e8dcc0 ear:flop horn:buff2 tail:tuft r:.26 lt:.1 sn:.1 sr:.085 x:bell back:mane;1.5;Kw;4;Traffic is something that happens around her.
Oontu;Mitti Aag;hp;30;quad c:#c99a5a/#e8cc98/#c23a24 ear:round tail:tuft back:hump leg:.3 neck:.2 sn:.09 lt:.045;.9;Hs Ks Rs Rg;2;Spits first, thinks later.
Oontraj;Mitti Aag;hp;;quad c:#b07a3a/#f0d8a8/#c9185b ear:round tail:tuft back:hump2 leg:.36 neck:.26 sn:.1 lt:.055 x:sash,bell;1.55;-;4;Has crossed the desert so often it charges the desert a toll.
Bakru;Masti Mitti;atk;22;quad c:#efe6d6/#ffffff/#6a5038 ear:flop horn:up tail:stub sn:.07 pat:patch x:bell;.6;Ks Ps Bs;1;Ate the homework. Ate the dog that ate the homework's lunch.
Bakraj;Masti Loha;atk;;quad c:#5a4636/#e8dcc8/#c8b48a ear:flop horn:ram tail:stub sn:.08 r:.19 back:mane x:beard fur:.03;1.15;Ps;3;Headbutted a wall into a door.
Baghu;Aag Masti;atk;20;quad c:#e0862a/#fbeed4/#2a1a10 ear:round tail:long pat:stripe r:.16 fur:.018;.7;Kgn Jgn;3;Practises roaring into an empty pot.
Baghdhaar;Aag Pehelwan;atk;40;quad c:#d8701c/#fbe8c8/#1e120a ear:round tail:long pat:stripe r:.19 lt:.07 back:mane fur:.026;1.2;-;4;The grass goes quiet a full minute before it arrives.
Baghraja;Aag Raat;atk;;quad c:#c8501a/#ffe2b0/#160c08 ear:round tail:flame pat:stripe r:.23 lt:.085 back:mane x:crown glow:1 fur:.035;1.65;-;5;Walks through fire to dry off after the rain.
Moru;Hawa Dimaag;spd;29;bird c:#2a7a8a/#8ad0c0/#d9b24a crest:fan tail:short neck:.08 leg:.14 bk:short;.55;Kg Hs Hr Jg Rg;2;Rehearsing. Please wait.
Morpankhi;Hawa Dimaag;spd;;bird c:#14508a/#2fae9a/#ffd24a crest:fan tail:peacock neck:.14 leg:.18 bk:short;1.25;Kgx;4;Dances when it rains. It rains when she dances. Nobody has settled this.
Totu;Hawa Masti;spa;23;bird c:#4fae3a/#a8e07a/#d8321f bk:hook tail:long crest:none;.42;Mg Kg Bs Mr Br Jg Sr;1;Repeats only the things you wish you had not said.
Totaram;Hawa Dimaag;spa;;bird c:#2f8a3a/#f2c22a/#d8321f bk:hook tail:long crest:plume wing:big x:scarf;.95;Kg;3;Reads fortunes from cards. Has never once been polite about it.
Bulbuli;Hawa Masti;spe;25;bird c:#4a3a34/#d8d0c4/#c21f1a crest:spike tail:short bk:short;.38;Kg Mg Ps Mr Hr;1;Four grams of bird, four kilos of opinion.
Surbul;Hawa Dimaag;spe;;bird c:#3a2a3a/#f0d8c0/#e8478a crest:plume tail:lyre bk:short wing:big;.95;Pg;3;Sings a raga so good the clouds stay to hear the end.
Kaantu;Zehar Mitti;def;26;quad c:#6a5444/#c8b49a/#f0e4cc back:quills ear:round tail:none sn:.07 leg:.08 r:.14;.5;Kg Pg Rg;2;Wants a hug. Understands the difficulty.
Kaantashah;Zehar Loha;def;;quad c:#4a3a34/#b8a48a/#66737d back:quills2 ear:round tail:none sn:.09 leg:.12 r:.2 lt:.07;1.15;Pg;4;Nobody stands behind him at the ticket window.
Bhaaloo;Pehelwan;hp;32;quad c:#2a2220/#e8d8b0/#8a5a3a ear:round tail:stub sn:.09 r:.21 lt:.08 pat:chest fur:.034;.95;Pg Kgn;2;Honey first. Wrestling second. Sleep third, for four months.
Bhaalupati;Pehelwan Mitti;hp;;biped c:#1e1816/#f0e0b8/#c9185b ear:round tail:stub arm:.36 bw:.27 pat:chest x:sash fur:.045;1.6;-;4;Hugged a lorry. The lorry has retired.
Pathru;Mitti;def;22;golem c:#8f8a80/#b8b2a4/#5a5650;.45;Ps Hs Ks Rs;1;Sat still for nine hundred years. Then it got bored.
Chattaan;Mitti Loha;def;42;golem c:#6f6c68/#a8a298/#c8843a st:1;1;Ps;3;Road contractors have learnt to ask permission.
Pahaadak;Mitti Loha;def;;golem c:#55565e/#eef4f8/#c8843a st:2 x:snow;1.8;-;5;From far away, a hill. From nearby, also a hill, but it blinks.
Tuktukoo;Loha Bijli;spe;28;auto c:#2f8f3f/#f2b81c/#1a1a1a;.6;Bs Ms;2;Will go by the meter. Will not go by the meter.
Autoraja;Loha Bijli;spe;;auto c:#1f6a3a/#ffcf2a/#c9185b st:1 x:crown,mooch;1.35;-;4;Knows a shortcut. The shortcut is a wedding procession.
Pankhu;Loha Hawa;spe;27;obj k:fan c:#8a5a3a/#e8dcc8/#c9973c float:.3;.55;Mr Bs Hs Br;2;Five speeds: off, off, off, off and aeroplane.
Toofankha;Loha Hawa;spe;;obj k:fan c:#4a5a6a/#d8e4ec/#5fe3ff float:.4 st:1 glow:1;1.2;-;4;Turned on once in 2009. The curtains are still missing.
Radiyo;Bijli Masti;spa;26;obj k:radio c:#8a3a24/#e8d2a0/#c9973c arm:1;.5;Ms Bs Hs Br Ss;2;Plays only songs your parents fell in love to.
Bhompu;Bijli Masti;spa;;obj k:horn c:#8a8f94/#c9185b/#ffd24a arm:1 st:1;1.1;Bs;4;Testing. One two. Mike testing. Everyone within three kilometres is awake.
Chappalu;Masti Hawa;atk;24;obj k:chappal c:#2478b8/#f4ecd9/#d8321f float:.3;.42;Ms Bs Gs Mr Ss;1;Thrown by a mother in 1987. Still travelling.
Chappalcharya;Pehelwan Hawa;atk;;obj k:chappal c:#7a3f1d/#d9a441/#c9185b float:.35 st:1 x:mooch;1;-;4;Never misses. Mothers bow to it.
Himlu;Baraf;atk;33;quad c:#e4e8ea/#ffffff/#4a5a6a ear:round tail:bushy pat:spot leg:.12 fur:.028;.6;Ps Pg;2;Its paws are too big and its plans are bigger.
Himtendua;Baraf Raat;atk;;quad c:#c8d2da/#ffffff/#2a3644 ear:round tail:bushy pat:spot r:.19 lt:.075 len:.27 leg:.2 fur:.038;1.4;Psn;4;You will not see it. It has already seen you twice.
Yakku;Baraf Mitti;hp;34;quad c:#4a3428/#8a6a50/#e8dcc0 ear:flop horn:up tail:bushy r:.2 back:mane sn:.08 fur:.05;.8;Ps;1;Wears its blanket all year and recommends it.
Yakraj;Baraf Mitti;hp;;quad c:#e8e0d4/#c8b8a4/#c9185b ear:flop horn:buff2 tail:bushy r:.26 lt:.09 back:mane sn:.09 x:bell,sash fur:.065;1.6;-;4;Snow lands on him and asks to stay.
Laalpandu;Masti Baraf;spe;;biped c:#a8431f/#f4ead8/#2a1410 ear:round tail:ringed pat:belly arm:.2 fur:.034;.75;Pg;3;Stands up to look bigger. Is adorable instead.
Shatranju;Dimaag;spa;30;obj k:pawn c:#efe2c4/#c9973c/#2a1a10 arm:1;.45;Hs Bs;2;Moves one step at a time. Two, if it is feeling brave.
Wazeerak;Dimaag Loha;spa;;obj k:queen c:#1e1816/#c9973c/#a8203a arm:1 x:crown st:1;1.25;HD;4;Saw your next nine moves and is quite disappointed.
Pustaku;Dimaag;spd;28;obj k:book c:#a3281f/#f4ecd9/#d39a2e arm:1;.45;Hs Bs;2;Smells of rain and old shelves. Hates folded corners.
Granthak;Dimaag Raat;spd;;obj k:book c:#1f3a5a/#f4ecd9/#d39a2e float:.35 st:1 glow:1;1.15;HD;4;Every page is somebody. Be careful where you stop reading.
Ajdu;Naag;atk;32;frog c:#3a8a7a/#f0d890/#d9532b tail:curl horn:up back:wings eyes:big;.6;Ps Hs;4;Sneezed once and lost its eyebrows.
Ajdahaar;Naag Hawa;atk;50;quad c:#2a6a6a/#f0cf80/#c23a24 horn:curve back:wings tail:long sn:.12 leg:.2 r:.17 neck:.12 ear:none pat:scales;1.2;-;5;Old maps warned about it. New maps asked it to pose.
Ajdahaadhish;Naag Aag;atk;;dragon c:#1a4a5a/#ffd24a/#d9322a horn:antler;1.8;-;5;The river bends where it once slept.
Toofanak;Bijli Hawa;leg;;bird c:#3a4a7a/#c8d8ff/#ffe04a crest:bolt tail:fork wing:huge bk:hook leg:.18 glow:1 x:halo;1.9;L;6;The storm itself, when it wants to sit down for a minute.
Jwalamor;Aag Hawa;leg;;bird c:#c8321a/#ffb02a/#fff0a0 crest:flame tail:firefan wing:big neck:.16 leg:.2 bk:hook glow:1;1.8;L;6;Dances once in twelve years. The sunset copies it.
Himgaj;Baraf Loha;leg;;quad c:#b8d4e4/#ffffff/#4a8ab8 ear:fan tr:1 tu:2 tail:tuft back:crystal r:.27 lt:.115 leg:.22 sn:.01 hr:.21 glow:1;2;L;6;Glaciers move because he is turning over in his sleep.
Dharnaag;Mitti Naag;leg;;snake c:#5a4a34/#d8b46a/#4fae3a hood:2 pat:rings x:gem,moss st:2 glow:1;2;L;6;The stepwell was dug to reach the water. It reached him first.
Samudrika;Paani Dimaag;leg;;dragon c:#2a7ab0/#d8f0f8/#c8a0e8 horn:coral fin:1;1.9;L;6;Every river tells her what you threw in it.
Kaalsher;Raat Aag;leg;;quad c:#1a1420/#e8641a/#ffcf4a ear:round tail:flame back:firemane r:.24 lt:.09 len:.27 leg:.24 x:none glow:1;2;L;6;The hour between midnight and one belongs to him. You have been borrowing it.
Kahaanya;Dimaag Raat;leg;;ghost c:#f4e6c4/#fff8e8/#c9185b x:crown,halo,pages st:2 glow:1;1.5;L;7;The story that Dadi never finished. It has been waiting for you to ask what happens next.
Lassiyo;Baraf Masti;hp;20;obj k:glass c:#f4ecd9/#c9a870/#fff8ea x:steam arm:1;.6;Ms Bs Kg;2;Thick, sweet and impossible to hurry. Leaves a white moustache on everyone it meets.
Patialassi;Baraf Masti;hp;;obj k:glass c:#d8a23c/#8a5a24/#fff8ea x:steam,crown,mooch arm:1;1.1;-;4;One glass feeds a wrestling team. Two glasses put them all to sleep.
Dabbu;Loha;def;24;obj k:tiffin c:#c8ccd0/#d9532b/#f2c22a arm:1;.6;Ms Ss Bs;2;Has never once been delivered to the wrong office. Very proud. Will tell you about it.
Dabbawalraj;Loha Pehelwan;def;;obj k:tiffin c:#d8a23c/#c23a24/#f4ecd9 x:crown,mooch arm:1;1.15;-;4;Five floors of lunch. The top floor is always pickle.
Dholku;Masti Dimaag;atk;26;obj k:dholak c:#a8431f/#e8c9a0/#f2b32a arm:1;.65;Ms Bs Gs;3;Starts a wedding wherever it goes. The bride and groom are optional.
Dholdhamaka;Masti Dimaag;atk;;obj k:dholak c:#7a1420/#f4dcb0/#ffd24a x:crown,mooch arm:1;1.2;-;4;Windows three lanes away know its name.
Gendbaaz;Pehelwan;spe;22;obj k:ball c:#a8201c/#f4ecd9/#7a1410 arm:1;.5;Ms Kg;2;Has broken eleven windows and owned up to two.
Chhakkaraj;Pehelwan Hawa;spe;;obj k:ball c:#c9281c/#ffd24a/#7a1410 x:crown arm:1;.85;-;4;Hit once in 1983. Has not come down since.
Lattunaach;Masti Hawa;spe;;obj k:top c:#c9185b/#ffd24a/#1f9a94 float:.3;.55;Ms Bs Br;2;Dizzy is its normal. Standing still makes it sick.
Chhatarpati;Paani Hawa;spd;;obj k:umbrella c:#1b2f58/#c9185b/#c99a63 float:.35;.8;Msx Bsx Gsx Tsx;3;Forgotten in a train every monsoon and always finds its way home.
Gramophonu;Dimaag Loha;spa;;obj k:gramo c:#d8a23c/#7a3a20/#2a1a14 x:mooch;.85;Hs Bs;3;Only plays songs from before you were born, and only the sad half.
Kanchan;Baraf Dimaag;spe;;obj k:ball c:#4ac0d8/#d8f4ff/#1f6a94 glow:1;.45;Ms Ks;2;A glass kancha nobody has ever won. It decides who wins.
Jhaadunath;Patta Masti;atk;;plant n:16 c:#d8b45a/#a87a34/#7a4a24 arm:1;.8;Ms Mr Hs;2;Sweeps everything under the same rug. The rug is now a hill.
Suitkesu;Loha Masti;def;28;obj k:case c:#8a3a24/#d8a23c/#5a2414 arm:1;.7;Ss;2;Packed for a trip in 1996. Still waiting on platform two.
Trunkasur;Loha Raat;def;;obj k:case c:#26343c/#c9973c/#14100e x:crown,mooch arm:1;1.2;-;4;Nobody has the key. Something inside knocks back.
Chukchuki;Loha Aag;atk;24;worm n:5 c:#c23a24/#f2c81c/#26343c;.7;Ss Sg;3;Runs exactly on time, but only on Tuesdays.
Railasur;Loha Aag;atk;;worm n:7 horn:up c:#1b3f6a/#f2b32a/#c23a24;1.35;-;5;Eats coal, tracks and timetables. The delay you hear about is usually this.
Moosu;Mitti Masti;spe;18;quad c:#8a7a6a/#e8d8c4/#d89a94 ear:round tail:long r:.13 lt:.04 leg:.09 sn:.09 pat:none fur:.016;.42;Ss Ms Bs Hs;1;Knows every hole in the city. Rents some of them out.
Mooshakraj;Mitti Raat;spe;;quad c:#4a4048/#c8b8b0/#c98a84 ear:round tail:long r:.17 lt:.05 leg:.12 sn:.1 pat:patch x:crown,sash fur:.022;.85;-;3;Small king, enormous kingdom, all of it under your feet.
Ghantiku;Loha Dimaag;spd;;obj k:bell c:#d8a23c/#8a5a1c/#fff0c0 float:.3;.65;Gs Ss Hs;3;Rings once for hello, twice for danger and all night for no reason.
Shankhu;Paani;def;24;crab back:plates c:#f2d8c8/#fff4ea/#d88a7a;.55;Tw Ts;1;Put it to your ear and it tells you about its day.
Shankhnaad;Paani Dimaag;def;;crab st:1 back:plates x:mooch c:#e8b8a8/#fff0e0/#c9606a;1.05;-;4;One note from its shell and the tide checks its watch.
Jhingaru;Paani Keeda;atk;;bug w:none seg:3 leg:6 horn:ant c:#e8785a/#ffd8c0/#c23a24;.6;Tw;2;Punches first and asks what the time is later.
Taarameen;Paani Dimaag;spa;;obj k:star c:#f2843a/#ffd8a0/#c9421a arm:0;.55;Tw Ts;2;Fell in love with the night sky and dressed up as it.
Jelliya;Paani Bijli;spa;27;obj k:jelly c:#7ac8e8/#e0a8f0/#fff float:.35 glow:1;.6;Tw;2;Has no bones, no brain and no regrets.
Jellirani;Paani Bijli;spa;;obj k:jelly c:#c86ae0/#7ae8ff/#fff x:crown float:.4 glow:1;1.15;-;4;The whole bay lights up when she is in a good mood, and also when she is not.
Samudraghoda;Paani Naag;spe;;dragon fin:1 c:#2a9a9a/#f2e0b0/#f28a3a;.95;Tw;4;Gallops across wave tops and refuses to carry luggage.
Ashtabhuj;Paani Raat;atk;;spider st:1 x:mooch c:#7a2a5a/#e8a0b8/#3a1430;1.15;Tw Gw;4;Eight arms, eight opinions, one very long argument.
Whaleshwar;Paani;hp;;fish fin:2 st:1 k:dolphin c:#2a5a8a/#e0f0f8/#1b3a5a;1.9;Tw;5;Its yawn is on the weather report.
Titihari;Hawa Paani;spe;;bird c:#f4f4f0/#d8dce0/#f2a23a tail:short wing:big bk:long leg:.2 crest:none;.55;Ts Tw;1;Steals chips with the confidence of a landlord.
Retu;Mitti Raat;spa;26;ghost c:#e0b070/#fff0d0/#a86a2a;.7;Rs;2;A pile of sand that got tired of being walked on.
Retoofan;Mitti Hawa;spa;;ghost st:2 x:crown c:#d8954a/#ffe8b8/#8a4a1c;1.35;-;4;If the horizon is walking towards you, that is Retoofan saying hello.
Lomdu;Aag Dimaag;spe;25;quad c:#e8a85a/#fff4e0/#7a4a24 ear:fan tail:bushy r:.13 lt:.036 leg:.15 sn:.07 pat:chest fur:.022;.6;Rs Rg;2;Its ears hear a lie from two dunes away.
Lomdarani;Aag Dimaag;spe;;quad c:#e8842a/#fff0d0/#7a1f3a ear:fan tail:flame r:.16 lt:.045 leg:.2 sn:.08 pat:chest x:sash,crown fur:.028 glow:1;1.1;-;4;Rules the desert by asking very good questions.
Chinkaru;Hawa Mitti;spe;;quad c:#c98a4a/#fff0d8/#4a2e1c ear:point tail:short horn:curve r:.15 lt:.036 leg:.27 sn:.08 pat:chest fur:.012;.9;Rs Rg;2;Already gone. This page was written from memory.
Shikru;Hawa;atk;30;bird c:#8a6a4a/#f0e0c4/#f2b32a tail:fan wing:big bk:hook leg:.18 pat:band;.65;Rs Ps;2;Delivers messages, but only the bad news.
Shikrabaaz;Hawa Loha;atk;;bird c:#4a3a34/#e8d2a8/#ffc83a crest:fan tail:fan wing:huge bk:hook leg:.2 x:sash;1.25;-;4;Folds its wings and the sun moves aside.
Kathputlu;Masti Patta;atk;28;biped c:#d8a23c/#c9185b/#5a3420 face:#f0d0a0 ear:leaf tail:stub x:sash arm:.26 bw:.22 pat:belly;.75;Rs Bs;3;Nobody is holding the strings. It checked.
Kathputliraj;Masti Raat;atk;;biped c:#7a1420/#ffd24a/#2a1410 face:#f0d0a0 ear:leaf tail:stub x:sash,crown,mooch arm:.3 bw:.24 pat:belly;1.2;-;5;Every show ends the way he wants, including yours.
Dhoopghadi;Dimaag Mitti;spd;;obj k:clock c:#e0a860/#7a4a24/#fff0d0 x:specs;.75;Rsd Hsd;3;Always right in the sun. Never mentions what happens at night.
Khajooraj;Patta Mitti;hp;;plant n:9 st:1 x:crown c:#5f9a3a/#8a5a30/#c98a3a arm:1;1.2;Rg;3;Drops exactly one date on people it respects and forty on people it does not.
Hiranu;Patta;spe;26;quad c:#c98a4a/#fff0d8/#5a3420 ear:leaf tail:short r:.14 lt:.034 leg:.24 sn:.07 pat:spot fur:.014;.7;Jg Js;1;Each white spot is a place it has napped.
Baarasinghaar;Patta Dimaag;spe;;quad c:#8a5a34/#f4e0c0/#5f8a3a ear:leaf tail:short horn:tri back:bush r:.19 lt:.045 leg:.32 sn:.09 pat:spot x:beard fur:.022;1.35;-;4;Birds rent the antlers. The deer lives rent free.
Dhaneshwar;Hawa Patta;def;;bird c:#1e1c22/#f4ecd9/#f2a21a crest:plume tail:long wing:big bk:long leg:.16 x:mooch;.95;Jg;3;That beak is a bank, a door knocker and a very good spoon.
Kukurmuttu;Zehar Patta;spd;24;obj k:mushroom c:#d8321f/#fff4e4/#f4ecd9 arm:1;.55;Jg Jgx;1;Pops up after rain, usually behind you.
Chhatrasur;Zehar Raat;spd;;obj k:mushroom c:#5a2a8a/#a8f0d0/#e8d8f0 x:crown,mooch arm:1 glow:1;1.2;-;4;Tiny villages grow in its shade and argue about parking.
Gainda;Mitti Loha;def;32;quad c:#8a8478/#c8c0b0/#5a5248 ear:leaf tail:short horn:up back:plates r:.23 lt:.08 leg:.13 sn:.12 pat:none;.95;Jg Js;3;Has right of way. On every road. Including indoors.
Gaindasur;Mitti Loha;def;;quad c:#6a6e74/#b8bcc0/#d8a23c ear:leaf tail:short horn:tri back:plates r:.27 lt:.1 leg:.15 sn:.12 x:armor pat:none;1.6;-;5;Brakes are a rumour it has heard about.
Sustu;Masti Patta;hp;;biped c:#a89a7a/#efe4c8/#5f8a3a face:#4a3a2c ear:round tail:stub arm:.38 fur:.04 bw:.24 pat:belly;1;Jg;2;Started waving in March. Please wait.
Pangolu;Loha Keeda;def;;quad c:#a87a4a/#e8d2a8/#6a4a2a ear:none tail:thick back:plates r:.17 lt:.05 leg:.09 sn:.13 pat:scales;.75;Jg Jgn;3;Rolls into a ball at compliments, insults and loud soup.
Rangeela;Masti Hawa;spa;;ghost st:1 x:crown c:#ff5aa0/#ffe04a/#3ac8e8 glow:1;.95;F:holi;4;Only appears on Holi. Nobody has ever learned its original colour.
Chaandeel;Raat Dimaag;spa;;obj k:lantern c:#1f8a6a/#ffe08a/#fff4c8 float:.35 glow:1;.9;F:eid;4;Hangs itself up on Eid night and waits for the moon to notice.
Modaku;Masti Dimaag;hp;;obj k:modak c:#fff0d8/#e8b85a/#c9185b arm:1;.7;F:ganesh;4;Sweet inside, steamed outside. Always lets the smallest child go first.
Phuljhadoo;Aag Bijli;spe;;obj k:spark c:#c23a24/#ffd24a/#8a8f94 x:flame glow:1 arm:1;.75;F:diwali;4;Burns for one Diwali night and spends the rest of the year talking about it.
Jhinglebel;Baraf Loha;spd;;obj k:bell c:#c23a24/#ffe08a/#f4fbff x:crown float:.3 glow:1;.75;F:christmas;4;Collects one kind deed from every house. Yours is due.
Firkeela;Hawa Loha;atk;;obj k:spool c:#f2b32a/#c9185b/#7a4a24 arm:1;.75;F:sankranti;4;Holds nine thousand yards of thread and one long grudge.
Pattiku;Patta;spd;20;plant n:10 c:#3f8a3a/#a8d86a/#e8f0a0;.42;Cg;1;Two leaves and a bud. Shakes when it hears a kettle.
Chaipatta;Patta Masti;spd;;plant n:18 arm:1 st:1 x:crown c:#2f7a34/#8ac04a/#d8a23c;1;-;3;Knows how every cup in the city will taste, and keeps it to itself.
Kulhadu;Mitti Aag;def;22;obj k:glass c:#b5613a/#8a3a1c/#e8c9a0 x:steam arm:1;.45;Cs Cg;1;Used once, then thrown. This one refused.
Kulhadveer;Mitti Aag;def;;obj k:glass c:#8a3a1c/#d9a441/#fff2d8 x:steam,crown,mooch arm:1;1.1;-;4;A hundred broken cups stood up together and asked for respect.
Jonku;Paani Keeda;atk;25;worm n:4 c:#5a2a2a/#a84a3a/#2a1414;.4;Cg Cgx;2;Holds on longer than most friends do.
Jonkeshwar;Paani Keeda;atk;;worm n:6 horn:up c:#3a1418/#c2542a/#1a0a0a;1.05;-;4;The pluckers pour salt around their huts. He finds it seasoning.
Kohraa;Paani Hawa;spa;28;ghost c:#c8d8dc/#ffffff/#8ab0b8;.6;Cgn Cgx;3;The mist on the hill at six in the morning. By nine nobody can prove it was there.
Dhundhraj;Paani Hawa;spa;;ghost st:2 x:crown,halo c:#a8c0c8/#f4fbff/#5f8f9a;1.35;-;5;Whole hillsides go missing when he takes a nap.
Hathibagaan;Mitti Patta;hp;;quad c:#6a7a5a/#b8c89a/#4a8a2c ear:fan tr:1 tu:1 tail:tuft back:bush r:.25 lt:.1 leg:.2 sn:.01 hr:.19;1.4;Cg;4;Tea has been growing on his back for sixty years. He charges no rent.
Gunguni;Hawa Masti;spe;24;bird c:#8a5a3a/#f0d8b0/#d9532b crest:plume tail:long bk:short;.42;Cg Cs;1;Hums one tune all season. The pluckers work to its beat.
Gungunaaz;Hawa Dimaag;spe;;bird c:#6a2a4a/#f8d8a8/#ffb81f crest:plume tail:lyre wing:big bk:short;.95;-;3;Nobody can leave until the song is over.
Chipku;Bijli Naag;spe;21;frog c:#4ac0a8/#d8fff0/#e0256a tail:curl eyes:big;.42;Ns;1;Lives behind the tubelight. Eats flickers.
Chipkaleon;Bijli Naag;spe;;frog c:#2a8ad8/#a8f0ff/#e0256a tail:curl crest:1 eyes:big pat:stripe st:1;1;-;4;Turns the colour of whichever signboard is paying more.
Mobilu;Bijli Dimaag;spa;25;obj k:radio c:#1b1e26/#5fe3ff/#e0256a arm:1;.42;Ns;1;Two percent battery since the day it was born.
Towerraj;Bijli Dimaag;spa;;obj k:horn c:#3a4a6a/#5fe3ff/#ffd24a arm:1 st:1;1.25;-;4;Full signal wherever he stands. So he never sits.
Signalu;Loha Aag;def;26;obj k:lantern c:#26343c/#d8321f/#3fae4a arm:1 glow:1;.6;Ns;2;Red means stop. Nobody has ever listened, and it is starting to take that personally.
Chaurahasur;Loha Aag;def;;golem c:#3a3f48/#d8321f/#3fae4a st:1;1.4;-;4;Once held four roads still for eleven minutes. The city still talks about it.
Dronik;Loha Hawa;spe;30;bug c:#3a3f48/#c8d0d8/#5fe3ff w:round tailglow:1 seg:2 leg:6;.5;Ns Nsn;2;Delivers parcels. Keeps the bubble wrap.
Dronraaj;Loha Hawa;spe;;bug c:#1b1e26/#e0256a/#5fe3ff w:long tailglow:1 seg:3 leg:6 st:1 x:crown;1.1;-;4;Has seen every terrace in the city and judges the gardens.
Neonu;Raat Bijli;spa;;ghost c:#e0256a/#5fe3ff/#ffffff glow:1;.8;Nsn;3;Left over from a sign that said OPEN. Still is.
Kabaadbot;Loha Zehar;atk;;golem c:#5a6a4a/#c8843a/#a8f05f st:2;1.6;Ns;4;Everything you threw away in a switched-off drawer. It switched on.
Patriraj;Loha Bijli;hp;;worm n:6 c:#2468b0/#e8ecf0/#f2c81c;1.25;Ns;4;Mind the gap. It is not a warning, it is his name for you.
Angaaru;Aag Mitti;atk;24;golem c:#2a1a18/#ff6a2a/#ffb02a;.5;Vs Vg;1;A stone that never finished cooling down.
Jwalachattaan;Aag Mitti;atk;;golem c:#1a1010/#ff8a2a/#ffd24a st:2;1.35;-;4;Sleeps in the lava, one foot out, like you with a blanket.
Raakhu;Aag Hawa;spe;27;bird c:#4a4448/#8a8488/#ff8a3a tail:short bk:short;.5;Vs Vg;1;Hatched from ash. Sneezes sparks.
Raakhpankh;Aag Hawa;spe;;bird c:#2a2428/#c8542a/#ffb02a crest:flame tail:firefan wing:big bk:hook leg:.16;1.15;-;4;Sailors once used her as a lighthouse. She never agreed to it.
Laavendak;Aag Paani;spa;29;frog c:#a8321a/#ffc84a/#2a1410 eyes:big;.55;Vs;2;Boils its own pond to keep the neighbours out.
Bhaapdaadur;Aag Paani;spa;;frog c:#7a1f14/#ffb02a/#fff0c0 eyes:big pat:spot x:crown,mooch st:1;1.2;-;4;One croak and every window on the island fogs up.
Kekdagni;Aag Paani;def;;crab c:#5a1410/#ff7a2a/#1a0a08 st:1 back:plates;1;Vs;3;Walks sideways across lava. Complains about the sand.
Gandhaku;Zehar Mitti;hp;31;blob c:#d8c02a/#f4ec8a/#7a8a2a pat:dots;.5;Vs Vg;2;Smells like an egg with opinions.
Gandhakraj;Zehar Mitti;hp;;blob c:#a89a1a/#f0e45a/#5a6a1a arm:1 x:crown,mooch pat:dots;1.2;-;4;Nobody has ever stood downwind of him twice.
Lohasaand;Loha Pehelwan;atk;;quad c:#4a4a52/#c8ccd0/#ff6a2a ear:flop horn:buff2 tail:tuft back:mane r:.25 lt:.1 sn:.1 sr:.08 x:armor;1.55;Vs;5;Forged, not born. He apologises to the ground before he charges.
Baadalu;Hawa Paani;hp;26;blob c:#f4f8ff/#d8e8f8/#8ab8e8 pat:dots;.5;As Ag;1;A small cloud that fell asleep and missed the monsoon.
Ghanghor;Hawa Bijli;hp;;blob c:#5a6478/#a8b8d0/#ffe04a arm:1 x:mooch,crown pat:dots;1.35;-;4;Everyone runs indoors when he clears his throat.
Taaru;Dimaag Aag;spa;30;obj k:star c:#ffe08a/#fff8d8/#f2a51c arm:0 float:.35 glow:1;.45;As Asn;2;Somebody wished on it. It is still working on that one.
Nakshatraj;Dimaag Aag;spa;;obj k:star c:#8a7aff/#ffe08a/#ffffff x:crown float:.4 glow:1;1.15;-;5;Remembers every wish ever made, and who stopped believing first.
Pankhudi;Hawa Masti;spe;28;bat c:#f8d8e8/#ffffff/#e8478a;.45;As Ag;1;Lands on your nose when you are trying to be serious.
Ranipankh;Hawa Masti;spe;;bug c:#f4b8d8/#ffffff/#8a5aff w:butter seg:2 leg:6 horn:curl x:crown;1.05;-;4;Her wings are where sunsets practise.
Indradhanu;Hawa Dimaag;spd;;kite c:#e0256a/#ffd24a/#3a8ae0 n:3 crown:1;1.2;As Asd;4;Comes out only when two people stop arguing.
Garjan;Bijli Pehelwan;atk;32;quad c:#5a6ab0/#d8e0ff/#ffe04a ear:round tail:bushy horn:up pat:stripe r:.17 fur:.02;.75;As;2;Thunder is just him stubbing his toe.
Garjanveer;Bijli Pehelwan;atk;;quad c:#2a3a8a/#d8e0ff/#ffe04a ear:round tail:flame horn:curve back:mane pat:stripe r:.22 lt:.085 x:sash glow:1 fur:.03;1.5;-;5;Challenges every storm to a wrestling match. Holds the record at 411 wins.
Ulkapind;Mitti Raat;def;;golem c:#2a2438/#8a7aff/#5fe3ff st:2;1.55;Asn;4;Fell from very far away and decided the view was better here.
Hariyaal;Patta Masti;leg;;quad c:#2f7a34/#e8f4b0/#ffd24a ear:leaf tail:leaf horn:antler back:tree r:.22 lt:.065 leg:.34 sn:.09 pat:spot glow:1 x:halo;1.9;L;6;The first hill was planted in his footprint. He has been walking softly ever since.
Neonaag;Bijli Naag;leg;;snake c:#14142a/#5fe3ff/#e0256a hood:2 pat:rings x:gem,crown st:2 glow:1;2;L;6;The city wired itself around a sleeping thing. Every sign that flickers is it, dreaming.
Jwalakaal;Aag Mitti;leg;;quad c:#1a0e0c/#ff6a1a/#ffd24a ear:none tail:flame horn:tri back:firemane r:.28 lt:.115 leg:.2 sn:.13 x:armor glow:1;2.1;L;6;The island is not a volcano. It is his blanket, and it is getting warm.
Megharaj;Hawa Paani;leg;;dragon c:#e8f4ff/#8ab8e8/#ffd24a horn:antler fin:1;2;L;6;He has rained on every wedding and every exam since the sky was hung up.
Suryaansh;Aag Dimaag;leg;;bird c:#ffb02a/#fff4c0/#ff5a1a crest:flame tail:peacock wing:huge neck:.14 leg:.2 bk:hook glow:1 x:halo;2;L;6;One piece of noon that never came back down.
Chandrakor;Baraf Raat;leg;;bird c:#c8d8ff/#ffffff/#6a7ad8 crest:plume tail:lyre wing:huge neck:.16 leg:.2 bk:long glow:1 x:halo;1.9;L;6;It drinks moonlight, one full moon at a time, and always leaves some for the sea.
Andhiyaar;Raat Hawa;leg;;bat c:#0e0a1a/#4a2a8a/#c8a0ff st:2 horn:curve glow:1;1.9;L;6;Never in the same place two nights running. It is not hiding. It is looking for someone.
Yaadgaar;Dimaag Baraf;leg;;ghost c:#d8ecff/#ffffff/#ffb81f x:crown,halo,pages st:2 glow:1;1.6;L;7;Everything anyone in this city ever forgot, kept safe, in case you came back for it.
Bhaturoo;Masti Aag;hp;;obj k:bhatura c:#e8b45a/#fff0c8/#9a5a24 arm:1;.8;-;3;Arrives puffed up and proud. One honest word and it deflates.
Pethoo;Patta Masti;def;;obj k:petha c:#eefaf4/#c8ecd8/#f2a81c arm:1;.6;-;3;Looks like glass, tastes like sugar, made of pumpkin. Suspicious of anyone who says they guessed.
Chikanari;Hawa Dimaag;spd;;ghost st:1 c:#fffaf0/#d8e8f4/#c9a8e0 x:halo;1;-;3;Stitched, not born. Corrects your grammar, but very softly.
Saandbhai;Masti Pehelwan;atk;;quad c:#e8e0d0/#fff8ea/#3a3432 ear:flop horn:buff2 back:hump tail:tuft r:.21 lt:.075 sn:.1 sr:.07 x:scarf;1.35;-;3;Sits in the middle of the lane. The lane goes around him.
Bhangdoo;Masti Pehelwan;spe;;biped c:#e8a02a/#fff0d0/#c23a24 face:#c88a5a ear:round tail:stub x:pagdi,sash,mooch arm:.3 bw:.2;1;-;3;Dances to a dhol that nobody is playing. Yet.
Jharokhaa;Hawa Dimaag;def;;obj k:window c:#d8705a/#f6d8c8/#ffb870 arm:1;1.15;-;3;Has 953 windows and has looked at you from every one of them.
Basmatiya;Patta Hawa;spe;;plant n:16 st:1 arm:1 c:#a8b84a/#f8f4dc/#e8d8a0;.9;-;3;Long, slim and fragrant. Refuses to be served with anything cheap.
Seboo;Patta Baraf;hp;;obj k:mango c:#d8322a/#ffe0c8/#3f8b2f arm:1 x:snow;.65;-;3;Rolls down the hill every autumn and complains all the way back up.
Localu;Bijli Loha;spe;;obj k:local c:#f2e2b0/#6a2438/#e8a02a;1.1;-;3;Stops for twenty seconds. If you were not on it, that is your problem.
Misaloo;Aag Masti;atk;;obj k:misal c:#c8401c/#f2b84a/#4a8a2c arm:1;.8;-;3;Between one and four in the afternoon it will not even look at you.
Reshmika;Keeda Masti;spa;;bug c:#f4ecd8/#c9185b/#ffd24a w:butter seg:3 leg:6 horn:curl;.85;-;3;Spins a sari in one night. Charges by the metre.
Dhoklaa;Hawa Masti;spd;;obj k:dhokla c:#f2d84a/#fff6b8/#3f8b2f arm:1;.65;-;3;Light, yellow and full of air. Wins arguments by being agreeable.
Hansrani;Paani Hawa;spa;;bird c:#ffffff/#eef4ff/#f2842a crest:plume neck:.2 leg:.1 bk:short tail:fan wing:big x:crown;1.05;-;3;Glides across the lake as if she had paid for it.
Neelchhat;Naag Mitti;def;;snake c:#3a70b0/#cfe4ff/#f2b32a hood:1 pat:rings st:1;1.1;-;3;Painted itself blue to match the houses. Nobody has found it since.
Susegaad;Masti Paani;hp;;crab c:#ffb02a/#fff0c0/#1f9a94 x:specs st:1;.95;-;3;Its plan for today is tomorrow.
Santroo;Patta Aag;spa;;obj k:orange c:#f2842a/#ffb45a/#3f8b2f arm:1;.6;-;3;Peel it gently. It has ten secrets and nine of them are sweet.
Biryaanveer;Aag Masti;hp;;obj k:cooker c:#b8642a/#fff0d0/#3f8b2f x:steam,crown arm:1;1.1;-;3;Sealed with dough for three hours. Do not open it early.
Bugaloo;Bijli Keeda;spe;;bug c:#14284e/#5fe3ff/#a8f05f w:round tailglow:1 seg:3 leg:6;.75;-;3;It is not a bug. It is a feature, and it bites.
Ambaari;Raat Mitti;hp;;quad c:#5a5468/#c8b8d0/#e0256a ear:fan tr:1 tu:1 tail:tuft r:.25 lt:.1 leg:.2 sn:.01 hr:.19 x:sash,crown glow:1;1.65;-;3;Walks in one procession a year and practises for the other 364 days.
Idloo;Paani Masti;spd;;obj k:idli c:#fbfaf4/#ffffff/#d8a23c arm:1 x:steam;.6;-;3;Soft, round and impossible to upset. Ask for the sambar politely.
Jallikoo;Pehelwan Patta;atk;;quad c:#a8643a/#f4e0c0/#ffd24a ear:flop horn:buff2 back:hump tail:tuft r:.22 lt:.07 sn:.1 sr:.07 x:sash;1.4;-;3;Nobody has held on to him for longer than a sneeze.
Jaaldaar;Zehar Paani;atk;;spider c:#1f4a5a/#7ad0c0/#ffb81f st:1;1;-;3;Four fishermen can lift his net. He can lift four fishermen.
Rocketu;Hawa Aag;spe;;obj k:rocket c:#f4f6f8/#e8842a/#3f8b2f arm:1 glow:1;1;-;3;Has been counting down from ten since 1963. Today it reached four.
Rathaak;Mitti Dimaag;def;;obj k:rath c:#c89a70/#e0bc90/#9a6a48 arm:1;1.35;-;3;Its wheels have not turned in five hundred years. It is working on an excuse.
Tramoo;Bijli Dimaag;def;;obj k:tram c:#f2e4c0/#2a6aa0/#d8a23c x:mooch;1.15;-;3;Reads two newspapers at every stop. That is why it is late.
Littiya;Aag Mitti;def;;obj k:litti c:#c89a60/#5a3a24/#e8c070 arm:1;.55;-;3;Baked in ash, full of fire and very good at mathematics.
Pighaloha;Loha Aag;atk;;obj k:ladle c:#ff8a2a/#ffd24a/#4a4a52 arm:1 glow:1;1;-;3;Pours itself into a new shape every morning and regrets it by noon.
Gufachar;Raat Mitti;spd;;bat c:#6a4a3a/#d8b090/#ffb45c horn:curve;.9;-;3;Reads the cave walls by touch. Has opinions about the spelling.
Retmurat;Mitti Paani;spa;;obj k:sand c:#e0b878/#ecd09a/#c9185b arm:1;1.1;-;3;Lives only until the next big wave. It has said so every day for years.
Momolaa;Baraf Masti;hp;;obj k:modak c:#fff6ea/#f0d8c0/#c23a24 arm:1 x:steam;.65;-;3;Pleated by hand. Twenty folds, and a very hot temper in the middle.
Mugaari;Keeda Loha;spd;;obj k:cocoon c:#e8b83c/#fff0b0/#c23a24;1;-;3;Spins pure gold and never asks what it is worth.
Rockbaadal;Masti Bijli;atk;;biped c:#1d1a24/#ff5a8a/#8a7aff ear:point tail:bushy back:mane x:sash arm:.3 bw:.19 glow:1;1.1;-;3;One song long, extremely loud, always the encore.
Langaroo;Paani Loha;def;;crab c:#26506a/#a8b8c4/#ffd24a back:plates st:1;1.15;-;3;Once it sits down, the whole island sits with it.
Moongari;Zehar Patta;spd;;plant n:14 st:1 arm:1 c:#ff7a6a/#ffd8c8/#0f8a94 glow:1;.95;-;3;A whole colony with a single opinion: do not touch.
Lehnaag;Naag Paani;spa;;snake c:#2fb8b8/#f0fff8/#ffd24a hood:1 pat:scales st:1;1.15;-;3;Ties itself in a knot to remember the tide. Forgets which knot.
Deepstambh;Hawa Bijli;spd;;obj k:lighthouse c:#f6f4ee/#d8342a/#ffe08a arm:1 glow:1;1.3;-;3;Turns all the way around every ten seconds, just to check you are still safe.
Motiyaa;Paani Dimaag;spd;26;obj k:shell c:#f4eeff/#ffffff/#b890d8 arm:1;.5;Uw Us;1;A grain of sand annoyed it once. It has been polishing the argument ever since.
Motirani;Paani Dimaag;spd;;ghost st:1 x:crown c:#f0e8ff/#ffffff/#ffb8e0 glow:1;1.1;-;4;Divers bow before they take a pearl. She sends the polite ones home with two.
Angleru;Raat Paani;atk;30;fish c:#26244a/#6a5aa8/#7affd0 fin:1 glow:1 lure:1;.6;Uw Uwn;2;The light is friendly. What is holding the light is hungry.
Andhmachh;Raat Paani;atk;;fish c:#121026/#4a3a8a/#7affd0 fin:2 lure:1 x:crown glow:1 st:1;1.5;-;4;Has never seen the sun and assumes it is a rumour spread by small fish.
Aarimachh;Loha Paani;spe;;fish c:#5a6a7a/#e8eef2/#a8b8c4 fin:2 st:1;1.35;Uw;3;Cuts through the water, through nets, and through long conversations.
Shaivaal;Patta Paani;hp;;plant n:18 st:1 arm:1 c:#3a7a4a/#a8d86a/#5fd0b0;1.1;Uw Us;2;A forest that waves back.
Nilgaaj;Paani Baraf;hp;;fish c:#4a7ab0/#f0f8ff/#a8d8f0 k:dolphin fin:2 st:1;2;Uw;4;Sings one note that takes nine minutes. Ships slow down to hear the end.
Ratnaakar;Paani Loha;leg;;fish c:#122c5a/#7ae0ff/#ffd24a k:dolphin horn:coral fin:2 x:crown,halo st:2 glow:1;2.5;L;6;Every ship that ever sank asked him to keep something safe. He has forgotten none of it.`;
export const ORDER = [], DEX = {};
// everyday animals: never in the diary, never in a matka
`_kutta;Masti;def;;quad c:#b98a5a/#efe0c4/#4a2e1c ear:flop tail:curl r:.125 lt:.036 leg:.2 sn:.085 pat:none fur:.012;.62;-;1;-
_kutta2;Masti;def;;quad c:#3c332c/#d8c8a8/#1c1612 ear:point tail:curl r:.12 lt:.034 leg:.21 sn:.09 pat:patch fur:.012;.6;-;1;-
_billi;Masti;spe;;quad c:#c98a4a/#f3e3c4/#7a4a26 ear:point tail:long r:.1 lt:.03 leg:.15 sn:.03 pat:stripe fur:.014;.4;-;1;-
_oont;Mitti;def;;quad c:#c99a5c/#e8cfa0/#8a5a30 ear:round tail:short r:.2 lt:.05 leg:.42 sn:.12 back:hump len:.3 pat:none x:sash;1.7;-;1;-
_bakri;Mitti;def;;quad c:#efe6d6/#fff8ea/#6a4a30 ear:flop tail:short horn:up r:.14 lt:.034 leg:.22 sn:.08 pat:patch;.6;-;1;-
_machhli;Paani;def;;fish c:#e8842a/#fff0d0/#c9421a;.3;-;1;-`.split('\n').forEach((l) => { const [name, ty, role, evo, spec, size] = l.split(';'); DEX[name] = { id: name, no: 0, name: name.slice(1), types: [ty], type: ty, role, evo: null, spec, size: +size, hab: [], rar: 1, bio: '', animal: 1 }; });
SP.split('\n').forEach((l, i, A) => { const [name, ty, role, evo, spec, size, hab, rar, bio] = l.split(';'), id = name.toLowerCase(); ORDER.push(id); DEX[id] = { id, no: i + 1, name, types: ty.split(' '), type: ty.split(' ')[0], role, evo: evo || null, spec, size: +size, hab: hab === '-' || hab[0] === 'F' ? [] : hab.split(' '), fest: hab[0] === 'F' ? hab.slice(2) : null, rar: +rar, bio, leg: role === 'leg' }; if (evo) DEX[id].next = A[i + 1].split(';')[0].toLowerCase(); });
/** one monster for every League city. It lives there and nowhere else */
export const CITYMON = {}; 'delhi agra lucknow varanasi amritsar jaipur dehradun shimla mumbai pune surat ahmedabad udaipur jodhpur goa nagpur hyderabad bengaluru mysuru chennai madurai kochi tvm hampi kolkata patna ranchi bhubaneswar puri gangtok guwahati shillong portblair swaraj kavaratti minicoy'.split(' ').forEach((c, i) => { const id = ORDER[256 + i]; CITYMON[c] = id; DEX[id].city = c; });
ORDER.forEach(id => { const d = DEX[id]; if (d.next) DEX[d.next].prev = id; }); for (const id of ORDER) { const d = DEX[id]; d.base = id; while (DEX[d.base].prev) d.base = DEX[d.base].prev; d.stage = 0; for (let q = id; DEX[q].prev; q = DEX[q].prev) d.stage++; d.final = !d.next; }
export const TOTAL = ORDER.length;
/** how rare, in words: index is the rarity number of a species */
export const RARITY = [['Aam', 'Common', '#7d8f95'], ['Aam', 'Common', '#7d8f95'], ['Khaas', 'Uncommon', '#3f9a4a'], ['Anokha', 'Rare', '#2f7fd0'], ['Shahi', 'Epic', '#9a4ad8'], ['Durlabh', 'Super rare', '#e0832a'], ['Purani Kahani', 'Legendary', '#d8a51c'], ['Purani Kahani', 'Legendary', '#d8a51c']];
export const rarTag = (id) => { const r = RARITY[DEX[id].rar] || RARITY[1]; return `<em class="type rar r${DEX[id].rar}" style="background:${r[2]}" title="${r[1]}">${r[0]}</em>`; };

// ---------- stats
export const ST = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'], STN = { hp: 'HP', atk: 'Attack', def: 'Defence', spa: 'Power', spd: 'Resolve', spe: 'Speed', acc: 'accuracy' };
const ROLE = { atk: [1, 1.35, 1, .7, .85, 1.1], spa: [.95, .7, .85, 1.4, 1.05, 1.05], def: [1.05, .95, 1.45, .75, 1.15, .65], spd: [1.1, .75, 1, 1.05, 1.4, .7], spe: [.85, 1.1, .75, 1.05, .8, 1.45], hp: [1.5, 1.1, 1.05, .75, .95, .65], leg: [1.1, 1.05, .95, 1.1, .95, .95] };
for (const id of ORDER) { const d = DEX[id], bst = d.leg ? 640 : d.city ? 490 : d.final ? (d.stage === 2 ? 525 : d.stage === 1 ? 470 : 430) : d.stage === 1 ? 400 : d.rar >= 3 ? 320 : 290, R = ROLE[d.role], s = R.reduce((a, b) => a + b, 0); d.stats = {}; ST.forEach((k, i) => { let h = d.no * 37 + i * 91; d.stats[k] = Math.round(bst * R[i] / s * (.94 + (h % 13) / 100)); }); d.bst = bst; d.catch = d.leg ? .06 : d.final && d.prev ? .3 : d.stage ? .45 : [1, .95, .8, .6, .4, .25][Math.min(5, d.rar - 1)]; d.xp = Math.round(bst * (d.final && d.prev ? .4 : .24)); }
export const NATURES = { Seedha: [], Ziddi: ['atk', 'spa'], Chanchal: ['spe', 'def'], Shaant: ['spd', 'atk'], Bahadur: ['atk', 'spe'], Hoshiyar: ['spa', 'atk'], Dheeth: ['def', 'spe'], Natkhat: ['spe', 'spd'], Sayaana: ['spa', 'def'], Sakht: ['def', 'spa'] };
/** Mehnat: points a monster earns by training and by battles. 60 in one stat, 130 altogether */
export const EV1 = 60, EVT = 130, evOf = (m, k) => m.ev?.[ST.indexOf(k)] || 0, evSum = (m) => (m.ev || []).reduce((a, b) => a + b, 0);
export const train = (m, k, n) => { m.ev ||= [0, 0, 0, 0, 0, 0]; const i = ST.indexOf(k), g = Math.max(0, Math.min(n, EV1 - m.ev[i], EVT - evSum(m))), h = maxHp(m); m.ev[i] += g; if (k === 'hp' && m.hp > 0) m.hp += maxHp(m) - h; return g; };
/** what a beaten monster teaches: one to three points in the stat it is best at */
export const lesson = (id) => { const d = DEX[id]; return d.animal || !d.stats ? null : [ST.reduce((a, k) => d.stats[k] > d.stats[a] ? k : a, 'hp'), d.leg || d.stage === 2 ? 3 : d.final || d.stage ? 2 : 1]; };
export const statOf = (m, k) => { const B = DEX[m.id].stats[k], iv = (m.iv?.[ST.indexOf(k)] ?? 15) + evOf(m, k); if (k === 'hp') return Math.floor((Math.floor((2 * B + iv) * m.lv / 100) + m.lv + 10) * (m.big || 1)); const n = NATURES[m.nat] || []; return Math.floor((Math.floor((2 * B + iv) * m.lv / 100) + 5) * (n[0] === k ? 1.1 : n[1] === k ? .9 : 1)); };
export const maxHp = (m) => statOf(m, 'hp'), need = (l) => Math.round(1.55 * l * l + 6 * l + 8);

// ---------- what each species learns, and when
const byType = (t, p) => Object.values(MOVES).filter(m => m.type === t && !SIG.includes(m.name) && !HM.includes(m.name) && p(m)).sort((a, b) => a.pow - b.pow);
export const HM = ['Kaat', 'Roshni', 'Tairna', 'Dhakka', 'Udaan']; const SIG = ['Taara Toota', 'Kahaani Khatam', 'Megh Garajna', 'Suraj Nach', 'Barfeeli Dahaad', 'Patal Kampan', 'Samundar Mann', 'Kaali Dahaad', 'Tez Kadam', 'Aaraam', 'Rang Barse', 'Chaand Raat', 'Modak Prahaar', 'Phuljhadi', 'Manjha Jaal', 'Ghanti Naad'];
const SIGOF = { raatori: 'Taara Toota', chandratori: 'Taara Toota', kahaanya: 'Kahaani Khatam', toofanak: 'Megh Garajna', jwalamor: 'Suraj Nach', himgaj: 'Barfeeli Dahaad', dharnaag: 'Patal Kampan', samudrika: 'Samundar Mann', kaalsher: 'Kaali Dahaad', rangeela: 'Rang Barse', chaandeel: 'Chaand Raat', modaku: 'Modak Prahaar', phuljhadoo: 'Phuljhadi', firkeela: 'Manjha Jaal', jhinglebel: 'Ghanti Naad' };
const LS = {};
export function learnset(id) {
  if (LS[id]) return LS[id]; const d = DEX[id], [a, b] = d.types, out = [], put = (l, m) => m && !out.some(x => x[1] === m.name) && out.push([l, m.name]), h = d.no * 7 + (d.stage || 0) * 3, T = (t, lo, hi, k = 0) => { const L = byType(t, m => (m.multi ? m.pow * 3 : m.pow) >= lo && (m.multi ? m.pow * 3 : m.pow) <= hi && m.pow > 0); return L[(h + k) % (L.length || 1)]; }, As = byType(a, m => !m.pow), Bs = b ? byType(b, m => !m.pow) : [];
  put(1, a === 'Masti' ? MOVES['Dhakka Mukki'] : T(a, 1, 45)); if (a !== 'Masti') put(1, MOVES['Dhakka Mukki']); put(4, As[h % (As.length || 1)]); if (b) put(8, T(b, 1, 45)); put(11, d.role === 'spe' ? MOVES['Tez Kadam'] : MOVES['Muh Chidhana']); put(15, T(a, 50, 74)); put(20, b ? T(b, 50, 74, 1) : MOVES['Poonchh Chaanta']); put(24, As[(h + 1) % (As.length || 1)]); put(28, T(a, 74, 92, 1));
  if (b) put(34, T(b, 74, 92, 2)); else put(34, T(['Pehelwan', 'Mitti', 'Raat', 'Hawa', 'Bijli', 'Paani'][h % 6], 60, 90)); if (d.role === 'hp' || d.role === 'spd') put(31, MOVES['Aaraam']); if (b) put(38, Bs[h % (Bs.length || 1)]); put(41, T(a, 60, 92, 3)); put(44, T(a, 97, 108)); if (b) put(48, T(b, 97, 108, 1)); put(52, T(a, 110, 140)); if (b) put(58, T(b, 110, 140)); if (SIGOF[id]) put(1, MOVES[SIGOF[id]]);
  return LS[id] = out.sort((x, y) => x[0] - y[0]);
}
export const movesAt = (id, lv) => learnset(id).filter(m => m[0] <= lv).slice(-4).map(m => [m[1], MOVES[m[1]].pp]);
export const canLearn = (id, mv) => { const m = MOVES[mv], d = DEX[id]; return d.types.includes(m.type) || m.type === 'Masti' || (mv === 'Kaat' && /Loha|Keeda|Raat|Pehelwan/.test(d.types)) || (mv === 'Roshni' && /Aag|Dimaag/.test(d.types)) || (mv === 'Dhakka' && /Mitti|Loha|Naag/.test(d.types)) || (mv === 'Tairna' && /Naag|Baraf/.test(d.types)) || (mv === 'Udaan' && /Keeda|Naag/.test(d.types)) || (d.no + m.name.length) % 4 === 0; };
// ---------- area forms: the same friend, raised somewhere else
export const VARIANTS = { bhaunku: ['P', 'Barfeela', 'Baraf', ['#e8eef4', '#ffffff', '#7a94b0']], samosu: ['R', 'Reteela', 'Mitti', ['#d89a54', '#8a5a2c', '#ffe0a0']], cheentu: ['J', 'Junglee', 'Patta', ['#4f8a34', '#c8e0a0', '#2a4a1c']], kabutu: ['P', 'Barfeela', 'Baraf', ['#cfe0f0', '#ffffff', '#5fa8d8']], bakru: ['R', 'Reteela', 'Mitti', ['#c98a4a', '#fff0d8', '#6a3a1c']], mendhku: ['T', 'Samudri', 'Paani', ['#2a9ab0', '#e0f8f4', '#f2843a']], pathru: ['P', 'Barfeela', 'Baraf', ['#a8c8e0', '#f4fbff', '#5f8ab0']], totu: ['J', 'Junglee', 'Naag', ['#c9281c', '#ffd24a', '#1f6ab0']], gillu: ['H', 'Bhootiya', 'Raat', ['#4a3a6a', '#c8b8f0', '#7affd0']], makdoo: ['R', 'Reteela', 'Mitti', ['#d8a35a', '#fff0d0', '#a8431f']], bhootu: ['T', 'Samudri', 'Paani', ['#5fc8d8', '#e8ffff', '#2a7a9a']], kachhu: ['R', 'Reteela', 'Mitti', ['#c99a5c', '#f0d8a8', '#8a4a24']], nevlu: ['J', 'Junglee', 'Patta', ['#5f7a3a', '#e0ecc0', '#c9a02a']], kekdu: ['S', 'Railway', 'Loha', ['#7a8088', '#d8dce0', '#c23a24']] };
export const FORMS = {}; for (const k in VARIANTS) { const [r, pre, ty, c] = VARIANTS[k], b = DEX[k], id = k + '@' + r; if (!b || b.spec[0] === '@') continue; const kind = b.hab.find(h => /s|g/.test(h[1]))?.[1] || 's'; DEX[id] = { ...b, id, form: k, name: `${pre} ${b.name}`, types: [ty, b.types.find(t => t !== ty)].filter(Boolean), type: ty, spec: b.spec.replace(/c:\S+/, 'c:' + c.join('/')), hab: [r + kind], rar: 3, evo: null, next: null, final: true, bio: `The ${b.name} of this area. ${b.bio}` }; FORMS[k] = [...(FORMS[k] || []), id]; }

// ---------- khoobi: one talent for every species
export const KHOOBI = { 'Garam Mizaaj': 'Touching it can burn', 'Bheegi Khushi': 'Heals a little every turn in the rain', 'Chhaon': 'Heals a tiny bit every turn', 'Jhatka Kawach': 'Touching it can numb', 'Pakki Neev': 'Can’t be knocked out in one hit from full HP', 'Hawa Sawaar': 'Speed goes up when it enters a fight', 'Thandi Khaal': 'Touching it can freeze', 'Zehreela Khoon': 'Touching it can poison', 'Jhund ki Taakat': 'Much stronger below a third of its HP', 'Andhera Dost': 'Moves hit harder at night', 'Loha Chamdi': 'Strong hits hurt less', 'Tej Dimaag': 'Never sleeps or gets dizzy', 'Josh': 'Attack rises after every knockout', 'Kenchuli': 'Sheds a status problem by itself', 'Chaalaak': 'Foes miss a little more often', 'Dhamki': 'Scares the foe’s attack down on entry', 'Dheeth': 'Its stats can’t be lowered', 'Kismat': 'Lands critical hits twice as often', 'Seena Taan': 'Never takes a critical hit', 'Dildaar': 'Heals a quarter of its HP when it swaps out', 'Pehla Vaar': 'First move of the fight hits harder', 'Teer Nazar': 'Its moves never miss', 'Purani Kahani': 'Every stat rises when it enters a fight' };
const KT = { Aag: 'Garam Mizaaj', Paani: 'Bheegi Khushi', Patta: 'Chhaon', Bijli: 'Jhatka Kawach', Mitti: 'Pakki Neev', Hawa: 'Hawa Sawaar', Baraf: 'Thandi Khaal', Zehar: 'Zehreela Khoon', Keeda: 'Jhund ki Taakat', Raat: 'Andhera Dost', Loha: 'Loha Chamdi', Dimaag: 'Tej Dimaag', Pehelwan: 'Josh', Naag: 'Kenchuli', Masti: 'Chaalaak' }, KR = { atk: ['Dhamki', 'Josh', 'Pehla Vaar'], spa: ['Teer Nazar', 'Pehla Vaar'], def: ['Seena Taan', 'Pakki Neev'], spd: ['Dheeth', 'Dildaar'], spe: ['Kismat', 'Hawa Sawaar'], hp: ['Dildaar', 'Dheeth'], leg: ['Purani Kahani'] };
/** the second, hidden ability of each family: it wakes up when a monster trusts you (bond 60) */
Object.assign(KHOOBI, { 'Saathi Dil': 'Heals its partner a little every turn in a 2 vs 2. Alone, it heals itself', 'Aag Nigal': 'Swallows Aag moves and heals from them', 'Pyaas': 'Drinks Paani moves and heals from them', 'Kaante': 'Anyone who touches it gets pricked', 'Bijli Choos': 'Soaks up Bijli moves and heals from them', 'Bhaari Kadam': 'The ground shakes when it enters: foes lose speed', 'Toofani Kadam': 'Its tricks and boosts always go first', 'Barfeeli Parat': 'A coat of ice halves Aag damage', 'Aakhri Badla': 'If a touch knocks it out, the attacker is hurt badly', 'Bhookha': 'Heals an eighth of the damage it deals', 'Raat ka Raja': 'Heals every turn at night', 'Mazboot': 'Physical hits hurt a fifth less', 'Shaant Mann': 'Special hits hurt a fifth less', 'Dangal Josh': 'Attack rises when a strong hit lands on it', 'Do Muh': 'Sometimes bites a second time' });
const CHHUPI = { Masti: 'Saathi Dil', Aag: 'Aag Nigal', Paani: 'Pyaas', Patta: 'Kaante', Bijli: 'Bijli Choos', Mitti: 'Bhaari Kadam', Hawa: 'Toofani Kadam', Baraf: 'Barfeeli Parat', Zehar: 'Aakhri Badla', Keeda: 'Bhookha', Raat: 'Raat ka Raja', Loha: 'Mazboot', Dimaag: 'Shaant Mann', Pehelwan: 'Dangal Josh', Naag: 'Do Muh' };
export const chhupi = (id) => CHHUPI[DEX[id].type], awake = (m) => m.hk ?? ((m.bond || 0) >= 60 ? 1 : 0);
export const SOAK = { 'Aag Nigal': 'Aag', 'Pyaas': 'Paani', 'Bijli Choos': 'Bijli' };
/** one finishing move per type, once, in Maha form */
export const SHAKTI = Object.fromEntries(Object.entries({ Masti: ['Maha Dhamaal', 'hit'], Aag: ['Agni Tandav', 'flame'], Paani: ['Saat Samundar', 'splash'], Patta: ['Vanraj Prakop', 'leaf'], Bijli: ['Vajra Prahaar', 'spark'], Mitti: ['Maha Bhookamp', 'rock'], Hawa: ['Pralay Toofan', 'wind'], Baraf: ['Himalay Qahar', 'ice'], Zehar: ['Kaalkoot', 'poison'], Keeda: ['Anant Jhund', 'leaf'], Raat: ['Amavasya', 'dark'], Loha: ['Loha Pralay', 'metal'], Dimaag: ['Trikaal Drishti', 'mind'], Pehelwan: ['Maha Dangal', 'hit'], Naag: ['Naaglok Dwaar', 'flame'] }).map(([t, [name, fx]]) => [t, { name, type: t, pow: 140, acc: 1000, fx, shakti: 1, pri: 0 }]));
/** two partners, one blow */
const JODI = { 'Aag+Hawa': 'Aandhi aur Aag', 'Bijli+Paani': 'Bijli Barsaat', 'Mitti+Paani': 'Keechad Sailaab', 'Aag+Patta': 'Jungle ki Aag', 'Baraf+Hawa': 'Barfeela Toofan', 'Aag+Mitti': 'Jwala Parbat', 'Aag+Loha': 'Lohaar ki Bhatti', 'Dimaag+Raat': 'Bura Sapna', 'Keeda+Patta': 'Bagaan ka Jhund', 'Baraf+Paani': 'Ole ki Maar', 'Bijli+Loha': 'High Voltage', 'Masti+Pehelwan': 'Dangal Mela', 'Naag+Zehar': 'Naagin Dance', 'Hawa+Raat': 'Kaali Aandhi', 'Mitti+Patta': 'Dharti Maa', 'Bijli+Hawa': 'Toofan Mail', 'Aag+Paani': 'Garam Bhaap', 'Dimaag+Masti': 'Jaadu ka Khel', 'Loha+Mitti': 'Pahaad Tod', 'Raat+Zehar': 'Andhera Zehar' };
export const jodiName = (a, b) => a === b ? `Double ${a}` : JODI[[a, b].sort().join('+')] || `${a}-${b} Jodi`;
export const khoobi = (id) => { const d = DEX[id]; if (d.leg) return 'Purani Kahani'; const h = d.no * 5 + (d.stage || 0); return h % 5 < 3 ? KT[d.type] : KR[d.role][h % KR[d.role].length]; };
/** Maha Roop: which fully grown friends can go beyond, and what that does */
export const canMaha = (id) => { const d = DEX[id]; return !d.animal && (d.leg || d.city || d.final && (d.stage >= 1 || d.rar >= 4)); };
export const MAHA = { atk: 1.35, spa: 1.35, def: 1.2, spd: 1.2, spe: 1.15 };
const MROLE = { atk: [1.45, 1.2, 1.1, 1.2, 1.2], spa: [1.1, 1.2, 1.45, 1.2, 1.2], def: [1.3, 1.45, 1.1, 1.3, 1.05], spd: [1.1, 1.3, 1.3, 1.45, 1.05], spe: [1.35, 1.1, 1.35, 1.1, 1.4], hp: [1.35, 1.35, 1.2, 1.35, 1.05], leg: [1.3, 1.2, 1.3, 1.2, 1.2] }, MT2 = { atk: 'Pehelwan', spa: 'Naag', def: 'Loha', spd: 'Dimaag', spe: 'Hawa', hp: 'Mitti', leg: 'Naag' };
/** every species grows its own way in Maha Roop: where its strength goes, and a second type for those who had one */
export const mahaOf = (id) => Object.fromEntries(['atk', 'def', 'spa', 'spd', 'spe'].map((k, i) => [k, MROLE[DEX[id].role]?.[i] || MAHA[k]]));
export const mahaTypes = (id) => { const d = DEX[id], t = MT2[d.role]; return d.types.length > 1 || !t || t === d.type ? d.types : [d.type, t]; };

/** Virat Roop: three turns as a giant. Every move becomes one of these, and each leaves something behind */
export const VIRAT = Object.fromEntries(Object.entries({ Masti: ['Virat Dhamaal', 'The foe loses speed'], Aag: ['Virat Jwala', 'The sun blazes'], Paani: ['Virat Sailaab', 'It starts to rain'], Patta: ['Virat Vriksh', 'Heals a little'], Bijli: ['Virat Gaaj', 'May numb the foe'], Mitti: ['Virat Bhookamp', 'Its resolve goes up'], Hawa: ['Virat Aandhi', 'Its speed goes up'], Baraf: ['Virat Himpaat', 'May freeze the foe'], Zehar: ['Virat Vish', 'Its power goes up'], Keeda: ['Virat Jhund', 'The foe loses power'], Raat: ['Virat Andhera', 'The foe loses resolve'], Loha: ['Virat Fauladi', 'Its defence goes up'], Dimaag: ['Virat Maya', 'The foe’s boosts vanish'], Pehelwan: ['Virat Dangal', 'Its attack goes up'], Naag: ['Virat Phufkaar', 'The foe loses attack'] }).map(([t, [name, note]]) => [t, { name, note }]));
export const viratMove = (mv) => mv.pow ? { name: VIRAT[mv.type].name, type: mv.type, pow: Math.round(Math.max(85, Math.min(130, (mv.multi ? mv.pow * 3 : mv.pow) * .6 + 55))), acc: 1000, fx: SHAKTI[mv.type].fx, phys: mv.phys, vx: mv.type } : { name: 'Virat Dhaal', type: mv.type, pow: 0, acc: 1000, fx: 'buff', guard: 1, pri: 4 };
/** Shakti Vaar: one of a monster's own moves, once per battle, with everything behind it */
export const VAAR = { Masti: 'Hungama Vaar', Aag: 'Jwalamukhi Vaar', Paani: 'Tsunami Vaar', Patta: 'Vanraj Vaar', Bijli: 'Mahagaaj Vaar', Mitti: 'Bhoochaal Vaar', Hawa: 'Bawandar Vaar', Baraf: 'Himyug Vaar', Zehar: 'Halahal Vaar', Keeda: 'Tiddi Dal Vaar', Raat: 'Grahan Vaar', Loha: 'Faulaad Vaar', Dimaag: 'Mayajaal Vaar', Pehelwan: 'Chakravyuh Vaar', Naag: 'Naagraj Vaar' };
export const vaarMove = (mv) => ({ name: VAAR[mv.type], type: mv.type, pow: Math.round(Math.max(100, Math.min(180, (mv.multi ? mv.pow * 3 : mv.pow) * 1.05 + 55))), acc: 1000, fx: SHAKTI[mv.type].fx, phys: mv.phys, vaar: 1 });
/** full or partly written: what a move does, in words */
export const moveText = (mv) => { const s = []; if (mv.multi) s.push(`hits ${mv.multi[0]} to ${mv.multi[1]} times`); if (mv.pri) s.push(mv.pri > 0 ? 'goes first' : 'goes last'); if (mv.crit) s.push('often lands a critical hit'); if (mv.drain) s.push('heals from the damage'); if (mv.rec) s.push('hurts the user a little'); if (mv.heal) s.push(`heals ${Math.round(mv.heal * 100)}% HP${mv.cure ? ' and cures' : ''}`); if (mv.weather) s.push('brings rain'); for (const k of ['up', 'up2']) if (mv[k]) s.push(`${mv[k][2] ? mv[k][2] + '% to raise' : 'raises'} its ${STN[mv[k][0]].toLowerCase()}`); for (const k of ['dn', 'dn2']) if (mv[k]) s.push(`${mv[k][2] ? mv[k][2] + '% to lower' : 'lowers'} the foe’s ${STN[mv[k][0]].toLowerCase()}`); if (mv.st) s.push(`${mv.pow ? mv.st[1] + '% chance of ' : ''}${STATUS[mv.st[0]][0]}`); return s.join(', ').replace(/^./, c => c.toUpperCase()) || 'A plain hit'; };
let uid = Date.now() % 1e9; const rn = (n) => Math.random() * n | 0;
export function make(id, lv, o = {}) { const m = { u: ++uid, id, lv, xp: 0, iv: ST.map(() => rn(32)), nat: Object.keys(NATURES)[rn(10)], mv: movesAt(id, lv), bond: 20, ch: Math.random() < 1 / 200 ? 1 : 0, ...o }; if (DEX[id].leg) m.iv = m.iv.map(v => Math.max(v, 20)); m.hp ??= maxHp(m); return m; }
/** the form a species would have grown into by this level */
export const formAt = (id, lv) => { let q = DEX[id].base; while (DEX[q].next && lv >= (+DEX[q].evo || 30)) q = DEX[q].next; return q; };

// ---------- things you carry
export const ITEMS = {
  matka: ['Matka', 'Clay pot. Catches tired monsters.', 40, 'ball', 1], pakka: ['Pakka Matka', 'Fired twice. Catches better.', 120, 'ball', 1.5], peetal: ['Peetal Matka', 'Brass. Hard to break out of.', 280, 'ball', 2.1], raat: ['Raat Matka', 'Best after dark and in caves.', 200, 'ball', 1], jal: ['Jal Matka', 'Best for Paani monsters.', 160, 'ball', 1], sona: ['Sona Matka', 'Never fails. There are very few.', 0, 'ball', 99],
  tez: ['Tez Matka', 'Four times better on the very first turn.', 180, 'ball', 1], jaal: ['Jaal Matka', 'Netted. Best for Keeda, Hawa and Zehar monsters.', 180, 'ball', 1], angaar: ['Angaar Matka', 'Fireproof. Best for Aag, Mitti and Loha monsters.', 180, 'ball', 1], bhaari: ['Bhaari Matka', 'Best for very big monsters.', 240, 'ball', 1], samay: ['Samay Matka', 'Gets better the longer the battle goes.', 260, 'ball', 1], sapna: ['Sapna Matka', 'Best on a sleeping or frozen monster.', 220, 'ball', 1], dohra: ['Dohra Matka', 'Best for a kind you have caught before.', 200, 'ball', 1], kismat: ['Kismat Matka', 'Could be terrible. Could be wonderful.', 150, 'ball', 1], dostana: ['Dostana Matka', 'Whoever it catches already trusts you.', 300, 'ball', 1.4], dawa: ['Dawa Matka', 'Heals the monster it catches.', 260, 'ball', 1.4], shahi: ['Shahi Matka', 'Made for Shahi and Durlabh monsters.', 1600, 'ball', 1], kahani: ['Kahani Matka', 'Made from diary pages. Only legends respect it.', 0, 'ball', 1],
  nariyal: ['Nariyal Paani', 'Restores 45 HP.', 90, 'heal', 45], sharbat: ['Rooh Sharbat', 'Restores 120 HP.', 280, 'heal', 120], badi: ['Badi Elaichi', 'Restores every move completely.', 700, 'pp', 99], sanjeevani: ['Sanjeevani Ras', 'Wakes a fainted monster at full HP.', 950, 'revive', 1], amrit: ['Amrit Kalash', 'Heals the whole team completely, even in battle.', 3200, 'teamheal'],
  mishri: ['Jaadui Mishri', 'Rare candy. Raises a monster by 3 levels.', 3400, 'level', 3], mahamishri: ['Maha Mishri', 'The rarest candy. Raises a monster by 10 levels.', 0, 'level', 10],
  josh: ['Josh Masala', 'In battle: attack shoots up.', 260, 'boost', 'atk'], tejpatta: ['Tej Patta', 'In battle: power shoots up.', 260, 'boost', 'spa'], dhaal: ['Dhaal Daal', 'In battle: defence shoots up.', 260, 'boost', 'def'], phurti: ['Phurti Shot', 'In battle: speed shoots up.', 260, 'boost', 'spe'],
  ghee: ['Desi Ghee', 'Raises hidden HP talent for good.', 2200, 'vit', 'hp'], badaam: ['Badaam', 'Raises hidden attack talent for good.', 2200, 'vit', 'atk'], chana: ['Bhuna Chana', 'Raises hidden defence talent for good.', 2200, 'vit', 'def'], akhrot: ['Akhrot', 'Raises hidden power talent for good.', 2200, 'vit', 'spa'], saunf: ['Saunf', 'Raises hidden resolve talent for good.', 2200, 'vit', 'spd'], kesar: ['Kesar', 'Raises hidden speed talent for good.', 2200, 'vit', 'spe'],
  khaasdhoop: ['Khaas Dhoop', 'Opens the glowing circle of a place once more today.', 1800, 'khaas'],
  haldi: ['Haldi Doodh', 'Restores 25 HP.', 50, 'heal', 25], kadha: ['Kadha', 'Restores 70 HP.', 160, 'heal', 70], chyawan: ['Chyawanprash', 'Restores 180 HP.', 420, 'heal', 180], thali: ['Poori Thali', 'Restores all HP and cures status.', 900, 'heal', 999], tulsi: ['Tulsi Ark', 'Cures any status.', 90, 'cure'], sanjeev: ['Amla Shakti', 'Wakes a fainted monster at half HP.', 350, 'revive', .5], elaichi: ['Elaichi', 'Restores every move by 10 uses.', 220, 'pp', 10],
  jaggery: ['Gud ki Dali', 'Raises a monster by one level.', 1200, 'level'], barfi: ['Kaju Barfi', 'Your monster likes you more.', 150, 'bond', 25], coil: ['Machhar Coil', 'Wild monsters keep away for a while.', 90, 'coil'], agarbatti: ['Khushboo Dhoop', 'Wild monsters come closer.', 140, 'lure'],
  suraj: ['Suraj Patthar', 'A warm stone. Some monsters evolve with it.', 1500, 'stone'], chaand: ['Chaand Patthar', 'A cold stone. Some monsters evolve with it.', 1500, 'stone'], dosti: ['Dosti ka Dhaaga', 'Evolves a monster that trusts you deeply.', 1500, 'stone'],
  nimbu: ['Nimbu Mirchi', 'Hold: survives one knockout per battle.', 1100, 'hold'], tiffin: ['Tiffin', 'Hold: heals a little every turn.', 1300, 'hold'], ghungroo: ['Ghungroo', 'Hold: speed up by a tenth.', 900, 'hold'], chashma: ['Chashma', 'Hold: moves hit more often.', 800, 'hold'], dumbbell: ['Mugdar', 'Hold: attack up by a tenth.', 1000, 'hold'], surma: ['Surma', 'Hold: power up by a tenth.', 1000, 'hold'],
  maha: ['Maha Mani', 'Once per battle, a fully grown friend can take its Maha Roop.', 0, 'key'], kada: ['Virat Kada', 'Once per battle, a friend grows giant for three turns.', 0, 'key'], sadiphool: ['Sadabahar Phool', 'Needed for old recipes. Grows in the jungle.', 60, 'mat'], moti: ['Samudri Moti', 'A pearl. Aunties collect them.', 300, 'mat'], retsona: ['Sone ki Ret', 'Glitters when nobody looks.', 220, 'mat'], koyla: ['Rail ka Koyla', 'Burns for hours.', 40, 'mat'], aata: ['Aata', 'Flour for cooking.', 20, 'cook'], doodh: ['Doodh', 'Fresh milk.', 30, 'cook'], sabzi: ['Sabzi', 'Whatever was in season.', 25, 'cook'], masala: ['Masala', 'A pinch is enough. Usually.', 35, 'cook'], meetha: ['Gud', 'Sweet and sticky.', 30, 'cook'], rod: ['Machhli ki Bansi', 'Fish wherever there is water.', 0, 'key'], chappal: ['Tez Chappal', 'Run much faster.', 0, 'key'], ticket: ['Pahaad ka Ticket', 'Train to the hills.', 0, 'key'], anda: ['Anda', 'Something is moving inside.', 0, 'key'], naksha: ['Dadi ka Naksha', 'Four places Dadi never got to see.', 0, 'key'], naav: ['Naav ka Pass', 'The boat from Sagar Tat to Jwala Dweep.', 0, 'key'], pankh: ['Badal Pankh', 'A feather that weighs less than nothing. The sky opens above the Pahaad.', 0, 'key'], chaipatti: ['Sunehri Chai Patti', 'Golden tip tea. Smells like early morning.', 180, 'mat'], chip: ['Purana Chip', 'Still warm.', 160, 'mat'], lavastone: ['Jwala Patthar', 'Glows when you hold it.', 240, 'mat'], taara: ['Toota Taara', 'A piece of a star. Make half a wish.', 420, 'mat'],
};
export const NUSKHE = ['Dhamaal', 'Tandoor', 'Baadh', 'Bel Jakad', 'Gaaj', 'Zameen Hila', 'Aandhi', 'Himpaat', 'Kaala Dhuaan', 'Jhund Hamla', 'Daraavna Sapna', 'Hathauda', 'Shatranj Chaal', 'Dangal Daav', 'Ajgar Jakad', 'Aaraam']; // recipes that teach a move
