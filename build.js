const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const out = path.join(root, 'dist');
fs.mkdirSync(out, {recursive:true});
for (const name of ['index.html','translate-utils.js','manifest.json','sw.js','icon-192.png','icon-512.png','og-image.png','privacy-policy.html','terms.html','locales']) {
  fs.cpSync(path.join(root,name), path.join(out,name), {recursive:true});
}
let demo = fs.readFileSync(path.join(root,'index.html'),'utf8')
  .replace('<html lang="en">', '<html lang="en" data-demo="true">')
  .replace(/<script\b[^>]*src="https?:[^>]*>[\s\S]*?<\/script>/g, '')
  .replace(/<div class="promo">[\s\S]*?<\/div>/, '<div class="promo">Offline demo · fixed English sample · choose a target and tap SCAN</div>')
  .replace('<script src="translate-utils.js"></script>', '<script>window.DEMO_LOCALE='+JSON.stringify(JSON.parse(fs.readFileSync(path.join(root,'locales/en.json'),'utf8')))+';</script><script src="translate-utils.js"></script>');
fs.writeFileSync(path.join(out,'demo.html'), demo);
console.log('Built dist/index.html and dist/demo.html');

const assert = require('node:assert/strict');
const vm = require('node:vm');
for (const name of ['index.html','demo.html']) {
  const html = fs.readFileSync(path.join(out,name),'utf8');
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const ref = match[1];
    if (/^(?:[a-z]+:|#|\/\/)/i.test(ref)) continue;
    assert.ok(!ref.startsWith('/'), 'Root-relative link: '+ref);
    assert.ok(fs.existsSync(path.join(out,ref.split(/[?#]/)[0])), 'Missing asset: '+ref);
  }
  for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/src=|application\/ld\+json/.test(match[1])) new vm.Script(match[2], {filename:name});
  }
}
const manifest = JSON.parse(fs.readFileSync(path.join(out,'manifest.json'),'utf8'));
assert.equal(manifest.start_url, './');
assert.equal(manifest.scope, './');
console.log('Validated page assets, inline scripts and relative PWA paths');
