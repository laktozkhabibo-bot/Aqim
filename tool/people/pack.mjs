// Makes a person of tool/people/build.py small. usage: node pack.mjs IN.glb OUT.bin
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, resample, sparse, quantize } from '@gltf-transform/functions';
import { gzipSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS), doc = await io.read(process.argv[2]);
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const t of p.listTargets()) for (const s of t.listSemantics()) if (s !== 'POSITION') t.setAttribute(s, null);
await doc.transform(resample({ tolerance: 4e-4 }), dedup(), prune(), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 }), sparse({ ratio: 0.5 }), prune());
const b = gzipSync(await io.writeBinary(doc), { level: 9 });
writeFileSync(process.argv[3], b);
console.log(process.argv[3], b.length);
