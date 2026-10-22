const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname,'..');
function boot(storage = new Map(), demo = true) {
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  const elements = new Map();
  class Element {
    constructor() {
      this.style = {}; this.children = []; this.textContent = ''; this.value = ''; this.clientWidth = 320; this.clientHeight = 600;
      const classes = new Set();
      this.classList = {add: c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c),toggle:c=>classes.has(c)?classes.delete(c):classes.add(c)};
    }
    set innerHTML(value) { this.markup = value; this.children = []; }
    get innerHTML() { return this.markup || ''; }
    appendChild(child) { this.children.push(child); }
    addEventListener(type,fn) {this['on'+type] = fn;}
    remove() {}
    getContext() {throw new Error('Demo must not use camera canvas');}
  }
  for (const [,id] of html.matchAll(/id="([^"]+)"/g)) elements.set(id,new Element());
  const screens = ['login-screen','app-screen','paywall-screen'].map(id=>elements.get(id));
  const context = vm.createContext({
    window:{TranslateUtils:require('../translate-utils.js'),DEMO_LOCALE:JSON.parse(fs.readFileSync(path.join(root,'locales/en.json'),'utf8'))},
    document:{documentElement:{dataset:{demo:String(demo)}},getElementById:id=>elements.get(id),createElement:()=>new Element(),querySelectorAll:selector=>selector==='.screen'?screens:[]},
    localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)},
    navigator:{}, console, setTimeout:()=>0, confirm:()=>true,
    fetch:url=>{if(!demo && url === 'locales/en.json') return Promise.resolve({json:async()=>({})});throw new Error('Unexpected network request: '+url);}
  });
  const script = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].find(m=>m[2].includes('const TU ='))[2];
  vm.runInContext(script.replace('init();','globalThis.ready = init();'),context);
  return {context,elements,storage};
}
test('demo boots with corrupt history and user storage without camera or network',async()=>{
  const app = boot(new Map([['demo-gltv-history','{'],['demo-gltv-user','{']]));
  await app.context.ready;
  assert.ok(app.elements.get('app-screen').classList.contains('active'));
  assert.equal(app.elements.get('btn-start-cam').textContent,'SAMPLE SCENE');
  assert.equal(app.elements.get('source-select').disabled,true);
});
test('demo scan, history, target selection, export and free scan gate work',async()=>{
  const app = boot(); await app.context.ready;
  await app.elements.get('btn-start-cam').onclick();
  const target = app.elements.get('target-select'); target.value='fr';target.onchange();
  await app.elements.get('btn-scan').onclick();
  const layer=app.elements.get('ocr-layer');
  assert.ok(layer.children[0].innerHTML.includes('Bonjour'));
  app.elements.get('btn-hist').onclick();
  assert.equal(app.elements.get('history-list').children.length,1);
  app.elements.get('btn-export-hist').onclick();
  for(let i=0;i<5;i++) await app.elements.get('btn-scan').onclick();
  assert.ok(app.elements.get('paywall-screen').classList.contains('active'));
  assert.equal(app.storage.get('demo-gltv-count'),'5');
  await app.elements.get('pw-subscribe').onclick();
  assert.ok(app.elements.get('app-screen').classList.contains('active'));
  await app.elements.get('btn-scan').onclick();
  assert.equal(app.storage.get('demo-gltv-count'),'6');
  app.elements.get('btn-clear-hist').onclick();
  assert.equal(app.storage.has('demo-gltv-history'),false);
});
test('OCR and history text are escaped before rendering',async()=>{
  const app = boot(new Map([['demo-gltv-history',JSON.stringify([{original:'<img src=x onerror=alert(1)>',translated:'<script>alert(1)</script>',from:'<en>',to:'es',ts:0}])]]));
  await app.context.ready;app.elements.get('btn-hist').onclick();
  const row=app.elements.get('history-list').children[0];
  assert.ok(row.innerHTML.includes('&lt;img'));
  assert.ok(!row.innerHTML.includes('<script>'));
  row.onclick();
  assert.ok(app.elements.get('ocr-layer').children[0].innerHTML.includes('&lt;script&gt;'));
});

test('main HUD boots with malformed persisted state when CDN clients are absent',async()=>{
  const app = boot(new Map([['gltv-history','{}'],['gltv-user','{'],['gltv-count','bad']]),false);
  await app.context.ready;
  assert.equal(app.elements.get('free-count').textContent,'5 free');
  assert.equal(typeof app.elements.get('btn-scan').onclick,'function');
});
