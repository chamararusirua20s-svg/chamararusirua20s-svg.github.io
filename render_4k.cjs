const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlPath = 'file:///D:/Portfolio/saumya_showcase_4k.html';
const out4k = 'D:\\Portfolio\\saumya_stores_showcase_4k.png';

console.log('Rendering 4K (3840x2160) showcase image...');
execFileSync(chromePath, [
  '--headless',
  '--disable-gpu',
  '--no-sandbox',
  '--window-size=3840,2160',
  '--force-device-scale-factor=1',
  '--hide-scrollbars',
  `--screenshot=${out4k}`,
  htmlPath
]);

const stat = fs.statSync(out4k);
const buf = fs.readFileSync(out4k);
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);

console.log('Render complete!');
console.log(`Dimensions: ${width}x${height}`);
console.log(`Size: ${(stat.size / 1024 / 1024).toFixed(2)} MB`);

// Copy to public/projects/ so it's accessible by portfolio web app
const publicProjDir = 'D:\\Portfolio\\public\\projects';
if (!fs.existsSync(publicProjDir)) {
  fs.mkdirSync(publicProjDir, { recursive: true });
}
fs.copyFileSync(out4k, path.join(publicProjDir, 'saumya-stores-showcase-4k.png'));
console.log('Copied to public/projects/saumya-stores-showcase-4k.png');

// Copy to conversation brain artifact directory
const artifactDir = 'C:\\Users\\ASUS TUF\\.gemini\\antigravity\\brain\\cdc2ccff-943f-4b3b-807f-7a9a6c8a1abf';
if (fs.existsSync(artifactDir)) {
  fs.copyFileSync(out4k, path.join(artifactDir, 'saumya_stores_showcase_4k.png'));
  console.log('Copied to artifact directory');
}

// Generate 1080p optimized version
console.log('Generating 1080p downscaled version...');
const html1080 = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#020d07;overflow:hidden;"><img src="file:///D:/Portfolio/saumya_stores_showcase_4k.png" style="width:1920px;height:1080px;display:block;" /></body></html>`;
fs.writeFileSync('D:/Portfolio/scale1080.html', html1080);
const out1080 = 'D:\\Portfolio\\saumya_stores_showcase_1080p.png';
execFileSync(chromePath, [
  '--headless',
  '--disable-gpu',
  '--no-sandbox',
  '--window-size=1920,1080',
  '--force-device-scale-factor=1',
  '--hide-scrollbars',
  `--screenshot=${out1080}`,
  'file:///D:/Portfolio/scale1080.html'
]);
fs.copyFileSync(out1080, path.join(publicProjDir, 'saumya-stores-showcase-1080p.png'));
if (fs.existsSync(artifactDir)) {
  fs.copyFileSync(out1080, path.join(artifactDir, 'saumya_stores_showcase_1080p.png'));
}
console.log('1080p version ready at D:\\Portfolio\\saumya_stores_showcase_1080p.png');

