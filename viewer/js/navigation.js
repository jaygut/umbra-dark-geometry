let route='full',saved=null,current='opening',pending=false,stageIndex=0,manualTurn=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,printing=false;
const sections=all('#story>section'),steps=paths.map((_,i)=>$('s'+String(i).padStart(2,'0'))),queue=data.queue,groups=Array.from({length:4096},()=>[]);
queue.forEach((r,i)=>groups[r[3]].push(i));
const en=k=>k.startsWith('MGYP'), tag=i=>'s'+String(i).padStart(2,'0'), closeDialogs=()=>all('dialog[open]').forEach(e=>e.close());
function shortList(){return sections.filter(s=>s.offsetWidth)}
function updateMode(){
 $('story').hidden=route==='paper';$('paper').hidden=route!=='paper';
 document.body.classList.toggle('summary',route==='short');
 $('rail').hidden=route==='paper';
 for(let [id,k] of [['journey','full'],['brief','short'],['paperBtn','paper']])$(id).setAttribute('aria-pressed',route===k);
 $('paperBtn').textContent=route==='paper'?'← Scene':'Methods';
 $('footAction').textContent=route==='paper'?'Return to scene':'Read the manuscript';
}
function switchMode(mode,id=null){
 closeDialogs();
 if(mode==='paper'&&route!=='paper')saved={route,y:scrollY,anchor:location.hash};
 let back=mode==='back'&&saved;
 route=back?saved.route:mode==='back'?'full':mode;
 updateMode();
 if(id==='map'){jump('atlas');return}
 if(id&&$(id)&&!$(id).offsetWidth&&route==='short'){route='full';updateMode()}
 if(back){manualTurn=true;scrollTo(0,saved.y)}else if(id&&$(id))$(id).scrollIntoView();else scrollTo(0,0);
 if(route!=='paper'){redraw();if(guide===0)scaleSlide(timesV[introV])}track()
}
function jump(id){return follow8(id,()=>jumpRaw8(id))}
function jumpRaw8(id){
 const earlier={'hidden-confidence-gap':'hidden-confidence','illusion-of-abundance':'abundance','convergence-of-evidence':'convergence'};if(Object.hasOwn(earlier,id))id=earlier[id];
 if(id==='decision'){document.body.classList.remove('visitAtlas');switchMode('short','opening');return}
 if($(id)){expose7($(id));let branch=$(id).parentElement?.closest('details');while(branch){branch.open=true;branch=branch.parentElement?.closest('details')}}
 if(id==='confidence-case'){if(route!=='full')switchMode('full');closeDialogs();$('atGap').click();return}
 if(['map','mapbody','atlas'].includes(id)){atlasJump();if(!seenAtlas){seenAtlas=true;guided(0)}else if(guide===0)scaleSlide(timesV[introV]);return}
 if(id==='credits'){closeDialogs();$('credits').scrollIntoView();return}
 
 if(!$(id))return;
 if($(id).closest('#archive'))$('archive').open=true;
 if(id==='selection'||id==='shifts'){if(guide>=0)guided(-1);syncMeasures()}
 let paper=$('paper').contains($(id));
 if(paper||route==='paper')switchMode(paper?'paper':'full',id);
 else{closeDialogs();if(!$(id).offsetWidth){route='full';updateMode();redraw()}$(id).scrollIntoView();track()}
}
function evidence(index){
 closeDialogs();let k=typeof index==='number'?index:stageIndex;
 $('tracker').innerHTML='<div class="micro">'+tag(k)+' · '+paths[k][0]+'</div><p><b>P00776</b> · control<br>'+paths[k][1]+'</p><p><b>'+E+'</b> · pilot<br>'+paths[k][2]+'</p>';
 all('details',$('ledger')).forEach(d=>d.open=d.id==='ev'+index);$('ledger').showModal();$('ledger').scrollTop=0;
 let d=$('ev'+index);if(d&&d.offsetTop>$('ledger').clientHeight*.67)$('ledger').scrollTop=d.offsetTop-60
}
function updateMotion(){document.body.classList.toggle('paused',paused);$('motion').textContent=paused?'Enable motion':'Pause motion'}
function position(i){
 selection=i-1;let idx=S[H].pos.indexOf(i),m=MM[H+focusRun];
 all('[data-pos]').forEach(b=>{let a=+b.dataset.pos;b.classList.toggle('site',S[H].pos.includes(a));b.setAttribute('aria-pressed',a===i);if(b.classList.contains('res')){b.tabIndex=a===i?0:-1;b.setAttribute('aria-label',runs[focusRun]+' chain A '+m.seq[a-1]+' '+a+', C alpha confidence '+m.conf[a-1].toFixed(2))}});
 $('position').innerHTML='<b>'+m.seq[i-1]+' · A'+i+'</b> &nbsp; Cα '+m.conf[i-1].toFixed(2)+(idx<0?' · outside site 24':' &nbsp; '+atomNames[idx]+' '+S[H].xyz[focusRun][idx][3].toFixed(2))+' / 100';
 invalidate()
}
function model(){
 let m=MM[H+focusRun];
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===focusMode));
 $('modelCap').textContent=runs[focusRun]+' · chain A · '+(m.chain!==null?'chain mean '+m.chain.toFixed(4):'chain mean unavailable')+' · Cα mean '+m.mean.toFixed(2)+'/100. '+(focusRun?'297 Cα fit residual '+m.fit.toFixed(4)+' Å. ':'')+'Warm markers project selected atoms through the model. The confidence strip shows the reference run.';
 $('modelCol').textContent=runs[focusRun]+' · Å';
 let v=vec(H,focusRun),r=S[H].ref;all('[data-side]').forEach((b,i)=>{b.children[1].textContent=fmt(v[i])+' Å';b.children[3].textContent=diff(v[i]-r[i]);b.setAttribute('aria-pressed',i===side)});
 let msg=side===-1?'All three projected rulers':labels[side]+' · '+fmt(v[side])+' Å · template '+fmt(r[side])+' · Δ '+diff(v[side]-r[side])+' Å';
 $('rulerDetail').textContent=side<0?'Choose a side to compare.':msg;
 if(side>=0)$('modelCap').textContent=msg+' · '+$('modelCap').textContent;
 position(selection+1||149);invalidate()
}
function showQueue(){
 let i=+$('slotIdx').value-1;let [id,n,d,g,p,joined]=queue[i];
 $('record').innerHTML='<b>Slot '+(i+1)+' · '+id+'</b> · '+(en(id)?'environmental':'reused control')+'<br>Cell '+g+' · disorder '+d.toFixed(4)+' · '+(i<46?'reserved':'ordinary')+'<br>'+'Chain mean '+p.toFixed(4)+' / 1 · ID matched to coordinate filename. '+(en(id)?(lookup6.has(id)?'Geometric match recorded.':'No accepted site.'):'Reused control.');
 $('showFold').textContent=id===E?'Open this model ↓':id===H?'Compare P00776 ↓':p!==null&&en(id)?'Locate prediction ↓':'View coverage ↓';
 pilot();
 let start=Math.min(queue.length-5,Math.max(0,i-2));
 $('qrows').innerHTML='<tr><th>Slot</th><th>Identifier</th><th>Cell</th><th>aa</th></tr>'+queue.slice(start,start+5).map(([k,n,d,g],j)=>'<tr class="'+(j+start===i?'strong':'')+'"><td>'+(j+start+1)+'</td><td>'+k+(en(k)?'':' · control')+'</td><td>'+g+'</td><td>'+n+'</td></tr>').join('')
}
function cells(){
 let [c,w,h]=prepare('cells');if(!w)return;
 let u=w/64,v=h/64,sel=+$('cell').value;
 if(!Number.isInteger(sel)||!groups[sel])return;
 groups.forEach((g,i)=>{let a=i%64*u,b=Math.floor(i/64)*v;
 let o=g.filter(n=>n>=46);
 o.forEach((n,j)=>{c.fillStyle=tint(i===sel?'ember':j===0?'steel':'ice');c.fillRect(a+j*u*.31,b,u*.23,v*.65)});
 if(o.length!==g.length){c.fillStyle=tint('ember');c.fillRect(a+.63*u,b,u*.21,v*.65)}
 if(i===sel){c.strokeStyle=tint('ember');c.lineWidth=2;c.strokeRect(a-2,b-2,u+4,v+4)}
 });
 $('members').innerHTML='<small>Cell '+sel+' · '+groups[sel].length+' queued · '+groups[sel].filter(n=>n<46).length+' reserved</small>'+groups[sel].map(n=>'<button data-q="'+(n+1)+'">Slot '+(n+1)+' · '+queue[n][0]+' →</button>').join('')
}
let plotRows=[];
function pilot(){
 let [c,w,h]=prepare('pilot');if(!w)return;
 let x=v=>45+(v-150)/394*(w-65),y=t=>h-36-t*(h-65);
 for(let t of [0,.25,.5,.7,1]){seg(c,[45,y(t)],[w-20,y(t)],t===.7?'ember':'dark',1,t===.7?[4,4]:[]);textAt(c,t.toFixed(2),20,y(t),'gray','center',11)}
 for(let n of [150,250,350,450,544])textAt(c,n,x(n),h-17,'gray','center',11)
 textAt(c,'Mean chain pLDDT',46,12,'gray','left',11);textAt(c,'length · aa',w-20,12,'gray','right',11);
 plotRows=[];c.globalAlpha=.57;queue.forEach(([id,n,d,g,p],i)=>{if(en(id)&&p!==null){let xy=[x(n),y(p)];dotAt(c,xy,1.8,'ice');plotRows.push([xy,i])}});
 c.globalAlpha=1;dotAt(c,[x(226),y(.7447)],7,'ember',true);
 let idx=+$('slotIdx').value-1,[id,n,d,g,p]=queue[idx];
 let selected=p!==null&&en(id);
 if(selected&&id!==E){
 let a=x(n),b=y(p);for(let sign of [-1,1])seg(c,[a-7,b-7*sign],[a+7,b+7*sign],'ember',2)
 }
 $('pilotSelected').textContent='Slot '+(idx+1)+' · '+id+' · '+(p===null?'No prediction row at cutoff.':!en(id)?'Control outside this plot.':n+' aa · chain '+p.toFixed(4)+' / 1');
}
function redraw(){invalidate();cells();pilot();bridge();drawPlot();triangles();drawCA();if(A.tab==='grid'&&!missing().length)drawGrid()}
function track(){
 pending=false;if(printing)return;
 let y=scrollY,h=innerHeight;
 $('progress').value=cap(y/Math.max(1,document.documentElement.scrollHeight-h));
 if(route==='paper'){$('where').textContent='Manuscript';return}
 let vis=shortList(),i=Math.max(0,vis.findLastIndex(v=>v.getBoundingClientRect().top<=h*.38));
 current=vis[i].id;$('where').textContent=String(i+1).padStart(2,'0')+' / '+(innerWidth<580?vis.length:vis[i].dataset.label);
 $('prev').href='#'+vis[Math.max(0,i-1)].id;$('next').href='#'+vis[(i+1)%vis.length].id;
 if(current==='opening'){
  const a=$('principles').getBoundingClientRect().top,b=$('example').getBoundingClientRect().top;
  if(b<=h*.38)$('prev').href='#principles';
  else if(a<=h*.38){$('prev').href='#opening';$('next').href='#example'}
  else $('next').href='#principles';
 }
 stageIndex=Math.max(0,steps.findLastIndex(v=>v.offsetWidth&&v.getBoundingClientRect().top<h*.5));
 let winner=null,best=0;
 for(let slot of slots()){
 if(slot.closest("details:not([open])"))continue;
 let r=slot.getBoundingClientRect();if(!r.width||r.bottom<50||r.top>h)continue;
 let fraction=(Math.min(h,r.bottom)-Math.max(50,r.top))/r.height;
 if(fraction>best){best=fraction;winner=slot}
 }
 if(winner)activate(winner);if(route!=='paper'&&current==='map'&&!seenAtlas){seenAtlas=true;guided(0)}
 if(activeSlot===$('hero')){
 $('openCut').disabled=$('lamp').disabled=failed||!gl;
 let newA=holdCut===null?(paused||route==='short'?1:.64+.36*cap((y-12)/(h*.42))):holdCut;
 $('lamp').value=Math.round(newA*100);$('openCut').textContent=newA<.5?'Reveal surface':'Show backbone';$('cutTag').textContent=failed||!gl?'Cα trace':newA<.01?'Backbone':'Surface';
 if(approach!==newA){approach=newA;moveView()}
 }
 let u=$('pass').getBoundingClientRect(),hh=document.querySelector('header').offsetHeight;
 if(guide<0&&u.width&&u.top<h&&u.bottom>hh&&!manualTurn&&!paused&&route==='full'&&A.tab==='field'&&!missing().length&&u.height>$('desk').offsetHeight){
 let value=cap((hh-u.top)/(u.height-$('desk').offsetHeight));if(Math.abs(value-passage)>.00001)scaleSlide(value)
 }
 if(u.top>=h||u.bottom<=hh)plotDrag=null
}
function den(n){
 let x=data.control.at(-1);
 $('fraction').textContent=x+' / '+n;
 $('denote').textContent=(100*x/n).toFixed(2)+'% · '+(n===104?'All 104 controls count, including losses in selection.':'Only chains that reached detection count. Fourteen have no match.');
 all('[data-den]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.den===n))
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a');if(!b)return;
 let d=b.dataset,a=b.getAttribute('href');
 if(a&&a.startsWith('#')){
  e.preventDefault();const id=a.slice(1);
  follow8(id,()=>{if(b.id==='exRecord'){guided(-1);scenario(1)}if('journey8'in d)switchMode('full','opening');else jumpRaw8(id)});
  return
 }
 if('paper' in d||'return' in d){
  const exit=route==='paper',target=exit?(saved?.anchor?.slice(1)||'opening'):'paper';
  follow8(target,()=>switchMode(exit?'back':'paper'),exit);return
 }
 if('print' in d){closeDialogs();window.print()}
 if('ev'in d)evidence(isNaN(+d.ev)?d.ev:+d.ev);
 if(d.zoom||'reset'in d){activate(b.closest('.object').querySelector('.slot'));if(d.zoom){mag=Math.max(.5,Math.min(4,mag*+d.zoom));invalidate()}else resetView()}
 if(d.q){$('slotIdx').value=d.q;showQueue();if(b.closest('#members'))jump('queue')}
 if(d.den)den(+d.den);
 if(d.mode){focusMode=d.mode;side=-1;resetView();model()}
 if(d.pos){focusMode='trace';side=-1;resetView();position(+d.pos);model();if(innerWidth<800&&e.detail)$('lab').scrollIntoView({block:'center'})}
 if(d.side){focusMode='cut';side=side===+d.side?-1:+d.side;resetView();model();$('lab').scrollIntoView({block:'center'})}
});
$('sequence').onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();let step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-Math.round($('sequence').clientWidth/e.target.offsetWidth),ArrowDown:Math.round($('sequence').clientWidth/e.target.offsetWidth)}[e.key];all('.res')[Math.max(0,Math.min(296,selection+step))].focus();document.activeElement.click()};
$('journey').onclick=()=>{const dest=route==='short'?current:'opening';follow8(dest,()=>switchMode('full',dest))};
$('brief').onclick=()=>jump('decision');
$('jump').onclick=()=>$('chapters').showModal();
$('evidence').onclick=()=>evidence(['hidden-confidence','abundance','convergence'].includes(current)?'nominees':current==='exception'?'exception':['confidence','landscape','frontier'].includes(current)?'pilot':current==='map'?'atlas':current==='outcome'?'results':['case','test','return'].includes(current)?'business':stageIndex);
$('motion').onclick=()=>{paused=!paused;manualTurn=false;updateMotion();closeDialogs();track()};
$('inspect').onclick=()=>{focusMode='cut';side=-1;resetView();model();$('lab').scrollIntoView({block:'center'})};
$('fromLab').onclick=()=>{guided(-1);choose({...defaults(),run:focusRun,cohort:'cross'});atlasJump()};
$('labRun').onchange=e=>{focusRun=e.target.selectedIndex;model()};
$('slotIdx').oninput=showQueue;
 $('bringCell').onclick=()=>{$('cell').value=queue[+$('slotIdx').value-1][3];cells();jump('s03')};
 $('showFold').onclick=()=>{
 let [k,n,d,g,p]=queue[+$('slotIdx').value-1];
 if(k===H){focusRun=2;$('labRun').selectedIndex=2;model();jump('inside')}
 else jump(k===E?'pilot-example':'pilot')
 };
 $('pilot').onclick=e=>{
 let r=e.target.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top,min=18,ix=-1;
 for(let [[x,y],j] of plotRows){let d=Math.hypot(a-x,b-y);if(d<min){min=d;ix=j}}
 if(ix>=0){$('slotIdx').value=ix+1;showQueue()}
 };
$('cell').oninput=cells;
$('cells').onclick=e=>{let r=e.target.getBoundingClientRect();$('cell').value=Math.floor((e.clientY-r.top)*64/r.height)*64+Math.floor((e.clientX-r.left)*64/r.width);cells()};
$('transform').oninput=e=>{manualTurn=true;scaleSlide(+e.target.value/100)};
$('resetPair').onclick=()=>{guided(-1);scenario(1);atlasJump()};
let entryCamera=null;
let mirrorBefore=2,yPrint=0,license=false;
addEventListener('beforeprint',()=>{if(printing)return;yPrint=scrollY;printing=true;mirrorBefore=mirrorState;showMirror(2);license=all('.license').map(d=>d.open);all('.license').forEach(d=>d.open=true)});
addEventListener('afterprint',()=>{showMirror(mirrorBefore);all('.license').forEach((d,i)=>d.open=license[i]);printing=false;requestAnimationFrame(()=>{scrollTo(0,yPrint);redraw();track()})});
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(track)}},{passive:true});
addEventListener('resize',()=>{track();redraw()});
$('catalog').innerHTML=Array.from({length:Math.ceil(data.env[0]/10000)},(_,i)=>'<i style="width:'+Math.min(100,(data.env[0]-i*10000)/100)+'%"></i>').join('');
initSix();init61();slots().forEach(hookSlot);setupThird();initIV();initGap();init7();initEvidence8();initV();stream();updateCA();stability();scaleSlide(1);updateMotion();model();showQueue();den(104);refreshAtlas();redraw();track();begin8();
// A printed route has its own bibliography and only a subset of the screen destinations.
// Keep references local. Labels for figures in the separate paper stay readable in plain text.
{
 const originalLinks = new Map();
 const printed = new Map([
  ['pilot-example','opening'],['inside','hinge'],['queue','path'],['scales','path'],['fig1','path']
 ]);
 addEventListener('beforeprint',()=>{
  if(route==='paper'||originalLinks.size)return;
  for(const link of all('#story a[href^="#"]')){
   const target=link.getAttribute('href').slice(1);
   let to=printed.get(target);
   if(target.startsWith('ref-'))to='printRef-'+target.slice(4);
   else if(/^s\d\d$/.test(target))to=link.closest('#path')?'':'path';
   else if(!to&&/^fig\d+$/.test(target))to='';
   if(to===undefined)continue;
   originalLinks.set(link,'#'+target);
   if(to&&$(to)&&!(route==='short'&&['path','hinge'].includes(to)))link.setAttribute('href','#'+to);
   else link.removeAttribute('href');
  }
 });
 addEventListener('afterprint',()=>{
  for(const [link,href] of originalLinks)link.setAttribute('href',href);
  originalLinks.clear();
 });
}
