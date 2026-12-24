const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('./runtime.cjs');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'creative-eval-'));
const script = path.join(__dirname, 'pipeline.cjs');
const base = { brand:'Vita', headline:'Fresh ideas', cta:'Explore', background:'#ffffff', textColor:'#000000', allowedTextColors:['#000000'], minHeadlineSize:48 };
const cases = [
  {name:'already-valid', brief:base, expected:0, noChanges:true},
  {name:'repair', brief:{...base, headline:'Everyday essentials, made simple', textColor:'#dddddd', ctaY:1320}, expected:0, changed:true},
  {name:'multilingual', brief:{...base, headline:'Chào Việt Nam', brand:'Thương hiệu'}, expected:0},
  {name:'wide-brand', brief:{...base, brand:'W'.repeat(27)}, expected:2, fail:'text_bounds'},
  {name:'long-cta', brief:{...base, cta:'W'.repeat(50)}, expected:2, fail:'text_bounds'},
  {name:'unfixable-color', brief:{...base, textColor:'#dddddd', allowedTextColors:['#dddddd']}, expected:2, fail:'contrast'},
  {name:'too-long-headline', brief:{...base, headline:'W'.repeat(100)}, expected:2, fail:'text_bounds'},
  {name:'xml-null', brief:{...base, headline:'bad\u0000text'}, expected:1, error:'headline: invalid XML'},
  {name:'multiline', brief:{...base, headline:'line one\nline two'}, expected:1, error:'headline: multiline'},
  {name:'bad-color', brief:{...base, background:'red'}, expected:1, error:'background and textColor'},
  {name:'missing-field', brief:{...base, cta:''}, expected:1, error:'cta: expected non-empty'},
];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CREATIVE_BROWSER || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
 const page=await browser.newPage();
 let passed=0;
 try {
  for (const item of cases) {
   const dir=path.join(temp,item.name); fs.mkdirSync(dir);
   const input=path.join(dir,'brief.json'); fs.writeFileSync(input,JSON.stringify(item.brief));
   const run=spawnSync(process.execPath,[script,input,dir],{encoding:'utf8'});
   assert.equal(run.status,item.expected,`${item.name}: ${run.stderr}\n${run.stdout}`);
   if (item.error) { assert.ok(run.stderr.includes(item.error)); console.log(`PASS ${item.name}`); passed++; continue; }
   const report=JSON.parse(run.stdout); const disk=JSON.parse(fs.readFileSync(path.join(report.runDir,'report.json'),'utf8'));
   assert.equal(disk.result,item.expected===0?'checks_passed':'needs_review');
   assert.equal(disk.finalFile,disk.versions.at(-1).file);
   if(item.noChanges) assert.equal(disk.versions.length,1);
   if(item.changed) assert.ok(disk.versions[0].changes.length>0);
   if(item.fail) assert.ok(disk.versions.at(-1).checks.some(c=>c.name===item.fail && c.status==='fail'));
   const content=fs.readFileSync(path.join(report.runDir,disk.finalFile),'utf8');
   const independent=await page.evaluate(svg=>{const doc=new DOMParser().parseFromString(svg,'image/svg+xml'); return {valid:!doc.querySelector('parsererror') && doc.documentElement.localName==='svg',count:doc.querySelectorAll('text').length};},content);
   assert.deepEqual(independent,{valid:true,count:3});
   console.log(`PASS ${item.name}`); passed++;
  }
  console.log(`${passed}/${cases.length} cases passed. Temporary files: ${temp}`);
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
