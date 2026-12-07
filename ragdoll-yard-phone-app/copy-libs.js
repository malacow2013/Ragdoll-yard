// Copies the two libraries into www/vendor so the app has no external links.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, 'www', 'vendor'); fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(require.resolve('three/build/three.min.js'), path.join(out, 'three.min.js'));
fs.copyFileSync(path.join(path.dirname(require.resolve('cannon/package.json')), 'build', 'cannon.min.js'), path.join(out, 'cannon.min.js'));
console.log('libraries copied to www/vendor/');
