export function parseTime(s) {
  if(typeof s!=='string') return NaN;
  const parts=s.trim().replace(',','.').split(':');
  if(parts.length<2||parts.length>3||!parts.every(p=>/^\d+(?:\.\d+)?$/.test(p))) return NaN;
  if(!parts.slice(0,-1).every(p=>/^\d+$/.test(p))) return NaN;
  const nums=parts.map(Number);
  if(!nums.every(Number.isFinite)) return NaN;
  if(nums.at(-1)>=60||nums.at(-2)>=60) return NaN;
  return nums.reduce((a,n)=>a*60+n,0);
}
export function parseCaptions(raw) {
  if(typeof raw!=='string'||raw.length>2_000_000) throw new Error('Caption file exceeds supported size.');
  const clean=raw.replace(/^\uFEFF/,'').replace(/\r/g,'');
  let segments;
  if(clean.trim().startsWith('[')||clean.trim().startsWith('{')) {
    const data=JSON.parse(clean); segments=Array.isArray(data)?data:data.segments;
    if(!Array.isArray(segments)) throw new Error('Expected a Whisper segment array.');
  } else {
    segments=clean.split(/\n\s*\n/).flatMap(block=>{
      const lines=block.split('\n'),i=lines.findIndex(l=>l.includes('-->'));
      if(i<0)return [];
      const [a,b]=lines[i].split('-->');
      return [{start:parseTime(a),end:parseTime(b.trim().split(/\s+/)[0]),text:lines.slice(i+1).join(' ')}];
    });
  }
  if(segments.length>20000)throw new Error('Too many caption segments.');
  return segments.filter(s=>s&&Number.isFinite(s.start)&&Number.isFinite(s.end)&&s.start>=0&&s.end>s.start&&typeof s.text==='string'&&s.text.trim()).map(s=>({start:s.start,end:s.end,text:s.text.trim().slice(0,4000)})).sort((a,b)=>a.start-b.start);
}
export function selectSegments(segments,keywords,max=20){
  const keys=[...new Set(keywords.split(',').map(k=>k.trim().toLocaleLowerCase()).filter(Boolean))];
  if(!keys.length)throw new Error('Enter at least one keyword.');
  if(!Number.isInteger(max)||max<1||max>100)throw new Error('Clip limit must be between 1 and 100.');
  return segments.filter(s=>keys.some(k=>s.text.toLocaleLowerCase().includes(k))).slice(0,max);
}
export function mergeRanges(segments){
  const ranges=[];
  for(const s of [...segments].sort((a,b)=>a.start-b.start)){
    const last=ranges.at(-1);
    if(last&&s.start<=last.end)last.end=Math.max(last.end,s.end);
    else ranges.push({start:s.start,end:s.end});
  }
  return ranges;
}
export const timestamp=s=>[Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s)%60].map(x=>String(x).padStart(2,'0')).join(':');
