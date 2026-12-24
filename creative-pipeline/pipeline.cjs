const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { pathToFileURL } = require('node:url');

async function main() {
  const start = Date.now();
  const input = process.argv[2] || path.join(__dirname, 'brief.example.json');
  const output = process.argv[3] || path.join(__dirname, 'output');
  const brief = JSON.parse(fs.readFileSync(input, 'utf8'));
  for (const key of ['brand', 'headline', 'cta', 'background', 'textColor']) {
    if (typeof brief[key] !== 'string' || !brief[key].trim()) throw Error(`${key}: expected non-empty string`);
    for (const char of brief[key]) {
      const n = char.codePointAt(0);
      if (!(n === 9 || n === 10 || n === 13 || (n >= 32 && n <= 0xD7FF) || (n >= 0xE000 && n <= 0xFFFD) || (n >= 0x10000 && n <= 0x10FFFF))) throw Error(`${key}: invalid XML character U+${n.toString(16).toUpperCase()}`);
    }
    if (['brand', 'headline', 'cta'].includes(key) && /[\r\n\t]/.test(brief[key])) throw Error(`${key}: multiline or tab text is not supported`);
  }
  const hex = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
  if (!hex(brief.background) || !hex(brief.textColor)) throw Error('background and textColor must be #RRGGBB');
  const allowed = brief.allowedTextColors || [brief.textColor];
  if (!Array.isArray(allowed) || !allowed.length || !allowed.every(hex)) throw Error('allowedTextColors must be a non-empty array of #RRGGBB');
  const minHeadline = brief.minHeadlineSize ?? 48, maxHeadline = brief.headlineSize ?? 92, bodySize = brief.bodySize ?? 40;
  if (![minHeadline, maxHeadline, bodySize].every(Number.isInteger) || minHeadline < bodySize || maxHeadline < minHeadline || maxHeadline > 200 || bodySize < 16) throw Error('Require 16 ≤ bodySize ≤ minHeadlineSize ≤ headlineSize ≤ 200');
  const initialCtaY = brief.ctaY ?? 1200;
  if (!Number.isInteger(initialCtaY) || initialCtaY < 0 || initialCtaY > 2000) throw Error('ctaY must be an integer from 0 to 2000');
  const runDir = path.join(output, `run-${new Date().toISOString().replace(/[:.]/g, '-')}-${randomUUID().slice(0, 8)}`);
  fs.mkdirSync(runDir, { recursive: true });
  fs.writeFileSync(path.join(runDir, 'brief.json'), JSON.stringify(brief, null, 2) + '\n');
  let browser;
  const report = { result: 'needs_review', stopReason: '', finalFile: null, versions: [], elapsedMs: 0, limitations: ['Only this template is inspected.', 'Font metrics are specific to the recorded browser and machine; review appearance in the target renderer.', 'Claims, logos, imagery and publishing rights require human review.'] };
  const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126*c[0]+.7152*c[1]+.0722*c[2]; };
  const contrast = (a,b) => { const x=lum(a), y=lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
  const state = { color: brief.textColor, size: maxHeadline, ctaY: initialCtaY, lines: [brief.headline] };
  const render = () => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><rect width="1080" height="1350" fill="${brief.background}"/><g font-family="Arial" fill="${state.color}"><text data-role="brand" x="90" y="150" font-size="${bodySize}">${esc(brief.brand)}</text><text data-role="headline" x="90" y="530" font-size="${state.size}">${state.lines.map((line,i) => `<tspan x="90" dy="${i ? state.size * 1.2 : 0}">${esc(line)}</tspan>`).join('')}</text><text data-role="cta" x="90" y="${state.ctaY}" font-size="${bodySize}">${esc(brief.cta)}</text></g></svg>`;
  try {
    const { chromium } = require('./runtime.cjs');
    const executablePath = process.env.CREATIVE_BROWSER || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const fontPath = process.env.CREATIVE_ARIAL || 'C:\\Windows\\Fonts\\arial.ttf';
    if (!fs.existsSync(fontPath)) throw Error('Arial font file unavailable');
    browser = await chromium.launch({ executablePath, headless: true });
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    report.browser = { version: browser.version(), font: 'Arial', fontFile: path.basename(fontPath), executable: path.basename(executablePath) };
    for (let i=0; i<4; i++) {
      const file = `creative-v${i+1}.svg`, svg = render();
      fs.writeFileSync(path.join(runDir, file), svg);
      await page.goto(pathToFileURL(path.resolve(runDir, file)).href);
      const measured = await page.evaluate(async () => {
        await document.fonts.ready;
        const svg = document.documentElement;
        if (svg.localName !== 'svg' || document.querySelector('parsererror')) throw Error('SVG XML parse failed');
        if (!document.fonts.check('40px Arial')) throw Error('Arial font unavailable');
        return [...document.querySelectorAll('text[data-role]')].map(el => { const b=el.getBBox(); return { role:el.dataset.role, x:b.x, y:b.y, width:b.width, height:b.height }; });
      });
      if (measured.length !== 3) throw Error('Missing expected text elements');
      const ratio = contrast(brief.background, state.color);
      const checks = [
        {name:'xml_parse', status:'pass', method:'Chromium SVG document parser'},
        {name:'contrast', status: ratio >= 4.5 ? 'pass':'fail', value: +ratio.toFixed(3), minimum:4.5},
        {name:'allowed_color', status: allowed.some(c => c.toLowerCase() === state.color.toLowerCase()) ? 'pass':'fail', value:state.color, allowed},
        {name:'text_bounds', status:measured.every(b => b.x >= 80 && b.y >= 80 && b.x+b.width <= 1000 && b.y+b.height <= 1270) ? 'pass':'fail', bounds:measured, safeArea:[80,80,1000,1270]},
        {name:'hierarchy', status:state.size >= minHeadline && state.size >= bodySize ? 'pass':'fail', headlineSize:state.size, minHeadline, bodySize},
        {name:'overlap', status: measured.some((a,i) => measured.slice(i+1).some(b => a.x < b.x+b.width && b.x < a.x+a.width && a.y < b.y+b.height && b.y < a.y+a.height)) ? 'fail':'pass'},
      ];
      const defects = checks.filter(c => c.status === 'fail');
      const changes=[];
      if (defects.length && i < 3) {
        if (defects.some(d=>d.name==='contrast' || d.name==='allowed_color')) {
          const candidate = allowed.find(c => contrast(brief.background,c)>=4.5);
          if (candidate && candidate.toLowerCase()!==state.color.toLowerCase()) { changes.push({field:'color',from:state.color,to:candidate}); state.color=candidate; }
        }
        if (measured[2].y+measured[2].height>1270 && state.ctaY!==1200) { changes.push({field:'ctaY',from:state.ctaY,to:1200}); state.ctaY=1200; }
        if (measured[1].x+measured[1].width>1000 || measured[1].y+measured[1].height>1270) {
          if (state.lines.length===1 && /\s/.test(brief.headline.trim())) {
            const words=brief.headline.trim().split(/\s+/); const middle=Math.ceil(words.length/2); const lines=[words.slice(0,middle).join(' '),words.slice(middle).join(' ')].filter(Boolean);
            if (lines.length>1) { changes.push({field:'lines',from:state.lines,to:lines}); state.lines=lines; }
          } else if (state.size>minHeadline) { const next=Math.max(minHeadline,state.size-4); changes.push({field:'headlineSize',from:state.size,to:next}); state.size=next; }
        }
      }
      report.versions.push({file,checks,changes}); report.finalFile=file;
      if (!defects.length) { report.result='checks_passed'; report.stopReason='all checks passed'; break; }
      if (!changes.length) { report.stopReason=i===3?'iteration limit':'no allowed correction'; break; }
    }
  } catch (error) {
    report.stopReason = `inspection unavailable: ${error.message}`;
    report.versions.push({file:report.finalFile,checks:[{name:'inspection',status:'unverified',reason:error.message}],changes:[]});
  } finally {
    if (browser) await browser.close();
    report.elapsedMs = Date.now()-start;
    if (report.versions.length && report.versions[0].checks) {
      const first = report.versions[0].checks.filter(c => c.status === 'fail').map(c => c.name);
      const last = report.versions.at(-1).checks;
      report.summary = { initialFailures: first, resolved: first.filter(n => last.some(c => c.name === n && c.status === 'pass')), newFailures: last.filter(c => c.status === 'fail' && !first.includes(c.name)).map(c => c.name) };
    }
    fs.writeFileSync(path.join(runDir,'report.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({runDir,...report},null,2));
  }
  if (report.result!=='checks_passed') process.exitCode=2;
}
main().catch(e => { console.error(e.message); process.exitCode=1; });
