/* IX · anonymous table counts. No sequence data, inferred readings or component scores. */
(()=>{
'use strict';
const figures=[[umbra:text:materials/data/coverage.json]];
const id=x=>document.getElementById(x),all9=q=>Array.from(document.querySelectorAll(q));
const control=(key,value)=>all9('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute('data-'+key)===String(value))));
const svg=id('repeat9'),marks=Array.from(svg.children);
function selectGroup(key){
  const [n,total,distinct,extra]=figures.repeats[key];
  marks.forEach((m,i)=>{
    m.setAttribute('visibility',i<total?'visible':'hidden');
    m.classList.toggle('same9',i>=distinct);
  });
  id('scope9').textContent=key==='concentrated'?'8 with the most matches':key==='remaining'?'Other 49 proteins':'All 57 proteins';
  id('count9').textContent=total+' matches';
  id('distinct9').textContent=distinct;
  id('extra9').textContent=extra;
  svg.setAttribute('aria-label',n+' proteins. '+distinct+' distinct observations and '+extra+' repeat appearances in '+total+' matches.');
  control('count9',key);
}
all9('[data-count9]').forEach(b=>b.addEventListener('click',()=>selectGroup(b.dataset.count9)));
const canvas=id('library9'),c=canvas.getContext('2d');
if(!c)return;
const css=getComputedStyle(document.documentElement),readToken9=k=>css.getPropertyValue('--'+k).trim();
const pale=readToken9('ivory'),ice=readToken9('ice'),ember=readToken9('ember'),blue=readToken9('blue');
const counts=[];
for(const [amount,number] of figures.amine)for(let j=0;j<number;j++)counts.push(amount+figures.carbonyl);
const K=counts.length,N=figures.initial,depth=figures.carbonyl+figures.maxAmine;
const starts=[-1.01,-.65,.05],pitches=[.45,.54,.42],tau=2*Math.PI;
const explain=[
 'All 175 enzymes appear in the first screen. Each strand contains 54 records. The 100 blue strands reappear in both follow-up tables.',
 'Each strand is an enzyme. Each point is a record in the two follow-up tables. The 75 open rings have no follow-up records.',
 'The amber frame marks the 75 omitted enzymes across 185 conditions. Its empty space represents 13,875 unreported combinations. The other 100 enzymes also have 84 gaps.'
];
let mode=1,theta=starts[1],pitch=pitches[1],drag=null,frame=0,tween=null;
const request=()=>{if(!frame)frame=requestAnimationFrame(draw)};
function draw(time){
  frame=0;
  if(tween){
    const u=Math.min(1,Math.max(0,(time-tween.t)/720)),f=1-(1-u)**3;
    theta=tween.a+(starts[mode]-tween.a)*f;pitch=tween.b+(pitches[mode]-tween.b)*f;
    if(u<1)request();else tween=null;
  }
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(2.5,Math.max(1.3,window.devicePixelRatio||1));
  if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
  }
  c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,w,h);
  const cp=Math.cos(pitch),sp=Math.sin(pitch);
  let sz=1,cy=0;
  const floor=mode===0?.335:.667, twist=mode===0?.34:.94;
  function point(k,t){
    const a=(k-(K-1)/2)/N*tau+theta+(t-.5)*twist;
    const radius=.955-.113*Math.sin(t*Math.PI)+.036*Math.cos(2*a+2.1*t);
    const y=(2*t-1)*floor,z=-Math.cos(a)*radius,x=Math.sin(a)*radius;
    const d=z*cp+y*sp,F=4.9/(4.9-d);
    return [w*.5+sz*F*x,cy+sz*F*(z*sp-y*cp),d,F];
  }
  // Fit both ends without shifting the camera as coverage changes.
  let minY=Infinity,maxY=-Infinity;
  for(let k=0;k<N;k++)for(let t=0;t<=1;t++){
    const y=point(k,t)[1];minY=Math.min(minY,y);maxY=Math.max(maxY,y)
  }
  const drawable=h*(w>475?.928:.99);
  sz=Math.min(w*.415,drawable*.92/(maxY-minY));
  cy=(drawable-sz*(minY+maxY))/2;
  function arc(first,last,t,ink,alpha,weight=1){
    c.strokeStyle=ink;c.globalAlpha=alpha;c.lineWidth=weight;
    c.beginPath();
    for(let j=first;j<=last;j++){
      const p=point(j,t);
      if(j===first)c.moveTo(p[0],p[1]);else c.lineTo(p[0],p[1]);
    }
    c.stroke();
  }
  function strand(i,ink,alpha){
    c.globalAlpha=alpha;c.strokeStyle=ink;c.lineWidth=.85;c.beginPath();
    for(let j=0;j<=48;j++){
      const p=point(i,j/48);
      if(!j)c.moveTo(p[0],p[1]);else c.lineTo(p[0],p[1]);
    }
    c.stroke();
  }
  const glyph=Math.max(.88,Math.min(1.65,sz/125));
  arc(0,N,0,blue,.5);
  if(mode===2){
    for(let i=0;i<=10;i++)arc(K,N-1,i/10,ember,i===10?.96:.30,i===10?1.2:.65);
    for(let i=K;i<N;i+=4)strand(i,ember,.24);
    strand(K,ember,.93);strand(N-1,ember,.93);
  }
  const order=Array.from({length:N},(_,i)=>[i,point(i,.5)[2]]).sort((x,y)=>x[1]-y[1]);
  let visible=0;
  for(const [i] of order){
    const length=mode===0?figures.first:counts[i]||0;
    if(length===0){
      const p=point(i,0);
      c.globalAlpha=.83;c.beginPath();c.arc(p[0],p[1],glyph*1.9*p[3],0,tau);c.lineWidth=1;c.strokeStyle=ember;c.stroke();
      continue;
    }
    const stride=mode===0?figures.first:depth;
    for(let j=0;j<length;j++){
      const t=j/(stride-1),[x,y,d,F]=point(i,t);
      const u=Math.min(1,Math.max(0,(d+1.23)/2.46)),r=glyph*F*(.79+.45*u);
      c.globalAlpha=(mode===2?.41:1)*(.255+.74*u);
      c.fillStyle=mode===0?(i<K?ice:pale):j<figures.carbonyl?ice:pale;
      if(j===0||j===length-1){
        c.globalAlpha=(mode===2?.51:1)*(.58+.39*u);
        c.beginPath();c.arc(x,y,r*1.16,0,tau);c.fill()
      }else c.fillRect(x-r*.45,y-r*.45,r,r);
      visible++;
    }
  }
  c.globalAlpha=1;
  canvas.dataset.points=String(visible);
  canvas.dataset.view=theta.toFixed(4)+','+pitch.toFixed(4);
}
function reset(animate=true){
  tween=null;
  if(animate&&!document.body.classList.contains('paused')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    theta=starts[mode]+Math.atan2(Math.sin(theta-starts[mode]),Math.cos(theta-starts[mode]));
    tween={a:theta,b:pitch,t:performance.now()};
  }else{theta=starts[mode];pitch=pitches[mode]}
  request();
}
function show(step){
  mode=step;control('phase9',step);
  id('rows9').textContent=['9,450 records','18,416 records','13,875 unreported'][step];
  id('units9').textContent=['175 enzymes','100 of 175 enzymes','75 × 185'][step];
  id('legend9').firstElementChild.textContent=explain[step];
  reset();
}
all9('[data-phase9]').forEach(btn=>btn.addEventListener('click',()=>show(Number(btn.dataset.phase9))));
id('home9').addEventListener('click',()=>reset());
const limit=v=>Math.max(-1.22,Math.min(1.22,v));
canvas.addEventListener('keydown',e=>{
  const dx={ArrowLeft:-1,ArrowRight:1}[e.key]||0,dy={ArrowDown:-1,ArrowUp:1}[e.key]||0;
  if(e.key==='Home'){e.preventDefault();reset();return}
  if(!dx&&!dy)return;
  e.preventDefault();e.stopPropagation();tween=null;theta+=dx*.24;pitch=limit(pitch+dy*.16);request()
});
canvas.addEventListener('pointerdown',e=>{
  if(e.button||!e.isPrimary)return;
  tween=null;drag=[e.clientX,e.clientY,theta,pitch];canvas.setPointerCapture(e.pointerId)
});
canvas.addEventListener('pointermove',e=>{
  if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
  theta=drag[2]+(e.clientX-drag[0])*5/canvas.clientWidth;pitch=limit(drag[3]+(e.clientY-drag[1])*3/canvas.clientHeight);request()
});
canvas.addEventListener('lostpointercapture',()=>{drag=null});
new ResizeObserver(request).observe(canvas);
new IntersectionObserver(events=>{if(events.some(e=>e.isIntersecting))request()}).observe(canvas);
id('evidence').addEventListener('click',e=>{
  if(current==='campaign'&&route!=='paper'){e.stopImmediatePropagation();evidence('business')}
},true);
request();
})();
