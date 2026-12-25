// Reading the recorded matches at a second counting unit does not change membership rules.
const worked8=nominees7.find(r=>r.id==='MGYP1000218198');
const triple8=worked8.sites.find(s=>s.call===211);
const preview8={scope:48,cut:90,use:true,each:0,unit:0,flag:7};
const allowed8=(v,a=status7)=>a.scope===57||v.q<landmark7;
const meets8=(s,a=status7)=>!a.use||s.min>=a.cut;
const accepts8=(v,s,a=status7)=>allowed8(v,a)&&meets8(s,a);
function weave8(a=status7){
 const calls=[],sets=[],proteins=[];
 for(const v of many7){
  if(!allowed8(v,a))continue;
  const eligible=v.sets.map(set=>set.filter(s=>meets8(s,a))).filter(g=>g.length);
  if(!eligible.length)continue;
  const p={v,j:proteins.length,s:eligible[0][0]};proteins.push(p);
  for(const group of eligible){
   const b={v,j:sets.length,p,s:group[0],group};sets.push(b);
   for(const s of group)calls.push({v,s,b,j:calls.length})
  }
 }
 return [calls,sets,proteins]
}
const countTable8=new Map([48,57].flatMap(scope=>[0,70,80,90].map(cut=>[scope+'/'+cut,weave8({scope,cut,use:!!cut})])));
const currentCounts8=(a=status7)=>countTable8.get(a.scope+'/'+(a.use?a.cut:0));
const plain8=a=>a.scope===48?'48 nominations below 0.7167':'all 57 nominations';
const atomRule8=a=>a.use?'all selected atoms ≥ '+a.cut+'/100 per match':'no atom guide';
const fullKey8=a=>a.scope===57&&!a.use;
function link8(){
 const a=status7;
 $('localLink8').textContent='Fixed group of 48. '+(a.each?'This view requires every match to qualify. ':'')+'The next view uses '+plain8(a)+' and '+(a.use?'counts a protein if any match meets '+a.cut+'.':'uses no atom guide.');
}
function renderUnit8(){
 const a=status7,series=currentCounts8(),k=a.unit;
 listenState('[data-scope8]',a.scope,'scope8');
 listenState('[data-count8]',a.use?a.cut:0,'count8');
 listenState('[data-unit7]',k,'unit7');
 all('[data-unit7] strong').forEach((v,n)=>v.textContent=series[n].length);
 $('countLabel8').textContent=(a.scope===48?'Chain mean < 0.7167':'All chain means')+' · '+(a.use?'each selected atom ≥ '+a.cut+'/100':'no atom guide')+'. Count each protein with a qualifying match once.'+(a.scope===57&&a.use&&a.cut===90?' Expanding to all 57 adds match 567 on MGYP10045545159.':'');
 $('collapseKey7').textContent='Each match at the top joins its position set and then its protein. '+(series[2].length<=3?'Numbers in rings count matches. ':'')+'Amber follows your pin. Tap a mark or use left and right for proteins, up and down for units.';
 link8();renderReview8();
 const r=current7();if(!r)return;
 const s=r.sites[site6],group=r.sets.find(t=>t[0].key===s.key);
 const total=r.sites.length,pass=series[0].filter(e=>e.v===r).length;
 const pos=series[1].filter(e=>e.v===r).length;
 const n=[pass,pos,Number(!!pass)][k],den=series[k].length;
 const family=group.filter(e=>accepts8(r,e)).length;
 const why=!allowed8(r)?'The chain mean is at least 0.7167. This pin is outside the 48.':!pass?'No match on this protein meets the guide.':!meets8(s)?'Match '+s.call+' is outside the guide. Your selection stays pinned.':'';
 const rank='<div class="line7"><b>'+n+' of '+den+' '+['matches','position sets','proteins'][k]+'</b><span>Chain '+pc6(r.q)+'</span></div>';
 const detail=pass?'<p>Showing '+pass+' of '+total+' '+(total===1?'match':'matches')+' on this protein, grouped into '+words7(pos,'position set')+'.</p>':'';
 const text=accepts8(r,s)?'<p>Match '+s.call+(family>1?' shares these positions with '+(family-1)+' other '+(family===2?'match.':'matches.'):' is the only counted match at these positions.')+'</p>':'';
 read7($('massRead7'),rank+(why?'<p class="excluded8">'+why+'</p>':'')+detail+text+'<small>Chain A · counted / recorded in each set</small>');
 const b=$('sets7');
 if(b.dataset.id!==r.id||!b.children.length){
  b.dataset.id=r.id;
  b.innerHTML=r.sets.map((set,j)=>'<button data-set7="'+j+'"><span>'+set[0].key.split('|').map(z=>z.split('.')[1]).join(' · ')+'</span><b></b></button>').join('');
  for(const el of b.children)el.onclick=()=>{
   const set=r.sets[Number(el.dataset.set7)],t=r.sites[site6];
   if(!set.includes(t)||(!accepts8(r,t)&&set.some(e=>accepts8(r,e))))focus7(r,set.find(e=>accepts8(r,e))||set[0])
  }
 }
 Array.from(b.children).forEach((el,j)=>{
  const set=r.sets[j],q=set.filter(e=>accepts8(r,e)).length;
  act(el,set===group);el.dataset.out=String(!q);
  el.lastElementChild.textContent=q+' / '+set.length;
  el.setAttribute('aria-label','Chain A positions '+set[0].key.split('|').map(z=>z.split('.')[1]).join(', ')+'. '+q+' counted of '+set.length+' matches. Select this set.')
 })
}
function filterCounts8(next){
 Object.assign(status7,next);
 cancelAnimationFrame(motion7);status7.shift=status7.unit;
 atomRead7();local7Plot();massRead7();collapse7Plot()
}
function renderReview8(){
 const r=current7(),p=$('noteSummary8');
 $('saveCurrent8').disabled=!r;
 if(!r){p.textContent=chosen6().id+' is outside the 57 nominations. Choose one of the 57 to save a review note.';return}
 const s=r.sites[site6],set=r.sets.find(g=>g.includes(s)),counted=accepts8(r,s);
 const comparison=r===worked8&&s===triple8?'Same record and match as the sample.':'The fixed sample above stays on MGYP1000218198, match 211.';
 read7(p,'<p><b>'+r.id+' · match '+s.call+'</b><br>'+words7(r.sites.length,'match')+' across '+words7(r.sets.length,'position set')+'. '+words7(set.length,'match')+' at these positions.</p><small>'+comparison+' '+(counted?'Included in':'Outside')+' your current count ('+plain8(status7)+', '+atomRule8(status7)+').</small>')
}
function initEvidence8(){
 initPosition8();
 listen('[data-scope8]',el=>filterCounts8({scope:+el.dataset.scope8}));
 listen('[data-count8]',el=>{const v=+el.dataset.count8;filterCounts8(v?{cut:v,use:true}:{use:false})});
 $('resetCounts8').onclick=()=>filterCounts8({scope:48,cut:90,use:true,unit:0});
 $('allCounts8').onclick=()=>filterCounts8({scope:57,use:false,unit:0});
 $('quickNote8').onclick=$('saveExample7').onclick=()=>saveNote7(worked8,triple8,true);
 $('saveCurrent8').onclick=$('saveReport7').onclick=()=>{const r=current7();if(r)saveNote7(r,r.sites[site6],false)};
 listen('[data-take8]',btn=>{
  const n=+btn.dataset.take8,v=nominees7.find(r=>r.sites.some(s=>s.call===n));
  remember8();focus7(v,v.sites.find(s=>s.call===n));openSeven('counts-view')
 });
 focus7(worked8,triple8);
}


// Save the current in-page state at actual navigations. No persistence, URL payload or network storage is needed.
const nav8Token=performance.timeOrigin,visits8=new Map();
let entry8=0,lastEntry8=0;
let ready8=false,nesting8=0,restoring8=false,serial8=0,prior8=null;
document.addEventListener('click',e=>{
 if(!ready8||restoring8||nesting8||!e.target.closest('button,a'))return;
 const from=prior8=snapshot8();
 requestAnimationFrame(()=>{if(prior8===from)prior8=null})
},true);
function snapshot8(){
 return {token:nav8Token,entry:entry8,residue:+$('chainPosition8').value,route,saved,current,y:scrollY,atlas:{...A},visit:document.body.classList.contains('visitAtlas'),guide,introV,seenAtlas,passage,manualTurn,
   selected6,site6,view6,filter6,epochV,gapSweep,gapMode,mode6,flowMode6,rule61,briefRun,
   evidence:{...status7},objective:$('purpose').classList.contains('industrial'),
   opened:all('details').map(d=>d.open),expanded:all('[data-detail7]').map(d=>d.getAttribute('aria-expanded')==='true'),
   focus:document.activeElement?.id||''}
}
function remember8(){
 if(!ready8||restoring8||nesting8)return;
 try{history.replaceState(prior8||snapshot8(),'')}catch{}
}
function focusAnchor8(el){
 if(!el||!el.offsetWidth||el.closest('[hidden]')||el===document.body)return;
 if(!el.matches('a,button,select,input,summary,[tabindex]'))el.tabIndex=-1;
 el.focus({preventScroll:true})
}
function follow8(id,operation,preserveFocus=false){
 if(restoring8||!ready8||nesting8)return operation();
 remember8();prior8=null;++nesting8;++serial8;
 try{operation()}finally{--nesting8}
 if(!preserveFocus)focusAnchor8(id==='atlas'||id==='map'||id==='mapbody'?$('desk'):id==='decision'?$('opening'):$(id));
 if(!id||!$(id)&&!['hidden-confidence-gap','illusion-of-abundance','convergence-of-evidence','confidence-case'].includes(id))return;
 entry8=++lastEntry8;try{history.pushState(snapshot8(),'','#'+id)}catch{}
}
function recall8(e){
 if(!ready8)return;
 ++serial8;prior8=null;
 visits8.set(entry8,snapshot8());
 const z=visits8.get(e.state?.entry)||e.state;
 restoring8=true;
 try{
  if(!z||z.token!==nav8Token){
   jumpRaw8(location.hash.slice(1)||'opening');
   return
  }
  entry8=z.entry;closeDialogs();saved=z.saved;route=z.route;showPosition8(z.residue);
  document.body.classList.toggle('visitAtlas',z.visit);updateMode();
  all('details').forEach((d,i)=>{if(i<z.opened.length)d.open=z.opened[i]});
  all('[data-detail7]').forEach((b,i)=>{if((b.getAttribute('aria-expanded')==='true')!==z.expanded[i])b.click()});
  if(z.objective!==$('purpose').classList.contains('industrial'))document.querySelector('[data-purpose="'+Number(z.objective)+'"]').click();
  if(guide!==z.guide)guided(z.guide);
  if(z.guide===0)stepV(z.introV,false);
  Object.assign(A,z.atlas);seenAtlas=z.seenAtlas;manualTurn=z.manualTurn;
  cancelAnimationFrame(motion7);Object.assign(status7,z.evidence);status7.shift=status7.unit;
  site6=z.site6;view6=z.view6;rule61=z.rule61;choose6(z.selected6,false);
  if(mode6!==z.mode6)document.querySelector('[data-lens6="'+z.mode6+'"]').click();
  if(flowMode6!==z.flowMode6)document.querySelector('[data-filter6="'+z.flowMode6+'"]').click();
  if(epochV!==z.epochV)changeEpoch(z.epochV);
  gapMode=z.gapMode;setGroup6(z.filter6);updateGap(z.gapSweep);briefing(z.briefRun);
  refreshAtlas();scaleSlide(z.passage);redraw();
  scrollTo(0,z.y);track();
  if(z.focus)focusAnchor8($(z.focus));
 }finally{restoring8=false}
}
function begin8(){
 history.scrollRestoration='manual';
 const id=location.hash.slice(1),initial=serial8;
 if(id==='match-case')choose6(noRowIndex);
 if(id)jumpRaw8(id);
 ready8=true;
 remember8();
 window.addEventListener('popstate',recall8);
 document.fonts.ready.then(()=>{
  redraw();track();render7();
  if(id&&initial===serial8){
   if(['map','atlas','mapbody'].includes(id)){
    atlasJump();if(guide===0)scaleSlide(timesV[introV])
   }else{
    const node=id==='decision'?$('opening'):id==='confidence-case'?$('gapUnit'):$(id);
    if(node&&node.offsetWidth&&!node.closest('dialog')){node.scrollIntoView();focusAnchor8(node)}
   }
   track();remember8()
  }
 })
}


// Map a real sequence position to the corresponding alpha carbon on the archived chain.
function showPosition8(k){
 const m=MM[E+2],n=m.seq.length,j=Math.max(0,Math.min(n-1,k-1)),l=m.seq[j],p=$('chain8').querySelector('[data-seq8="'+(j+1)+'"]');
 if(!p)return;
 const u=17+j*522/(n-1),x=p.cx.baseVal.value,y=p.cy.baseVal.value;
 $('thread8').setAttribute('d','M'+u+' 258 L'+x+' '+y);
 $('residue8').setAttribute('cx',x);$('residue8').setAttribute('cy',y);
 $('tick8').setAttribute('cx',u);
 const lo=Math.min(n-13,Math.max(0,j-6));
 $('letters8').innerHTML=Array.from(m.seq.slice(lo,lo+13),(letter,i)=>'<span class="'+(j===lo+i?'focusLetter8':letter==='X'?'unknown8':'')+'">'+letter+'</span>').join('');
 $('residueNumber8').textContent=(j+1)+' · '+l;
 $('chainPosition8').value=j+1;
 $('chainPosition8').setAttribute('aria-valuetext','Position '+(j+1)+' of '+n+', '+(l==='X'?'amino acid unknown':l)+'. Same alpha carbon on the predicted backbone.');
 listenState('[data-x8]',j+1,'x8')
}
function initPosition8(){
 const f=$('chainPosition8');
 f.oninput=()=>showPosition8(+f.value);
 listen('[data-x8]',b=>showPosition8(+b.dataset.x8));showPosition8(76)
}
