const lookup6=new Map(observed.map((o,i)=>[o.id,i])), nom6=v=>!v.u&&!v.p, cat6=v=>v.u?(v.p?1:0):v.p?2:3;
let mode6=0,flowMode6=0,selected6=observed.findIndex(v=>v.id===sample.id),site6=0,view6=I,filter6=0,anchors6=[],paths6=[],anim6=0;

const chosen6=()=>observed[selected6],pc6=q=>(q/1e4).toFixed(4);
function syncGap6(){
 if(epochV!==4)filter6=0;
 let subset=gapData.E.filter(([id])=>{let j=lookup6.get(id);return filter6===0||j!==undefined&&(filter6===1||nom6(observed[j]))});
 gapGroups[1]=subset;
 all('[data-group6]').forEach(b=>act(b,+b.dataset.group6===filter6));
 let n=gapCounts(subset,7167)[0],v=chosen6();
 $('cross6').textContent=filter6===0?'Choose a group to compare its scores with the same 49 references. Subgroups use the completed queue.':n+' of '+subset.length+' below 0.7167. '+(subset.some(r=>r[0]===v.id)?'Selected in the landscape · '+v.id+' · '+pc6(v.q):'Your selected protein lies outside this group.');
 document.querySelector('.gapLede b').textContent=(100*n/subset.length).toFixed(1)+'%';
 $('gapBase6').textContent='of '+[num(subset.length)+' environmental models','229 models with matches','57 nominations'][filter6]+' fall below 0.7167, the lowest average among 49 modeled controls.';
}
function setGroup6(k){if(k&&epochV!==4)changeEpoch(4);filter6=k;syncGap6();gapPct=1;cancelAnimationFrame(gapFrame);updateGap()}
function curve6(c,x,y,X,Y,col,opacity,width=1){
 c.globalAlpha=opacity;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x,mix(y,Y,.53),X,mix(y,Y,.48),X,Y);c.strokeStyle=tint(col);c.lineWidth=width;c.stroke();c.globalAlpha=1
}
function field6(t=1){
 let el=$('rays6');if(!el.clientWidth)return;
 let [c,w,h]=prepare('rays6'),a=15,W=w-2*a,x=q=>a+W*q/10000,m=w<620,sz=m?11:13;
 let ridge=h*.24,base=h*.63,spread=i=>a+W*(i+.5)/229;
 let marks=packGap(fullSeries,x,Math.min(3,w*.003),h*.25,ridge);
 textAt(c,'4,992  /  chain mean',a,12,'light','left',sz);
 textAt(c,'0.7167',w-a,12,'ice','right',sz);
 for(let i=0;i<=4;i++){let px=x(i*2500);seg(c,[px,42],[px,ridge+h*.15],'steel',.75,[1,4]);textAt(c,''+(i/4),px,33,'gray','center',sz)}
 seg(c,[x(7167),43],[x(7167),ridge+h*.16],'ice',1,[3,3]);seg(c,[x(7167),43],[w-a-46,14],'ice',.7)
 c.fillStyle=tint('light');c.globalAlpha=.62;
 for(let p of marks){c.beginPath();c.arc(p.x,p.y,Math.max(p.r,.42),0,Math.PI*2);c.fill()}
 c.globalAlpha=1;
 let sky=new Map(marks.map(p=>[p.key,p])),max=Math.max(...observed.map(v=>v.calls.length)),dy=(h-base-36)/max;
 anchors6=observed.map((v,i)=>[spread(i),base]);
 for(let i of [...observed.keys(),selected6]){
  let v=observed[i],hot=i===selected6,z=sky.get(v.id),x1=spread(i),n=mode6===0?v.calls.length:mode6===1?v.sets:v.calls.filter(m=>m[2]===2).length;
  let col=hot?'ember':mode6===2&&n?'ivory':'ice',y=mix(z.y,base,t),b=mix(z.x,x1,t);
  if(hot){dotAt(c,[z.x,z.y],6,'ember',true);dotAt(c,[z.x,z.y],2,'ember')}
  curve6(c,z.x,z.y,b,y,col,hot?1:n?(m?.22:.38):.08,hot?2:m?.7:1);
  c.globalAlpha=t*(n?1:.17);seg(c,[b,y],[b,y+n*dy],col,hot?2:1);
  dotAt(c,[b,y],hot?4:Math.min(1.8,W/680),col);
  for(let j=1;j<=n;j++)dotAt(c,[b,y+j*dy],Math.max(.55,Math.min(W/630,dy*.36)),col);
  c.globalAlpha=1;
 }
 textAt(c,'229 proteins',a,h-13,'light','left',sz);textAt(c,['858 matches','389 sets','159 supported'][mode6],w-a,h-13,'ice','right',sz);
}
function flow6(){
 if(!$('flow6').clientWidth)return;
 let [c,w,h]=prepare('flow6'),a=14,W=w-2*a,m=w<650,sz=m?11:13;
 paths6=[];let y0=46,y1=h*.48,y2=h-53;
 if(flowMode6===2){
  let sets=[fullSeries,observed.map(v=>[v.id,v.q]),observed.filter(nom6).map(v=>[v.id,v.q])];
  for(let [j,arr] of sets.entries()){
   let mid=h*(.21+j*.29),x=q=>a+q*W/10000;
   textAt(c,['All predictions','With a match','Nominated'][j],a,mid-h*.115,'light','left',sz);
   textAt(c,num(gapCounts(arr,7167)[0])+' / '+num(arr.length),w-a,mid-h*.115,'ice','right',sz);
   let packed=packGap(arr,x,Math.min(2+j*2.5,w*.008*(j+1)),h*.19,mid);
   seg(c,[a,mid],[w-a,mid],'steel',.5);seg(c,[x(7167),mid-h*.10],[x(7167),mid+h*.11],'ice',1,[3,3]);
   for(let p of packed){
    let i=lookup6.get(p.key),hot=i===selected6;
    dotAt(c,[p.x,p.y],Math.max(.5,p.r),hot?'ember':j===2?'ice':'light');if(hot)dotAt(c,[p.x,p.y],6,'ember',true);
    if(i!==undefined)paths6.push([p.x,p.y,i])
   }
  }
  textAt(c,'Below 0.7167',a,12,'ice','left',sz);
  for(let i=0;i<=4;i++)textAt(c,''+(i/4),a+i*W/4,h-20,'gray','center',sz);return
 }
 let lists=[0,1,2,3].map(n=>observed.filter(v=>cat6(v)===n));
 const boxes=[[0,.33],[.36,.53],[.56,.7],[.73,1]],loc=(lo,hi,j,n)=>a+W*mix(lo,hi,(j+.5)/n);
 textAt(c,'229  /  one thread per protein',a,16,'light','left',sz);
 let draw=i=>{
 let v=observed[i],j=cat6(v),ids=lists[j],b=ids.indexOf(v),hot=i===selected6;
 let x0=loc(0,1,i,229),x1=loc(...boxes[j],b,ids.length),hue=hot?'ember':j===3?'ice':'light',alpha=hot?1:flowMode6===1&&j!==3?.09:j===3?.65:m?.2:.4;
 curve6(c,x0,y0,x1,y1-31,hue,alpha,hot?2:1);
 function sample(a,b,X,Y){
  for(let k=1;k<50;k++){let u=k/50,z=1-u;paths6.push([mix(a,X,u*u*(3-2*u)),mix(b,Y,3*z*z*u*.53+3*z*u*u*.48+u**3),i])}
 }
 sample(x0,y0,x1,y1-31);
 for(let pt of [[x0,y0],[x1,y1-31]]){
  c.globalAlpha=hot?1:Math.min(1,alpha*2);dotAt(c,pt,hot?3:1.25,hue);c.globalAlpha=1;
  paths6.push([...pt,i])
 }
 if(j===3){
  let end=v.g?loc(.02,.66,ids.filter(a=>a.g).indexOf(v),56):a+.88*W;
  curve6(c,x1,y1+30,end,y2,hue,hot?1:.59,hot?2:1);sample(x1,y1+30,end,y2);
  for(let pt of [[x1,y1+30],[end,y2]]){dotAt(c,pt,hot?3:1.5,hue);paths6.push([...pt,i])}
 }
 };
 observed.forEach((_,i)=>draw(i));draw(selected6);
 for(let [j,[l,r]] of boxes.entries()){
  let center=a+W*(l+r)/2;let ink=j===3?'ice':'ivory';
  textAt(c,['UniRef only','Both','Pfam','Neither'][j],center,y1-9,ink,'center',sz);
  textAt(c,''+lists[j].length,center,y1+10,ink,'center',sz+3)
 }
 textAt(c,'Foldseek',a,y1+50,'gray','left',sz);textAt(c,'56 with hits',a+W*.34,y2+23,'ice','center',sz);
 textAt(c,'1 no hit',a+W*.88,y2+23,'ivory','center',sz)
}
function spin6(){
 if(!$('scene6').clientWidth)return;
 let [c,w,h]=prepare('scene6'),atoms=chosen6().calls[site6][3].map(a=>a.slice(2)),d=avg(atoms);
 let points=atoms.map(p=>apply(view6,sub(p,d))),radius=Math.max(...points.map(norm)),scale=Math.min((w-80)*.5,(h-76)*.5)/radius;
 let pp=points.map(([x,y,z],i)=>[w*.5+x*scale,h*.48-y*scale,z,i]);
 for(let p of pp)for(let b of pp)if(b[3]<p[3])seg(c,p,b,'ice',1.25);
 for(let [x,y,z,i] of [...pp].sort((a,b)=>a[2]-b[2])){
 let r=13+z/radius*3,g=c.createRadialGradient(x-r*.38,y-r*.49,r*.08,x,y,r);
 g.addColorStop(0,tint('ivory'));g.addColorStop(.4,tint(i?'ice':'ember'));g.addColorStop(1,tint('dark'));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
 textAt(c,''+(i+1),x,y,'ground','center',12)}
 seg(c,[12,h-18],[12+scale,h-18],'light',2);textAt(c,'1 Å',20+scale,h-18,'ivory','left',12);
 textAt(c,'Drag to rotate',w-8,h-18,'gray','right',11)
}
function detail6(){
 let v=chosen6(),[call,entry,n,atoms,template]=v.calls[site6];
 let pairs=[],xyz=[];
 atoms.forEach(([label,atom,...p],i)=>{
  xyz.push('<tr><th>'+(i+1)+' · '+label+' '+atom+'</th>'+p.map(z=>'<td>'+z.toFixed(5)+'</td>').join('')+'</tr>');
  for(let j=0;j<i;j++)pairs.push('<tr><th>'+(j+1)+' – '+(i+1)+'</th><td>'+Math.hypot(...sub(p,atoms[j].slice(2))).toFixed(4)+' Å</td></tr>')
 });
 $('atoms6').innerHTML='<small>'+atoms.map(([r,a],i)=>(i+1)+' · '+r.replace('_A_',' ')+ ' '+a).join('<br>')+'</small><small>Chain A · M-CSA '+entry+' · '+(n===2?'Two algorithms':'One algorithm')+'</small>';
 $('xyz6').innerHTML='<small>Match '+call+' · Template '+template+'</small><div class="scrolltable" tabindex="0"><table><tr><th>Atom</th><th>X</th><th>Y</th><th>Z</th></tr>'+xyz.join('')+'</table></div><table><tr><th>Atom pair</th><th>Distance</th></tr>'+pairs.join('')+'</table>';
 spin6()
}
function choose6(i,reset=true){
 selected6=(i+229)%229;let v=chosen6();
 $('matchToCase').hidden=v.id!==sample.id;
 for(let k of ['pick6','trace6'])$(k).value=selected6;
 if(reset){site6=0;view6=I}
 $('motif6').innerHTML=v.calls.map(([k,e],j)=>'<option value="'+j+'">Site '+k+' · Entry '+e+'</option>').join('');$('motif6').value=site6;
 $('counts6').innerHTML='Queue '+v.slot+' · mean '+pc6(v.q)+'<br>'+v.calls.length+' '+(v.calls.length===1?'match':'matches')+' · '+v.sets+' residue '+(v.sets===1?'set':'sets');
 $('track6').innerHTML='<strong>'+v.id+' · '+pc6(v.q)+'</strong>　'+(nom6(v)?'Nominated for review':'Set aside by sequence evidence')+'<br>UniRef50 · '+(v.u||'No hit')+'　 /　 Pfam · '+(v.p||'No hit')+'<br>Foldseek · '+(v.g?'Cluster '+v.g+' · E = '+sample.evals[selected6] :'No row')+'　 /　 NR · Skipped';
 for(let k of ['rays6','flow6'])$(k).setAttribute('aria-description',$('track6').innerText);
 field6();flow6();detail6();syncGap6();updateGap();report61();render7()
}
function initSix(){
 for(let a of all('[data-to6]'))a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();let el=$(a.dataset.to6);expose7(el);el.scrollIntoView({block:'center'});el.focus({preventScroll:true})});
 let opts=observed.map((v,i)=>'<option value="'+i+'">'+v.id+'</option>').join('');
 for(let k of ['pick6','trace6']){$(k).innerHTML=opts;$(k).onchange=e=>choose6(+e.target.value)}
 $('motif6').onchange=e=>{site6=+e.target.value;view6=I;detail6();render7()};
 listen('[data-move6]',b=>choose6(selected6+Number(b.dataset.move6)));
 listen('[data-group6]',b=>setGroup6(+b.dataset.group6));
 listen('[data-lens6]',b=>{mode6=+b.dataset.lens6;listenState('[data-lens6]',mode6,'lens6');$('raysKey').textContent=['Each stem carries one dot per template match.','Repeated sets of positions now count once per protein.','159 matches on 31 proteins have a second algorithm’s support.'][mode6];field6()});
 listen('[data-filter6]',b=>{flowMode6=+b.dataset.filter6;listenState('[data-filter6]',flowMode6,'filter6');$('flowKey').textContent=['Threads start in the same order as the landscape. Only the 57 without sequence hits continue to the structural comparison shown below.','Blue traces the 57. Amber keeps your selected record visible even if it was excluded.','Each row uses the same chain-mean pLDDT axis. Counts show the fraction below the control minimum.'][flowMode6];flow6()});
 $('returnGap6').onclick=()=>{setGroup6(2);updateGap(7167);jump('gapLive')};
 for(let k of ['flow6','rays6']){
  $(k).onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();choose6(selected6+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))}};
  $(k).onclick=e=>{let r=$(k).getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;
   if(k==='rays6'){choose6(Math.floor(cap((x-15)/(r.width-30))*228.999));return}
   let best=Infinity,id;for(let [a,b,i] of paths6){let d=Math.hypot(a-x,b-y);if(d<best){best=d;id=i}}if(id!==undefined&&best<24)choose6(id)}
 }
 let g=$('scene6'),drag;
 g.onpointerdown=e=>{drag=[e.clientX,e.clientY,view6];g.setPointerCapture(e.pointerId)};
 g.onpointermove=e=>{if(drag){view6=mat(rot((e.clientX-drag[0])*.015,(e.clientY-drag[1])*.015),drag[2]);spin6()}};
 g.onpointerup=g.onpointercancel=()=>drag=null;
 $('reset6').onclick=()=>{view6=I;spin6()};
 g.onkeydown=e=>{if(e.key==='Home'){$('reset6').click();e.preventDefault()}else if(e.key.startsWith('Arrow')){e.preventDefault();view6=mat(rot(.17*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),.17*((e.key==='ArrowDown')-(e.key==='ArrowUp'))),view6);spin6()}};
 for(let [k,f] of [['rays6',field6],['flow6',flow6],['scene6',spin6]])new ResizeObserver(()=>f()).observe($(k));
 document.querySelector('[data-lens6]').click();document.querySelector('[data-filter6]').click();choose6(selected6);
 let seen=false;new IntersectionObserver(([e])=>{if(!e.isIntersecting){cancelAnimationFrame(anim6);if(seen)field6();return}if(seen)return;seen=true;let t0=performance.now();function step(now){let q=paused?1:cap((now-t0)/850);field6(1-(1-q)**3);if(q<1)anim6=requestAnimationFrame(step)}step(t0)},{threshold:.25}).observe($('rays6'));
}
