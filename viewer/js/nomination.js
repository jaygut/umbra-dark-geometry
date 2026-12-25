// The exception is a recorded observation. Its catalog index is computed by identifier.
const noRowIndex=observed.findIndex(d=>d.id===sample.id);
const nominated61=observed.map((d,i)=>nom6(d)?i:-1).filter(i=>i>=0);
const ascending61=nominated61.filter(i=>sample.evals[i]!==null).sort((i,j)=>sample.evals[i]-sample.evals[j]);
let rule61=2,mode61=0,focus61=0,spin61=I,anim61=0,rotating61=false;
function scoreRail61(){
 if(!$('rankCase').clientWidth)return;
 const [c,w,h]=prepare('rankCase'),small=w<490,lo=13,hi=w-13,fs=small?10:12,x=q=>lo+(hi-lo)*q/10000;
 let y1=h*.34,y2=h*.68;
 for(let q of [0,2500,5000,7500,10000]){
  seg(c,[x(q),24],[x(q),h-29],'steel',1,[2,4]);
  textAt(c,String(q/10000),x(q),h-13,'gray','center',fs)
 }
 for(let [d,y,t,color] of [[gapData.R,y1,'Controls · 49','ice'],[nominated61.map(i=>[observed[i].id,observed[i].q]),y2,small?'Nominees · 57':'Nominations · 57','light']]){
  seg(c,[lo,y],[hi,y],'dark');textAt(c,t,lo,y-12,color,'left',fs);
  for(let a of packGap(d,x,Math.min(10,w/68),h*.28,y)){
   let s=a.key===sample.id;dotAt(c,[a.x,a.y],s?4:a.r,s?'ember':color,false);
   if(s)dotAt(c,[a.x,a.y],8,'ember',true)
  }
 }
 for(let [q,txt,color] of [[4495,'0.4495','ember'],[7167,'0.7167','ice']]){
  seg(c,[x(q),23],[x(q),h-28],color,1,[3,3]);
  textAt(c,txt,x(q),11,color,'center',fs+1)
 }
}
let lanes61=[];
function report61(){
 if(!$('sieve').clientWidth)return;
 const [c,w,h]=prepare('sieve'),limit=[Infinity,.01,.001,.00001][rule61];
 const yes=i=>sample.evals[i]!==null&&sample.evals[i]<=limit;
 const n=ascending61.filter(yes).length,lower=nominated61.filter(i=>observed[i].q<4495);
 const small=w<520,sz=small?10:12,pad=small?14:24,x=q=>pad+(w-2*pad)*q/10000;
 const minRef=gapData.R[0][1],rowY=[h*.255,h*.54,h*.81],rowNames=[rule61?'Within limit':'Returned','Above limit','No hit'];
 const strata=[nominated61.filter(yes),nominated61.filter(i=>sample.evals[i]!==null&&!yes(i)),[noRowIndex]];
 const key=(xVal,t,color)=>{seg(c,[x(xVal),24],[x(xVal),h-27],color,1,[2,4]);textAt(c,t,x(xVal),11,color,'center',sz+1)};
 for(let q of [0,2500,5000,7500,10000]){
  seg(c,[x(q),26],[x(q),h-27],'steel',1,[1,5]);textAt(c,''+q/10000,x(q),h-11,'gray','center',sz)
 }
 key(4495,'0.4495','ember');key(minRef,'0.7167','ice');
 lanes61=[];
 let selected;
 for(let [j,lane] of strata.entries()){
  const y=rowY[j],ink=['ice','gray','ember'][j];
  const slots=packGap(lane.map(i=>[i,observed[i].q]),x,small?10:14,h*.23,y);
  seg(c,[x(3000),y],[x(10000),y],'dark');
  textAt(c,rowNames[j],pad,y-7,ink,'left',sz+1);
  textAt(c,lane.length+'',pad,y+8,ink,'left',sz+1);
  for(let pt of slots){
   lanes61.push(pt);
   dotAt(c,[pt.x,pt.y],j===2?5:pt.r,ink,j===1);
   if(pt.key===selected6)selected=pt
  }
 }
 if(selected)dotAt(c,[selected.x,selected.y],selected.r+4,'ivory',true);
 $('retainCount').textContent=n+' / 57';
 $('retainText').textContent=rule61?(56-n)+' above the limit. One without a result.':'One without a result.';
 const below=lower.filter(yes).length;
 $('belowCase').textContent=rule61?(below===1?'One of the nine models below it meets this limit.':(below||'None')+' of the nine models below it meet this limit.'):'All nine models below it returned an alignment.';
 all('[data-elimit]').forEach(b=>act(b,+b.dataset.elimit===rule61));
 let v=chosen6(),e=sample.evals[selected6];
 $('sievePick').textContent=selected?v.id+' · '+pc6(v.q)+' · '+(e===null?'No alignment':'E = '+e):v.id+' is outside the 57 nominations.';
 $('inspectNominee').hidden=!selected;
 $('sieve').setAttribute('aria-label',n+' of 57 meet the displayed condition. '+$('retainText').textContent+' '+$('belowCase').textContent+' Left and right arrows move in order of chain confidence. Home returns to the unmatched prediction.')
}
function traverse61(d){
 let j=nominated61.indexOf(selected6);
 choose6(j<0?noRowIndex:nominated61[(j+d+57)%57])
}
function wire61(){
 const el=$('sieve');
 el.onclick=e=>{
  let r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,d=Infinity,best;
  for(let p of lanes61){let s=Math.hypot(p.x-x,p.y-y);if(s<d){d=s;best=p.key}}
  if(d<22)choose6(best)
 };
 el.onkeydown=e=>{
  if(['Home','ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();
   if(e.key==='Home')choose6(noRowIndex);else traverse61(e.key==='ArrowRight'?1:-1)
  }
 };
 listen('[data-traverse]',b=>traverse61(+b.dataset.traverse));
 $('inspectNominee').onclick=()=>{$('match-case').scrollIntoView({block:'start'});$('pick6').focus({preventScroll:true})}
}
function caseBasis(q){return face([q[1],q[0],q[2]])}
const three61=sample.tri[0].xyz,siteCenter61=avg(three61),center61=avg(sample.ca);
const unitView61=caseBasis(three61);
const chain61=(()=>{
 let L=[],v=sample.ca,pt=i=>v[Math.min(v.length-1,Math.max(i,0))];
 // The spline interpolates each C-alpha point for display. Rulers below use the recorded atoms.
 for(let i=0;i<v.length-1;i++)for(let j=0;j<6;j++){
  let a=pt(i-1),b=pt(i),d=pt(i+1),e=pt(i+2),t=j/6;
  L.push(b.map((v,k)=>v+.5*t*(d[k]-a[k]+t*(2*a[k]-5*v+4*d[k]-e[k]+t*(3*v-3*d[k]+e[k]-a[k])))))
 }
 L.push(pt(v.length-1));return L
})();
function sulfur61(c,p,r,metal=true){
 const [x,y]=p,grad=c.createRadialGradient(x-r*.38,y-r*.45,r*.04,x,y,r);
 grad.addColorStop(0,tint('ivory'));grad.addColorStop(.31,tint(metal?'ember':'ice'));grad.addColorStop(.86,tint(metal?'signalTone':'dark'));grad.addColorStop(1,tint('ground'));
 c.fillStyle=grad;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function unitBar61(c,h,u,d=1){
 seg(c,[15,h-17],[15+u*d,h-17],'light',2);
 textAt(c,d+' Å',23+u*d,h-17,'ivory','left',11)
}
function sweep61(c,a,b,r,k,col){
 let x=b[1]-a[1],y=a[0]-b[0],n=Math.hypot(x,y)||1;x=x*r/n;y=y*r/n;
 if(y<0){x=-x;y=-y}
 let g=c.createLinearGradient(a[0]-x,a[1]-y,a[0]+x,a[1]+y);
 c.save();c.globalAlpha*=cap(k);
 g.addColorStop(0,tint('dark'));g.addColorStop(.23,tint(col));
 g.addColorStop(.45,tint(col==='ice'?'gray':'ember'));g.addColorStop(.85,tint('ground'));g.addColorStop(1,tint(col==='ice'?'steel':'signalTone'));
 c.strokeStyle=g;c.lineWidth=2*r;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.restore()
}
function model61(){
 if(!$('foldOne').clientWidth)return;
 const [c,w,h]=prepare('foldOne'),f=focus61;
 if(mode61===2){peers61(c,w,h);return}
 let R=mat(spin61,mat(rot((1-f)*1.04,(1-f)*.48,(1-f)*-.65),unitView61));
 const mid=lerp(center61,siteCenter61,1-(1-f)**2),whole=Math.min((w-48)/69,(h-61)/67),zoom=Math.min((w-70)/6.3,(h-62)/5.9);
 const scale=whole*(zoom/whole)**f, point=v=>{let [x,y,z]=apply(R,sub(v,mid));return [w/2+x*scale,h*.49-y*scale,z]};
 const s=three61.map(point), P=chain61.map(point);
 let segs=[];
 for(let i=1;i<P.length;i++){
  const p=P[i],b=P[i-1];
  if((p[0]<-60&&b[0]<-60)||(p[0]>w+60&&b[0]>w+60)||(p[1]<-60&&b[1]<-60)||(p[1]>h+60&&b[1]>h+60))continue;
  segs.push([(p[2]+b[2])/2,b,p,i])
 }
 segs.sort((a,b)=>a[0]-b[0]);
 for(let [z,a,b,i] of segs){
  const head=i<56,dir=unit(sub(b,a));
  const fog=.25+.78*cap(.48+z/43),brightness=(head?1.16:fog)*(.73+.34*Math.abs(dir[0]*.61-dir[1]*.84));
  const thick=Math.min(11,scale*(head?.87:.73));
  sweep61(c,a,b,thick,brightness,head?'ember':'ice')
 }
 if(f>.18){
  c.fillStyle=tint('ground');c.globalAlpha=cap((f-.18)*1.15)*.93;c.fillRect(0,0,w,h);c.globalAlpha=cap((f-.18)*2.75);
  for(let t of sample.side){
   let [d,e,p]=t.map(point),sz=Math.max(1.5,scale*.095);
   sweep61(c,d,e,sz,.6,'ice');sweep61(c,e,p,sz,.62,'ice');
   sulfur61(c,e,sz*1.65,false);sulfur61(c,d,sz*1.6,false)
  }
  c.globalAlpha=1
 }
 if(f>.12){
  for(let [a,b] of pairs)seg(c,s[a],s[b],'ivory',1.15,[4,4])
 }
 for(let p of s.slice().sort((a,b)=>a[2]-b[2]))sulfur61(c,p,Math.max(3,scale*.245));
 if(f>.94&&!rotating61){
  for(let [i,[x,y]] of s.entries()){
   let above=y<h*.49;
   let tag='Cys '+[5,7,10][i];
   let ytxt=y+(above?-1:1)*(scale*.245+16);
   c.font='500 13px "IBM Plex Mono",monospace';c.lineWidth=4;c.textAlign='center';c.textBaseline='middle';c.strokeStyle=tint('ground');c.strokeText(tag,x,ytxt);
   textAt(c,tag,x,ytxt,'ivory','center',13)
  }
 }else if(f<.06){
  let [x,y]=avg(s),nearLeft=x<w/2,dx=nearLeft?1:-1,dy=y<h*.48?1:-1;
  let r=Math.max(15,scale*3.5),edge=nearLeft?w-17:17,edgeY=dy===1?h-56:45;
  dotAt(c,[x,y],r,'ember',true);
  let dir=unit([edge-x,edgeY-y]);
  seg(c,[x+dir[0]*r,y+dir[1]*r],[edge,edgeY],'ember',1,[2,3]);
  textAt(c,'5 · 7 · 10',edge,edgeY+dy*11,'ember',nearLeft?'right':'left',13)
 }
 unitBar61(c,h,scale,f<.4?10:1);
 textAt(c,rotating61?'3D projection':f>.99?'Sulfur plane':'Predicted backbone',w-13,h-16,'gray','right',11)
}
function peers61(c,w,h){
 const small=w<535;
 let u=Math.min(w/(small?10.8:16.6),h/(small?13:7.1)),rows=sample.tri;
 for(let [k,v] of rows.entries()){
  let R=caseBasis(v.xyz),O=avg(v.xyz),x=small?w*.24:w*(k+.5)/3,y=small?(h-26)*(k+.5)/3:h*.43;
  let marks=v.xyz.map(p=>{let [a,b]=apply(R,sub(p,O));return [x+a*u,y-b*u]});
  for(let [i,j] of pairs)seg(c,marks[i],marks[j],k?'ice':'ember',1.55);
  for(let p of marks)sulfur61(c,p,Math.min(u*.23,11),k===0);
  let tx=small?w*.5:x,ty=small?y-20:y+u*1.45+16,align=small?'left':'center';
  textAt(c,v.id,tx,ty,k?'ice':'ember',align,small?11:12);
  textAt(c,'Mean '+pc6(v.score),tx,ty+19,'light',align,12);
  textAt(c,k?'UniRef50 + Foldseek':'No hit in either',tx,ty+38,k?'gray':'ember',align,11)
 }
 unitBar61(c,h,u,1);textAt(c,'Same scale',w-16,h-17,'gray','right',11)
}
function set61(next,animate=true){
 let prev=mode61;mode61=next;spin61=I;rotating61=false;
 cancelAnimationFrame(anim61);
 let end=+(next!==0),u=focus61;
 $('foldOne').setAttribute('aria-label',['Predicted chain with three sulfur atoms highlighted near its beginning. Drag or use arrows to rotate. Home restores the view.','Three Cys sulfur positions in the plane of the triangle. Drag or use arrows for other projections. Home restores this plane.','Three triangles from the same template. The two other matches had UniRef50 and Foldseek results.'][next]);
 $('foldOne').tabIndex=next===2?-1:0;$('foldOne').classList.toggle('still',next===2);
 $('oneScale').textContent=['01   /   Predicted chain','02   /   Site 928','03   /   Same template'][next];
 $('oneTitle').textContent=['The match lies near one end','A close fit to part of a site','The same pattern appeared twice more'][next];
 $('oneCopy').textContent=['A search for local shapes picked out three cysteines in the first ten positions of a 270-residue chain. All three contribute a sulfur atom.','The detector aligned three sulfur atoms to a template with a root mean square deviation of 0.2568 Å. The model gives each atom a confidence score below 47 out of 100.','Two other proteins matched the same three-position template. Both returned a sequence hit in UniRef50 and an alignment in Foldseek. The same local pattern occurs with very different search results.'][next];
 $('oneData').innerHTML=next===0?'<div class="span61" aria-hidden="true">'+sample.ca.map((v,i)=>[4,6,9].includes(i)?'<i data-hit></i>':'<i></i>').join('')+'</div><div class="spanCap"><span>1</span><span>270 positions</span></div>':next===1?'<table><tr><th>Sulfur pair</th><th>Distance</th></tr>'+pairs.map(([a,b],i)=>'<tr><td>'+[5,7,10][a]+' to '+[5,7,10][b]+'</td><td>'+fmt(sample.tri[0].lengths[i])+' Å</td></tr>').join('')+'</table>':'';
 $('oneNote').textContent=['This line follows the predicted backbone. The three highlighted atoms remain visible as you turn it. Drag or use the arrow keys.','The dashed lines measure separation. They do not imply bonds. The table retains all three dimensions as you turn the view.','Each triangle lies in its own plane, with the first and last sulfur atoms along the base. A returned alignment can be weak.'][next];
 $('next61').textContent=['Move to the sulfur atoms →','Compare the other matches →','Return to the chain ↺'][next];$('home61').hidden=next===2;
 all('[data-view61]').forEach(b=>act(b,+b.dataset.view61===next));
 if(animate&&!paused&&prev!==2&&next!==2&&u!==end){
  let t0=performance.now();
  function go(t){let r=paused?1:cap((t-t0)/960);focus61=mix(u,end,r*r*(3-2*r));model61();if(r<1)anim61=requestAnimationFrame(go)}
  anim61=requestAnimationFrame(go)
 }else{focus61=end;model61()}
}
function init61(){
 wire61();
 let c=$('foldOne'),drag=null;
 listen('[data-purpose]',b=>{
  const process=b.dataset.purpose==='1';
  $('purpose').classList.toggle('industrial',process);
  all('[data-purpose]').forEach(a=>act(a,a===b));
  $('aim61').textContent=process?'Proposed review · What do we know about performance on the intended reaction?':'Recorded screen · Which proteins with a match had no UniRef50 or Pfam-A hit?'
 });
 function resetCam(){set61(mode61,false)}
 c.onpointerdown=e=>{if(mode61===2)return;cancelAnimationFrame(anim61);focus61=mode61;drag=[e.clientX,e.clientY,spin61];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(drag){rotating61=true;spin61=mat(rot((e.clientX-drag[0])*.01,(e.clientY-drag[1])*.01),drag[2]);model61()}};
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>{drag=null;model61()};
 c.onkeydown=e=>{if(mode61===2)return;if(e.key==='Home'){resetCam();e.preventDefault()}else if(e.key.startsWith('Arrow')){e.preventDefault();rotating61=true;spin61=mat(rot(.16*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),.16*((e.key==='ArrowDown')-(e.key==='ArrowUp'))),spin61);model61()}};
 $('home61').onclick=resetCam;
 function showModel(next){
  set61(next);
  const top=document.querySelector('header').getBoundingClientRect().bottom;
  if(c.getBoundingClientRect().top<top||c.getBoundingClientRect().bottom>innerHeight)c.scrollIntoView({block:'start'})
 }
 listen('[data-view61]',b=>showModel(+b.dataset.view61));
 $('next61').onclick=()=>showModel((mode61+1)%3);
 listen('[data-elimit]',b=>{rule61=+b.dataset.elimit;report61()});
 $('atGap').onclick=()=>{status7.sourceMode=route;status7.origin='';status7.pin=false;if(selected6!==noRowIndex)choose6(noRowIndex);setGroup6(2);updateGap(4495);nextPlane7('gapUnit','gLine')};
 $('atMatch').onclick=()=>{status7.sourceMode=route;status7.origin='';if(selected6!==noRowIndex)choose6(noRowIndex);bridge7();nextPlane7('match-case','pick6')};
 $('pinCase').onclick=()=>{if(selected6!==noRowIndex)choose6(noRowIndex);setGroup6(2);updateGap(4495)};
 $('followOne').onclick=()=>{if(selected6!==noRowIndex)choose6(noRowIndex);jump('exception')};
 for(let [el,fn] of [['sieve',report61],['rankCase',scoreRail61],['foldOne',model61]])new ResizeObserver(fn).observe($(el));
 set61(0,false);scoreRail61();report61()
}
