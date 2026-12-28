/* Noise for shaders, and the painted plan of the village land (roads, cobbles, field; off everywhere else). On their own so that every shading file can use them. */
export const NOISE = `
float mkH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float mkN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mkH(i), mkH(i + vec2(1, 0)), f.x), mix(mkH(i + vec2(0, 1)), mkH(i + 1.), f.x), f.y); }
float mkF(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * mkN(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`;
export const plan = { map: { value: null }, on: { value: 0 } };
