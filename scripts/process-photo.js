import sharp from 'sharp';

async function processPhoto() {
  const inputPath = 'public/assets/profile.jpg';
  const transparentPath = 'public/assets/profile-nobg.png';
  const darkStudioPath = 'public/assets/profile-dark.png';

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const { width, height } = metadata;

  // Get raw RGBA buffer
  const { data } = await image
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const visited = new Uint8Array(width * height);
  const isBg = new Uint8Array(width * height);

  function isRedBgPixel(idx) {
    const r = data[idx * 4];
    const g = data[idx * 4 + 1];
    const b = data[idx * 4 + 2];
    return r > 65 && g < 55 && b < 60 && (r - Math.max(g, b)) > 25;
  }

  // BFS Queue for flood filling from the outer borders
  const queue = [];

  for (let x = 0; x < width; x++) {
    queue.push(x, 0);
    queue.push(x, 1);
  }
  for (let y = 0; y < height * 0.75; y++) {
    queue.push(0, Math.floor(y));
    queue.push(1, Math.floor(y));
    queue.push(width - 1, Math.floor(y));
    queue.push(width - 2, Math.floor(y));
  }

  let head = 0;
  while (head < queue.length) {
    const x = queue[head++];
    const y = queue[head++];
    const idx = y * width + x;

    if (visited[idx]) continue;
    visited[idx] = 1;

    if (isRedBgPixel(idx)) {
      isBg[idx] = 1;

      if (x > 0 && !visited[idx - 1]) queue.push(x - 1, y);
      if (x < width - 1 && !visited[idx + 1]) queue.push(x + 1, y);
      if (y > 0 && !visited[idx - width]) queue.push(x, y - 1);
      if (y < height - 1 && !visited[idx + width]) queue.push(x, y + 1);
    }
  }

  // Defringing pass: find edge pixels of the person near the background that have red color spill
  const edgeDist = 3;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (isBg[idx]) continue;

      // Check if near background
      let nearBg = false;
      for (let dy = -edgeDist; dy <= edgeDist && !nearBg; dy++) {
        for (let dx = -edgeDist; dx <= edgeDist && !nearBg; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            if (isBg[ny * width + nx]) nearBg = true;
          }
        }
      }

      if (nearBg) {
        const offset = idx * 4;
        const r = data[offset];
        const g = data[offset + 1];
        const b = data[offset + 2];

        // If pixel is jacket/hair (dark) or has red reflection, neutralize red
        if (r > g + 10 && g < 80 && b < 80) {
          const avg = Math.round((g + b) * 0.5);
          data[offset] = avg;
          data[offset + 1] = avg;
          data[offset + 2] = avg;
        }
      }
    }
  }

  const noBgData = Buffer.from(data);
  const darkStudioData = Buffer.from(data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const pixelOffset = idx * 4;

      if (isBg[idx]) {
        noBgData[pixelOffset + 3] = 0;

        // Dark Studio Spotlight Vignette in Obsidian & Muted Gold Radiance
        const dx = (x - width * 0.5) / (width * 0.5);
        const dy = (y - height * 0.32) / (height * 0.5);
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Inner spotlight: #242428 with subtle gold tone, outer background: #0E0E10
        const factor = Math.min(Math.max(1 - dist * 0.65, 0), 1);
        const bgR = Math.round(14 + factor * 26);
        const bgG = Math.round(14 + factor * 22);
        const bgB = Math.round(16 + factor * 14);

        darkStudioData[pixelOffset] = bgR;
        darkStudioData[pixelOffset + 1] = bgG;
        darkStudioData[pixelOffset + 2] = bgB;
        darkStudioData[pixelOffset + 3] = 255;
      }
    }
  }

  await sharp(noBgData, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(transparentPath);

  await sharp(darkStudioData, { raw: { width, height, channels: 4 } })
    .jpeg({ quality: 96 })
    .toFile(darkStudioPath);

  console.log('Processed photo with edge defringing.');
}

processPhoto().catch(console.error);
