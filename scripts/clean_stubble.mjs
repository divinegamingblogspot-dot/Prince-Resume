/* The stubble painted on the men's skin showed as a square patch on the cheek up close. Put those pixels back to
   the plain skin, keeping their toned-down lips. Run: node scripts/clean_stubble.mjs <node_modules> */
import { createRequire } from 'module';
const req = createRequire(process.argv[2].replace(/\/?$/, '/') + 'x.js');
const { NodeIO } = req('@gltf-transform/core'); const { ALL_EXTENSIONS } = req('@gltf-transform/extensions'); const { MeshoptDecoder, MeshoptEncoder } = req('meshoptimizer'); const sharp = req('sharp');
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const dir = new URL('../models/', import.meta.url).pathname;
const skin = (doc) => doc.getRoot().listMaterials().find((m) => m.getName() === 'Skin').getBaseColorTexture();
const raw = (t) => sharp(Buffer.from(t.getImage())).raw().toBuffer({ resolveWithObject: true });
const MEN = ['kael', 'taro', 'bram', 'orin', 'kazan', 'dorian'];
for (const f of MEN.map((m) => m + '.glb')) {
  const doc = await io.read(dir + 'cast/' + f), tex = skin(doc), { data, info } = await raw(tex), c = info.channels, W = info.width, H = info.height;
  let n = 0;
  /* the stubble block sits in one strip of the texture; lay plain skin from beside it over everything there but the lips */
  for (let y = Math.round(H * .375); y < H * .66; y++) for (let x = Math.round(W * .835); x < W * .962; x++) {
    const o = (y * W + x) * c, q = (y * W + x - Math.round(W * .2)) * c;
    if (((x / W - .9105) / .0165) ** 2 + ((y / H - .5175) / .023) ** 2 < 1) continue;   // the lips
    for (let k = 0; k < 3; k++) data[o + k] = data[q + k]; n++;
  }
  if (n > 500) { tex.setImage(await sharp(data, { raw: { width: info.width, height: info.height, channels: c } }).webp({ quality: 92 }).toBuffer()).setMimeType('image/webp'); await io.write(dir + 'cast/' + f, doc); }
  console.log(f, n, n > 500 ? 'cleaned' : 'left');
}
