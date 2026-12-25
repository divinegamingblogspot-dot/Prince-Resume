/* Makes a light twin (<name>.lite.glbz) of every 3D person for the game's Low data mode: about a third of the triangles and
   smaller textures. Shapes, bones, faces and clips stay the same. Run after changing a model:
   npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp ; node scripts/lite_models.mjs [names] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { simplifyPrimitive, textureCompress, prune, compactPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const want = process.argv.slice(2), list = ['aiko', 'cast'].flatMap((d) => fs.readdirSync('models/' + d).filter((f) => f.endsWith('.glb')).map((f) => 'models/' + d + '/' + f)).filter((f) => !want.length || want.includes(path.basename(f, '.glb')));
let a = 0, b = 0;
for (const f of list) {
  const doc = await io.read(f); let before = 0, after = 0;
  for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
    const n = p.getIndices() ? p.getIndices().getCount() / 3 : 0; before += n; if (n < 400) { after += n; continue; }
    const face = /eye|lash|teeth|tongue|brow|mouth/i.test((m.getName() || '') + (p.getMaterial() ? p.getMaterial().getName() : ''));
    simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: face ? .6 : p.listTargets().length ? .3 : .22, error: face ? .0008 : .005, lockBorder: false }); compactPrimitive(p); after += p.getIndices().getCount() / 3;
  }
  await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 74 }), prune({ keepAttributes: true, keepLeaves: true, keepSolidTextures: true, keepExtras: true }));
  const glb = Buffer.from(await io.writeBinary(doc)), z = zlib.gzipSync(glb, { level: 9 }), out = f.replace(/\.glb$/, '.lite.glbz'); fs.writeFileSync(out, z); a += fs.statSync(f + 'z').size; b += z.length;
  console.log(path.basename(f), Math.round(before / 1000) + 'k -> ' + Math.round(after / 1000) + 'k triangles,', (fs.statSync(f + 'z').size / 1048576).toFixed(1) + ' -> ' + (z.length / 1048576).toFixed(1), 'MB');
}
console.log('total', (a / 1048576).toFixed(1), '->', (b / 1048576).toFixed(1), 'MB');
