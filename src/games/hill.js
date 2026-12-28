/* Hills. The whole game is written as if the island were flat: people, fights, paths and boxes all live at height nought. The hills are one
   formula that lifts everything at the last moment, on the graphics card, by the height of the ground below it. So every foot, fence, blade
   of grass, shadow and spark stands exactly on the slope, and nothing else had to change. The same formula in here is used by the camera,
   the glider (heights in the air are real heights), walking uphill, and things that roll down. */
import * as THREE from 'three';

/* middle x, middle z, radius, height: on open ground, clear of roads and houses */
export const HILLS = [[20, -46, 18.4, 7], [-17, 49, 17.8, 6.6], [-53, 4, 16, 5.4], [22, 50, 14.8, 4.4], [-18, -52, 14.6, 5], [55, 2, 13.4, 3.8]];
/* the other regions, seen from the middle of each: soft rises beside the streets, never on them. x and z are the region's place divided by 600 */
export const FAR_HILLS = { '1,0': [[34, 12, 12, 4.2], [-35, -4, 12.5, 5], [31, -21, 10, 3]], '-1,0': [[35, 8, 12, 5.4], [-34, 14, 12, 4.4], [-33, -17, 10.5, 3.6]], '0,1': [[35, 2, 10, 2.4], [-35, 9, 10, 2.8]], '1,1': [[34, 9, 12, 3.6], [32, -17, 11, 2.8]], '0,-1': [[-34, 7, 12, 5.2], [35, -3, 12, 4.4], [-31, -21, 9.5, 3]], '-1,1': [[35, 6, 12.5, 5], [-35, -5, 12, 4.4], [32, -21, 9.5, 2.8]], '1,-1': [[-35, 8, 11.5, 3.8], [35, -6, 12, 4.4]], '-2,0': [[36, 6, 11, 4], [-36, -8, 11, 3.4]], '-2,1': [[36, 4, 11, 3.2], [-36, -6, 11, 3.8]] };
export const land = { on: false };
const wave = (x, z) => 1 + .1 * Math.sin(x * .33 + z * .12) * Math.sin(z * .29 - x * .1);
export function hill(x, z) { if (!land.on) return 0; let list = HILLS, s = 0; if (x > 72 || x < -72 || z > 72 || z < -72) { const i = Math.round(x / 600), j = Math.round(z / 600); list = FAR_HILLS[i + ',' + j]; if (!list) return 0; x -= i * 600; z -= j * 600; if (x > 50 || x < -50 || z > 50 || z < -50) return 0; } for (const [a, b, r, h] of list) { const k = 1 - ((x - a) * (x - a) + (z - b) * (z - b)) / (r * r); if (k > 0) s += h * k * k; } return s ? s * wave(x, z) : 0; }
/* how steep the ground is: metres up for each metre towards +x and +z */
export function slope(x, z) { const e = .25; return [(hill(x + e, z) - hill(x - e, z)) / (2 * e), (hill(x, z + e) - hill(x, z - e)) / (2 * e)]; }
const f = (v) => { const s = String(v); return /[.e]/.test(s) ? s : s + '.'; };
const SUM = (list) => list.map(([a, b, r, h]) => `d = p - vec2(${f(a)}, ${f(b)}); k = 1. - dot(d, d) * ${(1 / (r * r)).toFixed(8)}; if (k > 0.) s += ${f(h)} * k * k;`).join(' ');
const CODE = `
float mkHill(vec2 p){ float s = 0., k; vec2 d; if (abs(p.x) > 72. || abs(p.y) > 72.) { vec2 c = floor(p / 600. + .5); p -= c * 600.; if (abs(p.x) > 50. || abs(p.y) > 50.) return 0.; ${Object.entries(FAR_HILLS).map(([id, list], i) => `${i ? 'else ' : ''}if (c.x == ${f(id.split(',')[0])} && c.y == ${f(id.split(',')[1])}) { ${SUM(list)} }`).join(' ')} else return 0.; } else { ${SUM(HILLS)} } return s > 0. ? s * (1. + .1 * sin(p.x * .33 + p.y * .12) * sin(p.y * .29 - p.x * .1)) : 0.; }
vec2 mkSlope(vec2 p){ if (mkHill(p) <= 0.) return vec2(0.); return vec2(mkHill(p + vec2(.25, 0.)) - mkHill(p - vec2(.25, 0.)), mkHill(p + vec2(0., .25)) - mkHill(p - vec2(0., .25))) * 2.; }\n`;
/* for shaders written by hand: include this, then add mkHill(world.xz) to the height */
export const hillCode = () => (land.on ? CODE : 'float mkHill(vec2 p){ return 0.; }\nvec2 mkSlope(vec2 p){ return vec2(0.); }\n');

const C = THREE.ShaderChunk, first = { common: C.common, project_vertex: C.project_vertex, worldpos_vertex: C.worldpos_vertex, normal_vertex: C.normal_vertex, sprite: THREE.ShaderLib.sprite.vertexShader };
/* called once when a game starts, before anything is drawn */
export function raise(on) {
  land.on = on; C.common = on ? first.common + '\n' + CODE : first.common;
  C.project_vertex = on ? first.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', 'vec2 mkHw = (modelMatrix * mvPosition).xz; mvPosition = modelViewMatrix * mvPosition; mvPosition.xyz += viewMatrix[1].xyz * mkHill(mkHw);') : first.project_vertex;
  C.worldpos_vertex = on ? first.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;', 'worldPosition = modelMatrix * worldPosition; worldPosition.y += mkHill(worldPosition.xz);') : first.worldpos_vertex;
  C.normal_vertex = on ? first.normal_vertex.replace('vNormal = normalize( transformedNormal );', `{ vec4 q = vec4(position, 1.);
    #ifdef USE_INSTANCING
      q = instanceMatrix * q;
    #endif
    vec2 g = mkSlope((modelMatrix * q).xz); transformedNormal -= (viewMatrix[0].xyz * g.x + viewMatrix[2].xyz * g.y) * dot(transformedNormal, viewMatrix[1].xyz); } vNormal = normalize( transformedNormal );`) : first.normal_vertex;
  THREE.ShaderLib.sprite.vertexShader = on ? first.sprite.replace(/vec4 mvPosition = [^;]+;/, (m) => m + ' mvPosition.xyz += viewMatrix[1].xyz * mkHill(modelMatrix[3].xz);') : first.sprite;
}
/* what is on a hill is tested where it is really drawn */
const S = new THREE.Sphere(), F = THREE.Frustum.prototype, sprite = F.intersectsSprite;
F.intersectsObject = function (o) { if (o.boundingSphere !== undefined) { if (o.boundingSphere === null) o.computeBoundingSphere(); S.copy(o.boundingSphere).applyMatrix4(o.matrixWorld); } else { const g = o.geometry; if (g.boundingSphere === null) g.computeBoundingSphere(); S.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); } if (land.on && S.radius < 40) S.center.y += hill(S.center.x, S.center.z); return this.intersectsSphere(S); };
F.intersectsSprite = function (o) { return land.on && hill(o.matrixWorld.elements[12], o.matrixWorld.elements[14]) > 0 ? true : sprite.call(this, o); };

/* the camera thinks flat too; just before drawing it is lifted together with the thing it looks at, and put back afterwards */
const at = new THREE.Vector3(), dir = new THREE.Vector3(), keepP = new THREE.Vector3(), keepQ = new THREE.Quaternion(); let up = false;
export function lift(cam, target) {
  up = false; if (!land.on) return; const p = cam.position, h = hill(p.x, p.z), d = Math.max(1, Math.min(14, p.distanceTo(target))); cam.getWorldDirection(dir); at.copy(p).addScaledVector(dir, d); const g = hill(at.x, at.z); if (h === 0 && g === 0) return;
  up = true; keepP.copy(p); keepQ.copy(cam.quaternion); at.y += g; p.y += h; if (at.distanceToSquared(p) > .01) { const roll = cam.up.clone(); cam.lookAt(at); cam.up.copy(roll); } cam.updateMatrixWorld();
}
export function lower(cam) { if (!up) return; up = false; cam.position.copy(keepP); cam.quaternion.copy(keepQ); cam.updateMatrixWorld(); }
