import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const anchor = 'release: V29.0.0';
const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:32*1024*1024}).trim();
function history(dir, head) {
  const lines = git('-C',dir,'log','--first-parent','--format=%ct %s',head).split('\n');
  const start = lines.findIndex(line => line.slice(line.indexOf(' ')+1) === anchor);
  return start < 0 ? null : lines.slice(0,start+1).reverse();
}

function releaseLines() {
  const head = git('rev-parse','HEAD');
  const local = history('.',head);
  if (local) return local;
  // A shallow Workers checkout may omit the baseline. Fetch only commit objects.
  const dir = mkdtempSync(join(tmpdir(),'wealth-history-'));
  try {
    git('init','--bare',dir);
    git('-C',dir,'fetch','--no-tags','--filter=tree:0','--shallow-since=2026-12-29T00:00:00Z',
      'https://github.com/a562089605/wealth-life.git',head);
    const lines = history(dir,head);
    if (!lines) throw Error('Missing V29.0.0 release anchor');
    return lines;
  } finally { rmSync(dir,{recursive:true,force:true}); }
}

const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const notes = [];
let major=29, minor=0, patch=0;
for (const line of releaseLines()) {
  const date = new Date((Number(line.split(' ')[0])+28800)*1000).toISOString().slice(0,10);
  const title = line.slice(line.indexOf(' ')+1);
  if (/^(docs|test|ci|chore)(\([^)]*\))?:/i.test(title)) continue;
  let note;
  if (title === anchor) {
    note = '新增美甲分级练习和五张共同兴趣地图卡，优化收支流水与债券持仓显示。点击版本号即可查看更新记录。';
  } else {
    if (/^(major:|\w+(\([^)]*\))?!:|\[major\]|新增职业[：:])/i.test(title)) {
      major++; minor=patch=0;
    } else if (/^(feat(\([^)]*\))?:|minor:|\[minor\]|新增)/i.test(title)) {
      minor++; patch=0;
    } else patch++;
    note = title.replace(/^(\w+(\([^)]*\))?!?:|\[(major|minor|patch)\])\s*/i,'').slice(0,160) || '优化游戏体验';
  }
  notes.unshift({version:'V'+[major,minor,patch].join('.'),date,note});
}
const version = notes[0].version;
notes.push({version:'V28.11',date:'',note:'7 种宠物共有 35 张生活事件卡。简化游戏标题和版本标记。'});
const list = notes.map(n=>'<article><strong>'+n.version+'</strong><time>'+n.date+'</time><p>'+escape(n.note)+'</p></article>').join('\n');
const html = readFileSync('index.html','utf8');
const buttons = /(<button [^>]*data-wl-version[^>]*>)V[\d.]+<\/button>/g;
if (html.match(buttons)?.length !== 2 || !html.includes('<!--wl-end-->')) throw Error('Missing release UI');
writeFileSync('index.html',html.replace(buttons,(_,tag)=>tag+version+'</button>')
  .replace(/<!--wl-log-->[\s\S]*?<!--wl-end-->/,()=>'<!--wl-log-->'+list+'<!--wl-end-->'));
const sw = readFileSync('sw.js','utf8');
writeFileSync('sw.js',sw.replace(/^const CACHE="[^"]+";/,'const CACHE="wealth-life-'+version+'-'+git('rev-parse','--short=12','HEAD')+'";'));
writeFileSync('changelog.txt',notes.map(n=>n.version+'  '+n.date+'\n'+n.note).join('\n\n')+'\n');
console.log('Wealth Life',version,notes.length,'entries');
