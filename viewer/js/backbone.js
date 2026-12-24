const C={i:53,j:253,r:1,lo:1,lim:10,pose:rot(-.44,.23)},CA=measures.raw;
let diffs=CA.map(m=>m.map(p=>m.map(q=>norm(sub(p,q)))));
function colorAt(x,v){
 let alpha=cap(Math.abs(x)/v)**.61;return rgbValues[x>0?'ivory':'blue'].map(c=>Math.round(c*alpha))
}
function updateCA(){
 let {i,j,r,lo,lim}=C,n=298-lo,inScope=Math.min(i,j)>=lo,stats=measures.stats[lo===1?0:1],a=i-1,b=j-1;
 act($('allCA'),lo===1);act($('scopeCA'),lo===116);act($('fineCA'),lim<1);act($('wideCA'),lim===10);
 for(let id of ['i','j'])$('res'+id).value=C[id];
 let vals=diffs.map(m=>m[a][b]);
 $('localRead').innerHTML='<b>'+MM[H+0].seq[a]+i+' ↔ '+MM[H+0].seq[b]+j+' · Cα</b><br>Reference '+fmt(vals[0])+' Å<br>'+['Earlier','Pilot repeat'].map((s,k)=>s+' '+fmt(vals[k+1])+' Å &nbsp; Δ '+diff(vals[k+1]-vals[0])+' Å').join('<br>')+(inScope?'':'<br><b>Outside this interval. The selection remains on the full trace.</b>');
 $('printedCA').textContent=$('localRead').innerText;
 $('scaleCA').innerHTML='Shorter −'+lim+'<i>'+Array.from({length:41},(_,n)=>'<b style="background:var(--'+(n<20?'blue':'ivory')+');opacity:'+Math.pow(Math.abs(n-20)/20,.61)+'"></b>').join('')+'</i>+'+lim+' Å longer';
 for(let j=1;j<=2;j++){
 let can=$('heat'+j),c=can.getContext('2d'),d=stats[j-1];
 can.width=can.height=n;let buf=c.createImageData(n,n);
 for(let y=lo-1,o=0;y<297;y++)for(let x=lo-1;x<297;x++){
 let q=diffs[j][y][x]-diffs[0][y][x],col=colorAt(q,lim);
 for(let p of col)buf.data[o++]=p;
 buf.data[o++]=255
 }
 c.putImageData(buf,0,0);
 let val=vals[j]-vals[0],desc=runs[j]+' minus reference · '+lo+'–297 · Δ '+diff(val)+' Å at '+i+', '+C.j+(inScope?'':' outside crop');
 can.setAttribute('aria-label',desc+'. Arrows move. Enter chooses this comparison.');
 let block=can.parentElement;block.classList.toggle('now',r===j);
 let marker=block.querySelector('.pinCA');marker.hidden=!inScope;
 marker.style.left=(C.j-lo+.5)/n*100+'%';marker.style.top=(i-lo+.5)/n*100+'%';
 block.querySelector('.interval').hidden=lo!==1;
 block.querySelector('span').textContent='';
 let box=block.parentElement;
 for(let a of ['X','Y'])box.querySelector('.ax'+a).innerHTML='<b>'+lo+'</b>'+(lo===1?'<b>115 | 116</b>':'<b>crop</b>')+'<b>297</b>';
 block.querySelector('.bound').hidden=lo!==1;
 
 $('stat'+j).innerHTML='<strong>'+d.rms.toFixed(4)+' Å</strong> RMS · '+num(lim===10?d.over10:d.overLocal)+' saturated pairs';
 }
 $('totalCA').textContent=n+' positions · '+num(stats[0].n)+' pairs per comparison';
 $('focusMap').textContent='Reference  /  '+runs[r]+'  ·  full chain A';
 drawCA();glass()
}
function drawCA(){
 let [c,w,h]=prepare('traceCA');if(!w)return;
 let lists=[0,C.r].map(k=>MM[H+k].ca.map(p=>apply(C.pose,sub(p,MM[H+0].center)))),bb=bounds(lists.flat()),ctr=bb.map(q=>(q[0]+q[1])/2),s=Math.min((w/2-22)/(bb[0][1]-bb[0][0]),(h-46)/(bb[1][1]-bb[1][0]));
 lists.forEach((m,j)=>{
 let X=w*(.25+.5*j),at=p=>[X+(p[0]-ctr[0])*s,h/2-(p[1]-ctr[1])*s];
 c.save();c.beginPath();c.rect(j*w/2,0,w/2,h);c.clip();c.lineCap='round';
 let rr=MM[H+(j?C.r:0)].ca;
 for(let i of m.map((_,i)=>i).slice(1).sort((x,y)=>m[x][2]-m[y][2])){
 if(norm(sub(rr[i],rr[i-1]))>=4.3)continue;
 let q=at(m[i]),p=at(m[i-1]);c.globalAlpha=1;seg(c,p,q,'ground',3.7);c.globalAlpha=.56+.44*cap(.55+m[i][2]/110);seg(c,p,q,i<115?'gray':'ice',i<115?1.65:2.45)
 }
 c.globalAlpha=1;let a=at(m[C.i-1]),b=at(m[C.j-1]);seg(c,a,b,'ember',1.6,[4,3]);
 for(let [p,n,u] of [[a,C.i,-1],[b,C.j,1]]){
 let q=[Math.max(X-w/4+18,Math.min(X+w/4-18,p[0]+(p[0]<X?1:-1)*21)),Math.min(h-11,Math.max(11,p[1]+22*u))];dotAt(c,p,4,'ember');seg(c,p,q,'ember');
 c.fillStyle=tint('ground');c.fillRect(q[0]-13,q[1]-8,26,16);textAt(c,n,...q,'ivory','center',11)
 }
 c.restore()
 })
}
for(let r of [1,2]){
 let b=$('heat'+r);
 b.onclick=e=>{let t=b.getBoundingClientRect(),n=298-C.lo,j=C.lo+Math.floor((e.clientX-t.left)*n/t.width),i=C.lo+Math.floor((e.clientY-t.top)*n/t.height);Object.assign(C,{r,i,j});updateCA()};
 b.onkeydown=e=>{if(!e.key.startsWith('Arrow')&&e.key!=='Enter')return;e.preventDefault();C.r=r;
 let clip=n=>Math.min(297,Math.max(C.lo,n));
 if(e.key!=='Enter'){C.i=clip(C.i+(e.key==='ArrowDown')-(e.key==='ArrowUp'));C.j=clip(C.j+(e.key==='ArrowRight')-(e.key==='ArrowLeft'))}updateCA()}
}
for(let [id,change] of Object.entries({allCA:{lo:1},scopeCA:{lo:116},wideCA:{lim:10},fineCA:{lim:.15},localPair:{i:149,j:253},farPair:{i:53,j:253}}))$(id).onclick=()=>{Object.assign(C,change);updateCA()};
for(let k of ['i','j'])$('res'+k).onchange=e=>{C[k]=Math.max(1,Math.min(297,Math.round(+e.target.value)||1));updateCA()};
let turnCA;
$('traceCA').onpointerdown=e=>{turnCA=[e.clientX,e.clientY,C.pose];e.target.setPointerCapture(e.pointerId)};
$('traceCA').onpointermove=e=>{if(turnCA){C.pose=mat(rot(.014*(e.clientX-turnCA[0]),.014*(e.clientY-turnCA[1])),turnCA[2]);drawCA()}};
$('traceCA').onlostpointercapture=()=>turnCA=null;
$('traceCA').onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();C.pose=mat(rot(.18*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),.18*((e.key==='ArrowDown')-(e.key==='ArrowUp'))),C.pose);drawCA()}}
