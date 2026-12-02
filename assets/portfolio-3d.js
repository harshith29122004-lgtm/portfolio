(() => {
'use strict';
const canvas=document.getElementById('sculpture'), pause=document.getElementById('scene-toggle'), reset=document.getElementById('scene-reset'), fallback=document.getElementById('scene-fallback');
if(!canvas||!pause||!reset)return;
const ctx=canvas.getContext('2d');
if(!ctx){fallback.hidden=false;pause.disabled=true;reset.disabled=true;return;}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches, visible=true, dragging=false, activePointer=null, lastX=0,lastY=0, yaw=.52,pitch=-.45,frame=0,lastTime=0,w=0,h=0;
const vertices=[], faces=[], rings=96,sides=12;
const sub=(a,b)=>a.map((v,i)=>v-b[i]), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
function path(t){const radius=1.18+.43*Math.cos(3*t);return [radius*Math.cos(2*t),radius*Math.sin(2*t),.53*Math.sin(3*t)];}
for(let i=0;i<rings;i++){
 const t=i/rings*Math.PI*2,c=path(t), tangent=unit(sub(path(t+.001),path(t-.001))), normal=unit(cross(tangent,[0,0,1])), binormal=unit(cross(tangent,normal));
 for(let j=0;j<sides;j++){const a=j/sides*Math.PI*2;vertices.push(c.map((v,k)=>v+.23*(normal[k]*Math.cos(a)+binormal[k]*Math.sin(a))));}
}
for(let i=0;i<rings;i++)for(let j=0;j<sides;j++){const ni=(i+1)%rings,nj=(j+1)%sides;faces.push([i*sides+j,ni*sides+j,ni*sides+nj,i*sides+nj]);}
function rotate(v){const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);const x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy;return [x,v[1]*cx-z*sx,v[1]*sx+z*cx];}
function draw(){
 if(!w||!h)return;
 ctx.clearRect(0,0,w,h);
 const size=Math.min(w,h),scale=size*.24,centerX=w*.5,centerY=h*.47;
 ctx.strokeStyle='rgba(57,49,39,.09)';ctx.lineWidth=1;
 for(let i=1;i<=3;i++){ctx.beginPath();ctx.ellipse(centerX,h*.81,size*(.15+i*.065),size*(.026+i*.012),0,0,Math.PI*2);ctx.stroke();}
 ctx.strokeStyle='rgba(57,49,39,.10)';ctx.setLineDash([3,6]);ctx.beginPath();ctx.moveTo(centerX,20);ctx.lineTo(centerX,h-20);ctx.moveTo(20,centerY);ctx.lineTo(w-20,centerY);ctx.stroke();ctx.setLineDash([]);
 const vs=vertices.map(rotate), pts=vs.map(v=>{const p=5.8/(5.8-v[2]);return [centerX+v[0]*scale*p,centerY-v[1]*scale*p]});
 const sorted=faces.map(f=>({f,z:f.reduce((s,i)=>s+vs[i][2],0)/4})).sort((a,b)=>a.z-b.z);
 for(const {f} of sorted){
  let n=unit(cross(sub(vs[f[1]],vs[f[0]]),sub(vs[f[3]],vs[f[0]])));
  const light=Math.max(0,n[0]*-.35+n[1]*.65+n[2]*.67), tone=.46+.54*light;
  const red=Math.round(128+112*tone),green=Math.round(26+45*tone),blue=Math.round(14+22*tone);
  ctx.fillStyle='rgb('+red+','+green+','+blue+')';ctx.strokeStyle='rgba(88,22,13,.19)';ctx.lineWidth=.42;
  ctx.beginPath();f.forEach((i,k)=>k?ctx.lineTo(...pts[i]):ctx.moveTo(...pts[i]));ctx.closePath();ctx.fill();ctx.stroke();
 }
}
function resize(){const b=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.75);w=b.width;h=b.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
function loop(now){frame=0;if(paused||!visible||document.hidden)return;const delta=lastTime?Math.min(now-lastTime,40):0;lastTime=now;if(!dragging)yaw+=delta*.00032;draw();frame=requestAnimationFrame(loop);}
function sync(){pause.textContent=paused?'Play rotation':'Pause rotation';pause.setAttribute('aria-pressed',String(paused));if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(loop);else draw();}
pause.addEventListener('click',()=>{paused=!paused;sync();});
reset.addEventListener('click',()=>{yaw=.52;pitch=-.45;draw();});
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;dragging=true;activePointer=e.pointerId;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!dragging||e.pointerId!==activePointer)return;yaw+=(e.clientX-lastX)*.008;pitch=Math.max(-1.5,Math.min(1.5,pitch+(e.clientY-lastY)*.008));lastX=e.clientX;lastY=e.clientY;draw();});
function release(){dragging=false;activePointer=null;}
canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
canvas.addEventListener('keydown',e=>{const move={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]}[e.key];if(!move)return;e.preventDefault();yaw+=move[0];pitch=Math.max(-1.5,Math.min(1.5,pitch+move[1]));draw();});
if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize);
if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.05}).observe(canvas);
document.addEventListener('visibilitychange',sync);
if(reduced.addEventListener)reduced.addEventListener('change',e=>{paused=e.matches;sync();});
resize();sync();
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduced.matches){
 document.querySelectorAll('.project,.feature').forEach(card=>{
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(1200px) rotateX('+(-y*3)+'deg) rotateY('+(x*3)+'deg)';});
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
 });
}
})();