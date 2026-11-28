import fs from 'fs';
import path from 'path';

function isBitSet(value, position) {
  return (value & (1 << position)) !== 0;
}

export function parseBrainGeometry(json) {
  const model = json.model || json;
  const vertices = model.vertices || [];
  const normals = model.normals || [];
  const faces = model.faces || [];
  const uvs = model.uvs && model.uvs[0] ? model.uvs[0] : [];
  const scale = model.scale || 1.0;

  const positionsOut = [];
  const normalsOut = [];
  const uvsOut = [];

  let offset = 0;
  const zLength = faces.length;

  while (offset < zLength) {
    const type = faces[offset++];
    const isQuad = isBitSet(type, 0);
    const hasMaterial = isBitSet(type, 1);
    const hasFaceUv = isBitSet(type, 2);
    const hasFaceVertexUv = isBitSet(type, 3);
    const hasFaceNormal = isBitSet(type, 4);
    const hasFaceVertexNormal = isBitSet(type, 5);
    const hasFaceColor = isBitSet(type, 6);
    const hasFaceVertexColor = isBitSet(type, 7);

    if (isQuad) {
      const v0 = faces[offset];
      const v1 = faces[offset + 1];
      const v2 = faces[offset + 2];
      const v3 = faces[offset + 3];
      offset += 4;

      if (hasMaterial) offset++;
      if (hasFaceUv) offset++;

      let uv0 = 0, uv1 = 0, uv2 = 0, uv3 = 0;
      if (hasFaceVertexUv) {
        uv0 = faces[offset++];
        uv1 = faces[offset++];
        uv2 = faces[offset++];
        uv3 = faces[offset++];
      }

      let faceNorm = null;
      if (hasFaceNormal) {
        const ni = faces[offset++] * 3;
        faceNorm = [normals[ni], normals[ni + 1], normals[ni + 2]];
      }

      let n0 = null, n1 = null, n2 = null, n3 = null;
      if (hasFaceVertexNormal) {
        const n0i = faces[offset++] * 3;
        const n1i = faces[offset++] * 3;
        const n2i = faces[offset++] * 3;
        const n3i = faces[offset++] * 3;
        n0 = [normals[n0i], normals[n0i + 1], normals[n0i + 2]];
        n1 = [normals[n1i], normals[n1i + 1], normals[n1i + 2]];
        n2 = [normals[n2i], normals[n2i + 1], normals[n2i + 2]];
        n3 = [normals[n3i], normals[n3i + 1], normals[n3i + 2]];
      }

      if (hasFaceColor) offset++;
      if (hasFaceVertexColor) offset += 4;

      // Triangle A: v0, v1, v3
      const addVertex = (vIdx, nVal, uvIdx) => {
        const vi = vIdx * 3;
        positionsOut.push(vertices[vi] * scale, vertices[vi + 1] * scale, vertices[vi + 2] * scale);
        if (nVal) {
          normalsOut.push(nVal[0], nVal[1], nVal[2]);
        } else if (faceNorm) {
          normalsOut.push(faceNorm[0], faceNorm[1], faceNorm[2]);
        }
        if (hasFaceVertexUv && uvs.length) {
          const uvi = uvIdx * 2;
          uvsOut.push(uvs[uvi], uvs[uvi + 1]);
        }
      };

      // Tri A
      addVertex(v0, n0, uv0);
      addVertex(v1, n1, uv1);
      addVertex(v3, n3, uv3);

      // Tri B: v1, v2, v3
      addVertex(v1, n1, uv1);
      addVertex(v2, n2, uv2);
      addVertex(v3, n3, uv3);

    } else {
      const v0 = faces[offset++];
      const v1 = faces[offset++];
      const v2 = faces[offset++];

      if (hasMaterial) offset++;
      if (hasFaceUv) offset++;

      let uv0 = 0, uv1 = 0, uv2 = 0;
      if (hasFaceVertexUv) {
        uv0 = faces[offset++];
        uv1 = faces[offset++];
        uv2 = faces[offset++];
      }

      let faceNorm = null;
      if (hasFaceNormal) {
        const ni = faces[offset++] * 3;
        faceNorm = [normals[ni], normals[ni + 1], normals[ni + 2]];
      }

      let n0 = null, n1 = null, n2 = null;
      if (hasFaceVertexNormal) {
        const n0i = faces[offset++] * 3;
        const n1i = faces[offset++] * 3;
        const n2i = faces[offset++] * 3;
        n0 = [normals[n0i], normals[n0i + 1], normals[n0i + 2]];
        n1 = [normals[n1i], normals[n1i + 1], normals[n1i + 2]];
        n2 = [normals[n2i], normals[n2i + 1], normals[n2i + 2]];
      }

      if (hasFaceColor) offset++;
      if (hasFaceVertexColor) offset += 3;

      const addVertex = (vIdx, nVal, uvIdx) => {
        const vi = vIdx * 3;
        positionsOut.push(vertices[vi] * scale, vertices[vi + 1] * scale, vertices[vi + 2] * scale);
        if (nVal) {
          normalsOut.push(nVal[0], nVal[1], nVal[2]);
        } else if (faceNorm) {
          normalsOut.push(faceNorm[0], faceNorm[1], faceNorm[2]);
        }
        if (hasFaceVertexUv && uvs.length) {
          const uvi = uvIdx * 2;
          uvsOut.push(uvs[uvi], uvs[uvi + 1]);
        }
      };

      addVertex(v0, n0, uv0);
      addVertex(v1, n1, uv1);
      addVertex(v2, n2, uv2);
    }
  }

  // Calculate center and bounding sphere
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < positionsOut.length; i += 3) {
    const x = positionsOut[i];
    const y = positionsOut[i + 1];
    const z = positionsOut[i + 2];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }

  const center = [
    (minX + maxX) / 2,
    (minY + maxY) / 2,
    (minZ + maxZ) / 2
  ];

  return {
    positions: positionsOut,
    normals: normalsOut,
    uvs: uvsOut,
    bounds: {
      min: [minX, minY, minZ],
      max: [maxX, maxY, maxZ],
      center: center
    },
    vertexCount: positionsOut.length / 3
  };
}

// Convert all files in scripts/brainfacts2/3DBrain/models/
const inputDir = path.resolve('scripts/brainfacts2/3DBrain/models');
const outputDir = path.resolve('public/models/brain');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.js'));
console.log(`Found ${files.length} model files in ${inputDir}`);

const manifest = [];

for (const file of files) {
  const filePath = path.join(inputDir, file);
  const rawContent = fs.readFileSync(filePath, 'utf-8');
  try {
    const json = JSON.parse(rawContent);
    const parsed = parseBrainGeometry(json);
    const id = file.replace('.js', '');
    const outName = `${id}.json`;
    const outPath = path.join(outputDir, outName);
    
    // Write optimized JSON
    fs.writeFileSync(outPath, JSON.stringify({
      id,
      name: json.model?.name || id,
      vertexCount: parsed.vertexCount,
      bounds: parsed.bounds,
      positions: parsed.positions,
      normals: parsed.normals,
      uvs: parsed.uvs
    }));

    manifest.push({
      id,
      file: outName,
      vertexCount: parsed.vertexCount,
      bounds: parsed.bounds
    });
    console.log(`✓ Processed ${id}: ${parsed.vertexCount} vertices`);
  } catch (err) {
    console.error(`✗ Error processing ${file}:`, err);
  }
}

fs.writeFileSync(path.join(outputDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\nSuccessfully converted ${manifest.length} models to ${outputDir}/manifest.json`);
