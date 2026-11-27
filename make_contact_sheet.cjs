const fs = require('fs');
const { execFileSync } = require('child_process');

const dir = 'D:/Portfolio/saumya_screenshots';
const files = [
  'Screenshot 2026-11-26 223020.png',
  'Screenshot 2026-11-26 225400.png',
  'Screenshot 2026-11-26 225454.png',
  'Screenshot 2026-11-26 230149.png',
  'Screenshot 2026-11-26 230320.png',
  'Screenshot 2026-11-26 230349.png',
  'Screenshot 2026-11-26 230353.png',
  'Screenshot 2026-11-26 230433.png',
  'Screenshot 2026-11-26 230439.png',
  'Screenshot 2026-11-26 230530.png',
  'Screenshot 2026-11-26 230604.png',
  'Screenshot 2026-11-26 173643.png',
  'Screenshot 2026-11-26 174529.png',
  'Screenshot 2026-11-26 175436.png'
];

let itemsHtml = files.map(f => `
  <div style="border: 2px solid green; padding: 10px; margin: 10px; background: #111; color: white;">
    <h3>${f}</h3>
    <img src="file:///${dir}/${f}" style="max-width: 400px; max-height: 250px; display: block;" />
  </div>
`).join('');

const html = `<!DOCTYPE html>
<html>
<head><title>Contact Sheet</title></head>
<body style="background: black; display: flex; flex-wrap: wrap;">
  ${itemsHtml}
</body>
</html>`;

fs.writeFileSync('D:/Portfolio/contact_sheet.html', html);
console.log('contact_sheet.html created');
