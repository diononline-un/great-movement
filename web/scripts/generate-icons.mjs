import { mkdirSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const crcTable = Array.from({ length: 256 }, (_, value) => {
  let crc = value;
  for (let bit = 0; bit < 8; bit += 1) crc = (crc & 1) ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  return crc >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, checksum]);
}

function segmentDistance(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function renderIcon(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const paper = [245, 249, 251];
  const yellow = [255, 202, 52];
  const ink = [54, 62, 64];
  const lines = [
    [0.35, 0.67, 0.44, 0.38],
    [0.50, 0.69, 0.58, 0.24],
    [0.62, 0.66, 0.72, 0.36],
  ];

  for (let y = 0; y < size; y += 1) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < size; x += 1) {
      const px = (x + 0.5) / size;
      const py = (y + 0.5) / size;
      const edge = 0.75 / size;
      const circleCoverage = Math.max(0, Math.min(1, (0.44 - Math.hypot(px - 0.5, py - 0.5)) / edge + 0.5));
      let colour = paper.map((channel, index) => channel + (yellow[index] - channel) * circleCoverage);
      for (const [ax, ay, bx, by] of lines) {
        const coverage = Math.max(0, Math.min(1, (0.014 - segmentDistance(px, py, ax, ay, bx, by)) / edge + 0.5));
        colour = colour.map((channel, index) => channel + (ink[index] - channel) * coverage);
      }
      const offset = row + 1 + x * 4;
      raw[offset] = Math.round(colour[0]);
      raw[offset + 1] = Math.round(colour[1]);
      raw[offset + 2] = Math.round(colour[2]);
      raw[offset + 3] = 255;
    }
  }

  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

mkdirSync(new URL("../public/icons/", import.meta.url), { recursive: true });
for (const size of [192, 512]) {
  writeFileSync(new URL(`../public/icons/icon-${size}.png`, import.meta.url), renderIcon(size));
}
