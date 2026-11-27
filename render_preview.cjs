const { execFileSync } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const html = `<!DOCTYPE html>
<html>
<head>
<style>
  body { margin: 0; padding: 0; background: #000; overflow: hidden; }
  img { width: 1280px; height: 720px; display: block; object-fit: contain; }
</style>
</head>
<body>
  <img src="file:///D:/Portfolio/saumya_stores_showcase_4k.png" />
</body>
</html>`;

fs.writeFileSync('D:/Portfolio/preview_wrapper.html', html);
execFileSync(chromePath, [
  '--headless',
  '--disable-gpu',
  '--window-size=1280,720',
  '--screenshot=D:\\Portfolio\\saumya_stores_showcase_preview.png',
  'file:///D:/Portfolio/preview_wrapper.html'
]);

console.log('Preview written successfully!');
