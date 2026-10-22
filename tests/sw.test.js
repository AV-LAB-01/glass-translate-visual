const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('service worker uses sub-path URLs and preserves unrelated caches',async()=>{
  const handlers = {}, deleted = [], scope = 'https://example.test/nested/glass/';
  let assets;
  const context = vm.createContext({URL,Promise,
    self:{location:{origin:'https://example.test'},registration:{scope},addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:()=>{},clients:{claim:()=>{}}},
    caches:{open:async()=>({addAll:async values=>{assets=values;}}),keys:async()=>['other-app','glass-translate-visual-v3','glass-translate-visual-v4'],delete:async key=>deleted.push(key)}
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8'),context);
  let pending;
  handlers.install({waitUntil:promise=>pending=promise});await pending;
  for(const asset of assets) assert.ok(new URL(asset,scope).href.startsWith(scope));
  handlers.activate({waitUntil:promise=>pending=promise});await pending;
  assert.deepEqual(deleted,['glass-translate-visual-v3']);
  for(const url of ['https://example.test/other-app/','https://external.test/api']) {
    handlers.fetch({request:{url,method:'GET'},respondWith:()=>assert.fail('Unrelated request intercepted')});
  }
});
