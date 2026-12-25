// One observation per nominated protein. The local score belongs to a named atom in one match.
const setKey7 = c => c[3].map(a=>a[0].split('_').slice(1)).sort((a,b)=>a[0].localeCompare(b[0])||(+a[1]-b[1])).map(a=>a.join('.')).join('|');
const landmark7 = gapData.R[0][1],fixedE7=0.001;
const nominees7=nominated61.map((i,j)=>{
 const v=observed[i],a=atomScores7[v.id],e=sample.evals[i],sets=new Map();
 const sites=v.calls.map((c,ix)=>{
  const key=setKey7(c),values=a.scores[c[0]],entry={call:c[0],mcsa:c[1],ix,key,atoms:c[3],values,min:Math.min(...values),second:a.second[c[0]]};
  if(!sets.has(key))sets.set(key,[]);
  sets.get(key).push(entry);
  return entry;
 });
 const hi=Math.max(...sites.map(s=>s.min)),lo=Math.min(...sites.map(s=>s.min));
 const mask=(e!==null&&e<=fixedE7?4:0)|(sites.some(s=>s.second)?2:0)|(v.q>=landmark7?1:0);
 return {i,j,id:v.id,q:v.q,length:a.length,e,hi,lo,mask,sites,sets:[...sets.values()]};
});
const record7=new Map(nominees7.map(v=>[v.i,v]));
const many7=[...nominees7].sort((a,b)=>b.sites.length-a.sites.length||a.id.localeCompare(b.id));
const states7=[7,6,5,3,4,2,1,0],piles7=states7.map(k=>nominees7.filter(r=>r.mask===k));
const frames7={local7:[],collapse7:[],overlap7:[]};
const current7=()=>record7.get(selected6);
const read7=(node,html)=>{if(node.innerHTML!==html)node.innerHTML=html};
const words7=(n,t)=>n+' '+t+(n===1?'':t.endsWith('match')?'es':'s');
const status7={cut:70,each:0,unit:0,flag:7,start:false,pin:false,manual:false,origin:'',shift:0};
let motion7=0;
function focus7(r,s=null){
 if(!r)return;
 if(!s&&r.i===selected6)return;
 if(s&&s.ix!==site6||r.i!==selected6)view6=I;
 site6=s?s.ix:0;
 choose6(r.i,false)
}
function moveNom7(d,list=nominees7){
 const at=list.indexOf(current7());
 focus7(list[at<0?(d>0?0:list.length-1):(at+d+list.length)%list.length])
}
function expose7(node){
 if(route!=='short')return;
 const target=node.closest('#strength,#match-case,#xyz6,#specimen,#annotation')?.id;
 if(!target)return;
 const key=target==='xyz6'?'match-case':target;
 const button=document.querySelector('[data-detail7="'+key+'"]');
 if(button&&button.getAttribute('aria-expanded')==='false')button.click()
}
function foldDetails7(){
 for(const [targetID,label] of [['strength','Inspect structural search strength'],['match-case','Inspect the matched atoms in 3D'],['specimen','Examine the chain and sulfur atoms'],['annotation','Check the two aspartates']]){
  const target=$(targetID),button=document.createElement('button');
  button.className='screen onlyShort details7';
  button.type='button';button.dataset.detail7=targetID;
  button.setAttribute('aria-controls',targetID);
  const show=isOpen=>{
   target.classList.toggle('compact7',!isOpen);
   button.setAttribute('aria-expanded',String(isOpen));
   button.textContent=label+(isOpen?'  −':'  +')
  };
  target.before(button);show(false);button.onclick=()=>show(target.classList.contains('compact7'))
 }
}
function nextPlane7(inside,el){
 const node=$(inside);expose7(node);
 node.scrollIntoView({block:'start'});
 if(el)$(el).focus({preventScroll:true})
}
function siteControl7(){
 const r=current7(),v=chosen6();
 $('saveReport7').disabled=!r;
 all('.pick7').forEach(p=>{
  const a=p.querySelector('[data-pick7]'),b=p.querySelector('[data-site7]'),pos=p.querySelector('.place7');
  if(!r){
   a.options[0].hidden=false;a.options[0].textContent='Outside the 57';a.value='';
   b.replaceChildren();b.disabled=true;pos.textContent='Outside group'
  }else{
   a.options[0].hidden=true;a.value=r.i;pos.textContent=(r.j+1)+' / 57';
   if(b.dataset.active!==r.id||!b.options.length){
    b.dataset.active=r.id;
    b.innerHTML=r.sites.map(z=>'<option value="'+z.ix+'">'+z.call+' · M-CSA '+z.mcsa+'</option>').join('')
   }
   b.value=site6;b.disabled=false
  }
 });
 all('.match7').forEach(x=>x.hidden=!r);
 if(!r){
  const msg='<p>'+v.id+' had a sequence or family hit and is outside the 57 nominations. Choose a nomination to inspect this comparison.</p>';
  for(const id of ['atomRead7','massRead7','evidenceRead7'])read7($(id),msg);
  $('sets7').replaceChildren()
 }
 all('[data-show7]').forEach(b=>b.disabled=!r)
}
function marks7(el,points,describe){
 frames7[el]=points;
 const r=current7();
 $(el).setAttribute('aria-label',describe+' '+(r?'Selected '+r.id+', chain mean '+pc6(r.q)+'.':'Current selection outside the nominations.')+' Use left and right arrows to select, Home or End to reach the extremes.')
}
function local7Plot(){
 const id='local7';if(!$(id).clientWidth)return;
 const [c,w,h]=prepare(id),small=w<515,pad=small?32:40,right=w-(small?10:18),top=50,bottom=h-49,f=small?11:12;
 const x=q=>pad+(right-pad)*(q-3000)/5500,y=a=>bottom-a*(bottom-top)/100;
 const {cut,each}=status7,show=v=>each?v.lo:v.hi;
 textAt(c,'Minimum atom score  /  100',pad,11,'light','left',f);
 for(const q of [3000,4000,5000,6000,7000,8000]){
  seg(c,[x(q),top],[x(q),bottom],'steel',1,[1,5]);textAt(c,(q/10000).toFixed(1),x(q),bottom+15,'gray','center',f)
 }
 for(const a of [0,20,40,60,80,100]){
  seg(c,[pad,y(a)],[right,y(a)],a===0?'gray':'steel',1,a?[2,5]:[]);
  if(a!==cut)textAt(c,String(a),pad-7,y(a),'gray','right',f)
 }
 const at=x(landmark7);
 seg(c,[at,top-6],[at,bottom],'ice',1.2,[4,4]);
 textAt(c,small?'0.7167':'Control minimum · 0.7167',at,31,'ice','center',f);
 seg(c,[pad,y(cut)],[right,y(cut)],'ice',1.3);
 textAt(c,String(cut),pad-7,y(cut),'ice','right',f+1);
 textAt(c,'Chain mean  /  0.30–0.85',.5*(pad+right),h-9,'light','center',f);
 const rad=small?3.35:4.4,pts=[];
 for(const v of nominees7){
  const X=x(v.q),Y=y(show(v)),high=v.q>=landmark7,meets=show(v)>=cut&&!high;
  if(v.lo!==v.hi){
   seg(c,[X,y(v.lo)],[X,y(v.hi)],'gray',1.35);
   for(const a of new Set(v.sites.map(s=>s.min)))dotAt(c,[X,y(a)],1.45,'light')
  }
  if(high){
   c.fillStyle=tint('ground');c.fillRect(X-rad,Y-rad,rad*2,rad*2);
   c.lineWidth=1.35;c.strokeStyle=tint('gray');c.strokeRect(X-rad,Y-rad,rad*2,rad*2)
  }else{
   dotAt(c,[X,Y],rad,meets?'ice':'ground');
   if(!meets)dotAt(c,[X,Y],rad,'light',true)
  }
  pts.push({x:X,y:Y,v})
 }
 const r=current7();
 if(r){
  const X=x(r.q),Y=y(show(r)),Y1=y(r.sites[site6].min);
  seg(c,[X,y(r.lo)],[X,y(r.hi)],'ember',2);
  dotAt(c,[X,Y],rad+4,'ground',true);dotAt(c,[X,Y],rad+3,'ember',true);
  if(Math.abs(Y-Y1)>rad+4){seg(c,[X-5,Y1],[X+5,Y1],'ember',2)}
 }
 marks7(id,pts,'Lowest selected atom score in '+(each?'the weakest':'the strongest')+' match for each of 57 nominations. '+$('localResult7').textContent)
}
function atomRead7(){
 const {cut,each}=status7;
 const g=nominees7.filter(a=>a.q<landmark7),n=g.filter(v=>(each?v.lo:v.hi)>=cut).length;
 $('localResult7').innerHTML='<strong>'+n+' / '+g.length+'</strong> '+(each?'meet it in every match':'meet the atom guide');
 listenState('[data-limit7]',cut,'limit7');listenState('[data-which7]',each,'which7');
 const r=current7();if(!r)return;
 const s=r.sites[site6],best=each?r.lo:r.hi,place=r.q<landmark7;
 const rows=s.atoms.map(([p,a],k)=>{
  const z=s.values[k],low=z===s.min;
  return '<div class="scoreRow7'+(low?' low7':'')+'"><span>'+p.replace('_A_',' ')+ ' '+a+'</span><span class="scoreAxis7"><i style="left:'+cut+'%"></i><b style="left:'+z+'%"></b></span><span>'+z.toFixed(2)+'</span></div>'
 }).join('');
 const track=s.atoms.map(([p])=>'<i style="left:'+((+p.split('_')[2]-1)/(r.length-1)*100)+'%"></i>').join('');
 const nEligible=r.sites.filter(v=>v.min>=cut).length;
 read7($('atomRead7'),'<div class="line7"><b>Chain A · '+r.length+' positions</b><span>'+pc6(r.q)+' / 1</span></div><div class="extent7" aria-hidden="true">'+track+'</div>'+
 '<div class="line7"><span>Selected atoms</span><span>pLDDT / 100</span></div>'+rows+
 '<p>Match '+s.call+' · minimum <b>'+s.min.toFixed(2)+'</b>. '+(r.sites.length===1?(nEligible?'This match meets':'This match falls below'):nEligible+' of '+r.sites.length+' matches'+(nEligible===1?' meets':' meet'))+' the '+cut+' guide.</p><small>'+
 (place?(each?'Lowest':'Highest')+' match minimum '+best.toFixed(2)+(best>=cut?' · counted.':' · outside the count.'):'Chain mean at or above 0.7167. Outside the 48.')+'</small>')
}
// Match order within a protein follows the exact chain-position group. Each record owns one column on the bottom row.
const weave7=(()=>{
 const calls=[],sets=[],proteins=[];
 for(const v of many7){
  const p={v,j:proteins.length};proteins.push(p);
  for(const group of v.sets){
   const b={v,j:sets.length,p,s:group[0],group};sets.push(b);
   for(const s of group)calls.push({v,s,b,j:calls.length})
  }
 }
 return [calls,sets,proteins]
})();
function collapse7Plot(){
 const id='collapse7';if(!$(id).clientWidth)return;
 const [c,w,h]=prepare(id),m=w<540,a=m?7:13,W=w-2*a,f=m?11:12;
 const raw=status7.shift,yy=[50,h*.5,h-38],xx=(j,t)=>a+W*(j+.5)/weave7[t].length;
 const selected=current7(),group=selected?.sites[site6].key;
 const p=(e,t)=>[xx(e.j,t),yy[t]],active=e=>e.v===selected;
 let pts=[];
 for(const [k,list] of weave7.entries()){
  const beyond=list.findIndex(z=>z.v===many7[8]),stop=a+W*beyond/list.length;
  if(k===0){
   seg(c,[a,29],[stop,29],'ice',1.5);seg(c,[stop,24],[stop,35],'ice');
   textAt(c,'162 from eight proteins',a,12,'ice','left',f);
   textAt(c,'75 from 49',a+W,12,'gray','right',f)
  }
  if(k===2){
   seg(c,[a,yy[k]+14],[stop,yy[k]+14],'ice',1.5);
   textAt(c,'8',a,yy[k]+28,'ice','left',f);textAt(c,'49 others',a+W,yy[k]+28,'gray','right',f)
  }
  if(k===2)continue;
  const draw=(e,hot)=>{
   const col=hot?'ember':e.j<beyond?'ice':'light';
   const [x0,y0]=p(e,k),[x1,y1]=p(e[k===0?'b':'p'],k+1),mid=(y0+y1)/2;
   c.beginPath();c.moveTo(x0,y0+6);c.bezierCurveTo(x0,mid,x1,mid,x1,y1-6);
   c.strokeStyle=tint(col);c.lineWidth=hot?(m?1.25:1.8):m?.7:1;
   c.globalAlpha=hot?(e.s.key===group?1:.50):e.j<beyond?(m?.32:.5):.34;c.stroke();c.globalAlpha=1
  };
  for(const e of list)if(!active(e))draw(e,false);
  for(const e of list)if(active(e))draw(e,true)
 }
 for(const [k,list]of weave7.entries()){
  const light=Math.max(0,1-Math.abs(k-raw));
  for(const el of list){
   const [x,y]=p(el,k),sel=active(el),on=sel&&(k===2||el.s.key===group);
   const col=on?'ember':sel?'ivory':light>.45?'ice':'gray';
   const r=Math.min(k===2?4:3.5,W/(list.length*2.55));
   c.globalAlpha=sel?1:.59+.41*light;
   if(!k)seg(c,[x,y-4-light*4],[x,y+4+light*4],col,Math.max(.7,Math.min(2,W/360)));
   else dotAt(c,[x,y],Math.max(.86,r*(.75+.25*light)),col);
   if(on&&(k===2||k===0&&el.s.ix===site6||k===1)){
    if(k===0)seg(c,[x,y-13],[x,y-6],'ember',2.5);
    else dotAt(c,[x,y],r+3,'ember',true)
   }
   c.globalAlpha=1;
   pts.push({x,y,v:el.v,s:el.s,k,el})
  }
 }
 if(raw%1!==0&&!paused){
  const k=Math.floor(raw),t=raw-k,yy0=yy[k]+6,yy1=yy[k+1]-6;
  for(const el of weave7[k]){
   const X=xx(el.j,k),X1=xx(el[k?'p':'b'].j,k+1),u=1-t;
   const Y=yy0*u**3+1.5*(yy0+yy1)*u*t+yy1*t**3;
   dotAt(c,[mix(X,X1,t*t*(3-2*t)),Y],active(el)?2.3:1.25,active(el)?'ember':'ivory')
  }
 }
 marks7(id,pts,'237 template matches collapse to 90 sets of residue positions within 57 proteins. Arrow keys move in order of match count.')
}
function changeUnit7(k){
 cancelAnimationFrame(motion7);
 let from=status7.shift;status7.unit=k;massRead7();
 const t=performance.now();
 function frame(now){
  let u=paused||printing||from===k?1:cap((now-t)/(440*Math.max(Math.abs(k-from),1)));
  status7.shift=u===1?k:mix(from,k,u*u*(3-2*u));
  collapse7Plot();if(u<1)motion7=requestAnimationFrame(frame)
 }
 frame(t)
}
function massRead7(){
 const k=status7.unit,r=current7();listenState('[data-unit7]',k,'unit7');if(!r)return;
 const s=r.sites[site6],group=r.sets.find(t=>t[0].key===s.key);
 const n=[r.sites.length,r.sets.length,1][k],den=weave7[k].length;
 read7($('massRead7'),'<div class="line7"><b>'+n+' of '+den+' '+['matches','position sets','proteins'][k]+'</b><span>'+pc6(r.q)+' / 1</span></div><p>'+
 (r.sites.length===1?'This protein has one match.':r.sites.length+' matches cover '+words7(r.sets.length,'set')+' of positions.')+
 ' Match '+s.call+' '+(group.length===1?'is alone in its set.':'shares its positions with '+(group.length-1)+' other '+(group.length===2?'match.':'matches.'))+'</p><small>Chain A · select a set to inspect a match.</small>');
 const b=$('sets7');
 if(b.dataset.id!==r.id||!b.children.length){
  b.dataset.id=r.id;
  b.innerHTML=r.sets.map((set,j)=>'<button data-set7="'+j+'"><span>'+set[0].key.split('|').map(z=>z.slice(2)).join(' · ')+'</span><b>'+set.length+'×</b></button>').join('');
  for(const el of b.children)el.onclick=()=>{const which=r.sets[+el.dataset.set7];if(!which.includes(r.sites[site6]))focus7(r,which[0])}
 }
 Array.from(b.children).forEach((el,j)=>act(el,r.sets[j]===group))
}
function overlap7Plot(){
 const id='overlap7';if(!$(id).clientWidth)return;
 const [c,w,h]=prepare(id),small=w<510,margin=small?76:102,col=(w-margin-5)/8,dx=Math.min(11,col*.17),dy=Math.min(15,(h-153)/9),f=small?11:13,top=h-134;
 const lit=status7.flag,pts=[];
 for(let i=0;i<3;i++){
  const y=top+42+i*34;
  seg(c,[margin-col*.05,y],[w-2,y],'dark',1);
  textAt(c,['Alignment','Local','Chain'][i],1,y,lit&(4>>i)?'ice':'gray','left',f)
 }
 textAt(c,'Proteins',1,top,'ivory','left',f);
 textAt(c,'Best E ≤ 0.001',1,17,'light','left',f);
 textAt(c,'≥2 positions shared',1,17+f*1.6,'light','left',f);
 textAt(c,'Chain mean ≥ 0.7167',1,17+f*3.2,'light','left',f);
 for(const [j,pile]of piles7.entries()){
  const mask=states7[j],on=(mask&lit)===lit,ink=on?'ice':'gray',x=margin+col*(j+.5);
  const rows=[0,1,2].filter(i=>(4>>i)&mask);
  if(rows.length>1)seg(c,[x,top+42+rows[0]*34],[x,top+42+rows.at(-1)*34],ink,1.5);
  for(let i=0;i<3;i++){
   let y=top+42+i*34;
   if(mask&(4>>i))dotAt(c,[x,y],small?4:5,ink);
   else {dotAt(c,[x,y],4,'ground');seg(c,[x-3,y],[x+3,y],'gray',1)}
  }
  textAt(c,String(pile.length),x,top,on?'ice':'light','center',f+2);
  if(on&&pile.length)seg(c,[x-col*.33,top+15],[x+col*.33,top+15],'ice',1.5);
  for(const [n,v] of pile.entries()){
   const r=Math.floor(n/5),X=x+(n%5-(Math.min(pile.length-r*5,5)-1)*.5)*dx,Y=top-26-r*dy,rad=Math.min(dx*.4,dy*.39);
   c.globalAlpha=on?1:.64;
   dotAt(c,[X,Y],rad,on?'ice':'gray');c.globalAlpha=1;
   pts.push({x:X,y:Y,v})
  }
 }
 const point=pts.find(p=>p.v===current7());
 if(point){dotAt(c,[point.x,point.y],dx*.34,'ember');dotAt(c,[point.x,point.y],dx*.47+2,'ember',true)}
 marks7(id,pts,'Eight combinations of alignment, local overlap and chain mean. '+$('overlapResult7').textContent)
}
function evidenceRead7(){
 const r=current7(),flag=status7.flag;
 const n=nominees7.filter(r=>(r.mask&flag)===flag).length;
 $('overlapResult7').innerHTML='<strong>'+n+' / 57</strong> '+(flag?([4,2,1].includes(flag)?'highlighted':'in common'):'shown');
 all('[data-flag7]').forEach(b=>act(b,!!(+b.dataset.flag7&flag)));
 act($('allThree7'),flag===7);$('clear7').disabled=!flag;
 if(!r)return;
 const s=r.sites[site6],d=r.sites.filter(t=>t.second),other=!!d.length&&!s.second;
 const rows=[['Alignment',r.e===null?'No row':'E = '+String(r.e).replace('e-',' × 10⁻').replace(/⁻(\d+)$/,(_,a)=>'⁻'+[...a].map(q=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+q]).join(''))],
 ['Local overlap',d.length+' / '+words7(r.sites.length,'match')],['Chain mean',pc6(r.q)]];
 let msg=s.second?'EnzyMM entry '+s.mcsa+' and Folddisco entry '+Number(s.second[0].slice(1))+' share '+s.second[1]+' positions in match '+s.call+'. '+(s.mcsa===Number(s.second[0].slice(1))?'They draw on the same entry.':'Their reference entries differ.'):other?'Match '+s.call+' has one detector. A different match on this protein has support from both.':'Match '+s.call+' has support from EnzyMM alone.';
 read7($('evidenceRead7'),rows.map(([label,value],i)=>'<div class="flagLine7"><span>'+label+'</span><b>'+value+'</b><span>'+(i===0&&r.e===null?'N/A':r.mask&(4>>i)?'Yes':'No')+'</span></div>').join('')+'<p>'+msg+'</p><small>'+(!flag?'All combinations shown.':(r.mask&flag)===flag?'Selected protein is highlighted.':'Selected protein lies outside the highlight.')+'</small>')
}

function bridge7(){
 if(!status7.start)return;
 const r=current7(),z=$('gapBridge7'),b=$('modelBridge7');
 const link=from=>'<button type="button" data-revisit7="'+from+'">'+
 (status7.origin?({'local-view':'Return to atom scores','counts-view':'Return to position sets','overlap-view':'Return to evidence overlap'})[status7.origin]:'Compare local confidence')+' ↓</button>';
 z.hidden=!r||!status7.pin;
 if(!z.hidden){
  const here=gapGroups[1].some(d=>d[0]===r.id);
  const s=r.sites[site6];
  read7(z,'<small>'+r.id+' · '+(here?'chain '+pc6(r.q)+' / 1 · match '+s.call+' · atom minimum '+s.min.toFixed(2)+' / 100':'absent at this checkpoint')+'</small>'+link('gap'))
 }
 b.hidden=!r;
 if(r){
  const c=r.sites[site6];
  read7(b,'<small>Match '+c.call+' · pLDDT by atom, out of 100<br>'+c.values.map((val,i)=>(i+1)+' · '+val.toFixed(2)).join('　')+'</small>'+link('model'))
 }
 const back=$('alignBridge7');
 if(back)back.hidden=!r||status7.origin!=='overlap-view';
}
function render7(){
 if(!status7.start)return;
 siteControl7();atomRead7();massRead7();evidenceRead7();bridge7();
 local7Plot();collapse7Plot();overlap7Plot()
}
function openSeven(id){
 const links={'local-view':'local7','counts-view':'collapse7','overlap-view':'overlap7'};
 nextPlane7(id,links[id])
}
function init7(){
 status7.start=true;foldDetails7();
 $('saveExample7').onclick=()=>{const r=many7[0];saveNote7(r,r.sites.find(x=>x.call===211))};
 $('saveReport7').onclick=()=>{const r=current7();if(r)saveNote7(r,r.sites[site6])};
 const choices='<option value="" disabled hidden>Outside the 57</option>'+nominees7.map(v=>'<option value="'+v.i+'">'+v.id+'</option>').join('');
 all('[data-pick7]').forEach(x=>{x.innerHTML=choices;x.onchange=()=>focus7(record7.get(+x.value))});
 listen('[data-step7]',x=>moveNom7(+x.dataset.step7));
 all('[data-site7]').forEach(x=>x.onchange=()=>{const r=current7();if(r)focus7(r,r.sites[+x.value])});
 listen('[data-limit7]',x=>{status7.cut=+x.dataset.limit7;atomRead7();local7Plot()});
 listen('[data-which7]',x=>{status7.each=+x.dataset.which7;atomRead7();local7Plot()});
 listen('[data-unit7]',x=>changeUnit7(+x.dataset.unit7));
 function flags(mask){
  status7.flag=mask;evidenceRead7();overlap7Plot()
 }
 listen('[data-flag7]',x=>flags(status7.flag^(+x.dataset.flag7)));
 $('allThree7').onclick=()=>flags(7);
 $('clear7').onclick=()=>flags(0);
 listen('[data-example7]',el=>{
  const k=el.dataset.example7;
  if(k==='many'){
   const r=many7[0],set=[...r.sets].sort((a,b)=>b.length-a.length)[0];focus7(r,set[0]);
   const mass=el.closest('section').id==='abundance';
   if(mass)changeUnit7(1);
   openSeven(mass?'counts-view':'local-view')
  }else if(k==='sulfur'){
   focus7(record7.get(noRowIndex));openSeven('local-view')
  }else if(k==='split'){
   const v=nominees7.find(x=>x.sites.some(s=>s.second&&Number(s.second[0].slice(1))!==s.mcsa));
   focus7(v,v.sites.find(s=>s.second&&Number(s.second[0].slice(1))!==s.mcsa));flags(2);openSeven('overlap-view')
  }else if(k==='both'){
   const two=piles7[0],r=two[0]===current7()?two[1]:two[0];
   focus7(r,r.sites.find(s=>s.second));flags(7);openSeven('overlap-view')
  }
 });
 listen('[data-show7]',el=>{
  const r=current7();if(!r)return;
  status7.origin=el.dataset.back7;
  if(el.dataset.show7==='gap'){
   status7.pin=true;setGroup6(0);if(epochV!==4)changeEpoch(4);updateGap(r.q);
   nextPlane7('gapUnit','gLine')
  }else if(el.dataset.show7==='model'){
   nextPlane7('match-case','pick6')
  }else{
   rule61=2;report61();nextPlane7('strength','sieve')
  }
  bridge7()
 });
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-revisit7]');
  if(btn)openSeven(status7.origin||'local-view')
 });
 for(const [id,draw] of [['local7',local7Plot],['collapse7',collapse7Plot],['overlap7',overlap7Plot]]){
  const el=$(id);
  const list=id==='collapse7'?many7:nominees7;
  el.onclick=e=>{
   const b=el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
   const points=frames7[id];
   let chosen=null,d=Infinity;
   for(const p of points){
    let dist=Math.hypot(x-p.x,y-p.y);
    if(dist<d){d=dist;chosen=p}
   }
   if(!chosen||d>22)return;
   let s=chosen.s;
   if(id==='collapse7'&&chosen.k===1&&chosen.v===current7()&&chosen.el.group.includes(chosen.v.sites[site6]))s=null;
   if(id==='collapse7')changeUnit7(chosen.k);
   focus7(chosen.v,s)
  };
  el.onkeydown=e=>{
   if(!['Home','End','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();
   if(e.key==='Home'||e.key==='End')focus7(list.at(e.key==='Home'?0:-1));
   else if(id==='collapse7'&&['ArrowUp','ArrowDown'].includes(e.key))changeUnit7(Math.min(2,Math.max(0,status7.unit+(e.key==='ArrowUp'?-1:1))));
   else moveNom7(['ArrowRight','ArrowDown'].includes(e.key)?1:-1,list)
  };
  new ResizeObserver(()=>draw()).observe(el)
 }
 render7()
}

// A portable summary of the selected public record. The evidence is fixed to the completed pilot.
function note7(r,s){
 const a=r.sets.find(u=>u.includes(s)),same=new Set(a.map(e=>e.mcsa));
 const prefix='Umbra · Dark Geometry VII\nReview note for '+r.id+'\nEnvironmental pilot read 24 December 2026, 08:12:20 UTC−5\n';
 const overlaps=r.sites.filter(z=>z.second),low=r.q<landmark7,cut=70;
 const hits=r.sites.filter(m=>m.min>=cut).length,n=r.sites.length,one=n===1;
 const howMany=one?'This protein has one template match.':n+' matches cover '+words7(r.sets.length,'set')+' of positions. We group matches only when the complete set of chain identifiers and residue numbers agrees. Different sets can overlap.';
 const atomRange=one?'The lowest selected atom score was '+r.lo.toFixed(2)+'. '+(hits?'All selected atoms scored at least 70.':'At least one score fell below the illustrative guide of 70.'):
 (r.lo===r.hi?'The lowest atom score was '+r.lo.toFixed(2)+' in every match.':'The minimum atom scores across matches ranged from '+r.lo.toFixed(2)+' to '+r.hi.toFixed(2)+'.')+' In '+hits+' of '+n+' matches, every selected atom scored at least 70.';
 const out=[prefix,
 'Observed record',
 'The predicted chain has '+r.length+' positions. Its mean residue pLDDT was '+pc6(r.q)+' on the stored 0–1 scale, '+(low?'below':'at or above')+' the lowest mean among 49 modeled controls (0.7167).',
 'UniRef50 and Pfam-A returned no hit. NR was skipped. The screen nominated this protein.',
 r.e===null?'Foldseek returned no alignment row. There is no E-value to interpret.':'Foldseek returned a cluster representative with a best reported E-value of '+String(r.e)+'. Whether the alignment covers the selected atoms is unresolved.',
 '',
 'Counting the evidence',
 howMany,
 'Match '+s.call+' uses M-CSA entry '+s.mcsa+'.'+(one?'':a.length===1?' No other match on this protein uses the same set of positions.':' '+words7(a.length,'match')+' from '+same.size+(same.size===1?' entry':' entries')+' use these same positions.'),
 ...(a.length>1?['Matches with these positions    '+a.map(z=>z.call).join(', ')]:[]),
 'Matches with local overlap between EnzyMM and Folddisco    '+overlaps.length+' of '+n+'. Both methods use M-CSA information.',
 s.second?'In match '+s.call+' the methods share '+s.second[1]+' positions. Folddisco reports entry '+Number(s.second[0].slice(1))+'.':'Only EnzyMM supported match '+s.call+'.',
 '',
 'Selected atoms in match '+s.call+'    /    pLDDT out of 100',
 ...s.atoms.map(([label,atom],k)=>label.replaceAll('_',' ')+' '+atom+'    '+s.values[k].toFixed(2)),
 '',
 'Exploratory interpretation',
 atomRange,
 'The scores come from the same prediction. '+(one?'':'Repeated matches can reuse atoms. ')+'Neither the guide nor the control minimum is a validated decision threshold.',
 ...(r.e===null?['The partial resemblance involves three cysteines. Other residues in the reference site lie outside the match. A missing alignment does not distinguish a novel fold from a model or search limitation.']:[]),
 'This record cannot establish distance accuracy, binding, catalysis or novelty. The pilot provides no measured rate, selectivity or comparative outcome for an industrial reaction.',
 '',
 'Source and scope',
 'Umbra 7.0.0 · The Hidden Confidence Gap, The Illusion of Abundance and The Convergence of Evidence. Chain positions use the model numbering. This note summarizes existing evidence and does not recommend a rank.',
 'Adapted from the MGnify Protein Database (EMBL-EBI) and M-CSA annotations (EMBL-EBI, CC BY 4.0). For attribution see Sources & permissions [MG] [MC] [BY] in the accompanying reader. The MIT grant covers viewer and verification software only.'
 ];
 return out.join('\n')+'\n'
}
function saveNote7(r,s){
 if(!r||!s)return;
 const a=document.createElement('a');
 a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(note7(r,s));a.download='Umbra-review-'+r.id+'-'+s.call+'.txt';a.click()
}
