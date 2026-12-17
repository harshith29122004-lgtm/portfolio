(() => {
'use strict';
const projects = {"atlas": {"num": "01", "name": "Atlas", "category": "Company intelligence", "stack": "FastAPI · OpenRouter", "url": "https://harshith-company-research-agent.onrender.com", "title": "Research report", "features": ["Evidence retrieval", "AI analysis", "Source library"]}, "orbit": {"num": "02", "name": "Orbit", "category": "GitHub analytics", "stack": "React · GitHub REST API", "url": "https://harshith-orbit-analytics.onrender.com", "title": "Repository overview", "features": ["Repository activity", "Language breakdown", "API cache"]}, "proof": {"num": "03", "name": "ProofStack", "category": "Evidence workspace", "stack": "TypeScript · Express", "url": "demos/proofstack.html", "title": "Document search", "features": ["Index passages", "Rank evidence", "Export results"]}, "spend": {"num": "04", "name": "SpendSense", "category": "Expense management", "stack": "React · Node.js", "url": "https://harshith-spendsense.onrender.com", "title": "Spending overview", "features": ["Transactions", "Category totals", "Budget insights"]}, "frame": {"num": "05", "name": "FrameBrief", "category": "Video clip planning", "stack": "Whisper captions · JavaScript", "url": "demos/framebrief.html", "title": "Clip workspace", "features": ["Timestamped captions", "Keyword matching", "Clip preview"]}, "air": {"num": "06", "name": "AirKeys", "category": "Gesture keyboard", "stack": "OpenCV · MediaPipe", "url": "demos/airkeys.html", "title": "Gesture workspace", "features": ["Camera input", "Hand landmarks", "Text output"]}};
const screenshots={atlas:'atlas',orbit:'orbit',proof:'proofstack',spend:'spendsense',frame:'framebrief',air:'airkeys'};
const $=id=>document.getElementById(id),stage=$('ws-stage'),assembly=$('ws-assembly'),tabs=[...document.querySelectorAll('.ws-tab')];
if(!stage||!assembly||!tabs.length)return;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let x=0,y=0;
function angle(a,b){x=Math.max(-12,Math.min(12,a));y=Math.max(-16,Math.min(16,b));assembly.style.setProperty('--ws-x',x+'deg');assembly.style.setProperty('--ws-y',y+'deg');}
function select(key){const p=projects[key];if(!p)return;tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.project===key)));$('ws-initial').textContent=p.name[0];$('ws-screen-name').textContent=p.name;$('ws-category').textContent=p.category;$('ws-project-name').textContent=p.name;$('ws-stack').textContent=p.stack;$('ws-open').href=p.url;$('ws-open').setAttribute('aria-label','Open '+p.name+' application in a new tab');const image=$('ws-preview-image');image.src='assets/screenshots/'+screenshots[key]+'.webp';image.alt=p.name+' application screenshot';}
tabs.forEach(b=>b.addEventListener('click',()=>select(b.dataset.project)));
stage.addEventListener('pointermove',e=>{if(motion.matches||e.pointerType==='touch')return;const r=stage.getBoundingClientRect();angle((.5-(e.clientY-r.top)/r.height)*16,((e.clientX-r.left)/r.width-.5)*22);});
stage.addEventListener('pointerleave',()=>angle(0,0));
stage.addEventListener('keydown',e=>{const d={ArrowLeft:[0,-3],ArrowRight:[0,3],ArrowUp:[-3,0],ArrowDown:[3,0]}[e.key];if(!d)return;e.preventDefault();angle(x+d[0],y+d[1]);});
$('ws-reset').addEventListener('click',()=>angle(0,0));
select('atlas');angle(0,0);
})();
