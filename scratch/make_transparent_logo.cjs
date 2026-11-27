const fs = require('fs');
const zlib = require('zlib');

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePng(buf) {
  let pos = 8;
  let idatBufs = [];
  let width = 0, height = 0;

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.slice(pos + 4, pos + 8).toString('ascii');
    if (type === 'IHDR') {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
    } else if (type === 'IDAT') {
      idatBufs.push(buf.slice(pos + 8, pos + 8 + len));
    }
    pos += 12 + len;
  }

  const inflated = zlib.inflateSync(Buffer.concat(idatBufs));
  const bpp = 4; // RGBA
  const stride = width * bpp;
  const decoded = Buffer.alloc(width * height * 4);

  let srcPos = 0;
  for (let y = 0; y < height; y++) {
    const filter = inflated[srcPos++];
    const rowStart = y * stride;
    const prevRowStart = (y - 1) * stride;

    for (let x = 0; x < stride; x++) {
      const byte = inflated[srcPos++];
      const left = (x >= bpp) ? decoded[rowStart + x - bpp] : 0;
      const up = (y > 0) ? decoded[prevRowStart + x] : 0;
      const upLeft = (y > 0 && x >= bpp) ? decoded[prevRowStart + x - bpp] : 0;

      let val = 0;
      if (filter === 0) val = byte;
      else if (filter === 1) val = (byte + left) & 0xff;
      else if (filter === 2) val = (byte + up) & 0xff;
      else if (filter === 3) val = (byte + Math.floor((left + up) / 2)) & 0xff;
      else if (filter === 4) val = (byte + paethPredictor(left, up, upLeft)) & 0xff;

      decoded[rowStart + x] = val;
    }
  }

  return { width, height, data: decoded };
}

function encodePng(width, height, rgba) {
  // Simple uncompressed / filter 0 PNG encoder
  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // Filter None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  const deflated = zlib.deflateSync(raw);

  const pngHeader = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdr = Buffer.alloc(25);
  ihdr.writeUInt32BE(13, 0);
  ihdr.write('IHDR', 4);
  ihdr.writeUInt32BE(width, 8);
  ihdr.writeUInt32BE(height, 12);
  ihdr[16] = 8; // bit depth
  ihdr[17] = 6; // color type RGBA
  ihdr[18] = 0; // compression
  ihdr[19] = 0; // filter
  ihdr[20] = 0; // interlace
  const crc32 = require('zlib').crc32 || simpleCrc32;
  // compute CRC for IHDR
  writeCrc(ihdr, 4, 17);

  // IDAT
  const idat = Buffer.alloc(deflated.length + 12);
  idat.writeUInt32BE(deflated.length, 0);
  idat.write('IDAT', 4);
  deflated.copy(idat, 8);
  writeCrc(idat, 4, deflated.length + 4);

  // IEND
  const iend = Buffer.alloc(12);
  iend.writeUInt32BE(0, 0);
  iend.write('IEND', 4);
  writeCrc(iend, 4, 4);

  return Buffer.concat([pngHeader, ihdr, idat, iend]);
}

// CRC32 implementation
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) c = 0xedb88320 ^ (c >>> 1);
    else c = c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function writeCrc(buf, offset, length) {
  let c = 0xffffffff;
  for (let i = 0; i < length; i++) {
    c = crcTable[(c ^ buf[offset + i]) & 0xff] ^ (c >>> 8);
  }
  c = (c ^ 0xffffffff) >>> 0;
  buf.writeUInt32BE(c, offset + length);
}

// Process logo:
const fileBuf = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.user_uploaded/media_1795703689296_f6b6118f.png');
const { width, height, data } = decodePng(fileBuf);

console.log('Decoded original PNG:', width, 'x', height);
console.log('Top-left decoded pixel RGBA:', data[0], data[1], data[2], data[3]);

// Background color is roughly: R: 250..255, G: 245..255, B: 240..255
// Find true content bounds
let minX = width, maxX = 0, minY = height, maxY = 0;
const bgR = data[0], bgG = data[1], bgB = data[2];

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const idx = (y * width + x) * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
    if (diff > 18) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

console.log('True content bounding box:', { minX, maxX, minY, maxY, w: maxX - minX, h: maxY - minY });

// Create transparent version with padding around content
const pad = 12;
const cropX = Math.max(0, minX - pad);
const cropY = Math.max(0, minY - pad);
const cropW = Math.min(width - cropX, (maxX - minX) + pad * 2);
const cropH = Math.min(height - cropY, (maxY - minY) + pad * 2);

console.log('Cropped dimensions:', { cropW, cropH });

const outData = Buffer.alloc(cropW * cropH * 4);

for (let y = 0; y < cropH; y++) {
  for (let x = 0; x < cropW; x++) {
    const srcIdx = ((cropY + y) * width + (cropX + x)) * 4;
    const dstIdx = (y * cropW + x) * 4;

    const r = data[srcIdx];
    const g = data[srcIdx + 1];
    const b = data[srcIdx + 2];
    const a = data[srcIdx + 3];

    // Distance from background color
    const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);

    if (diff <= 12) {
      // 100% transparent background
      outData[dstIdx] = 0;
      outData[dstIdx + 1] = 0;
      outData[dstIdx + 2] = 0;
      outData[dstIdx + 3] = 0;
    } else if (diff < 40) {
      // Smooth anti-aliased edge
      const alphaFactor = (diff - 12) / 28;
      outData[dstIdx] = r;
      outData[dstIdx + 1] = g;
      outData[dstIdx + 2] = b;
      outData[dstIdx + 3] = Math.round(alphaFactor * 255);
    } else {
      // Solid content
      outData[dstIdx] = r;
      outData[dstIdx + 1] = g;
      outData[dstIdx + 2] = b;
      outData[dstIdx + 3] = 255;
    }
  }
}

const transparentPng = encodePng(cropW, cropH, outData);
fs.writeFileSync('public/images/riaura/riaura_logo_official.png', transparentPng);
fs.writeFileSync('images/riaura/riaura_logo_official.png', transparentPng);
fs.writeFileSync('public/images/riaura_logo_official.png', transparentPng);
fs.writeFileSync('images/riaura_logo_official.png', transparentPng);
console.log('Saved transparent cropped logo to public/images and images!');
