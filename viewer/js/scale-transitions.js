let introV=0,travelFrame=0,epochV=4;
const timesV=[0,.08,.19,.22,.25,.28,.55,1],fullSeries=gapData.E;
function changeEpoch(i){
 epochV=i;filter6=0;
 let r=gapData.epochs[i];
 gapData.E=gapGroups[1]=fullSeries.filter((_,j)=>gapData.first[j]<=i);
 listenState('[data-epoch]',i,'epoch');
 document.querySelector('.gapLede b').textContent=(100*r.below/r.size).toFixed(1)+'%';
 document.querySelector('.gapPin span').textContent=r.moment+' UTC−5 · '+(i===4?'24':'23')+' Dec 2026';
 $('medianV').textContent=num(r.size)+' environmental models · median '+r.median+'   /   49 modeled controls · median 0.8332. We left out '+r.excluded+' reused controls. '+(i===4?'Complete selected queue.':'Partial queue.')+' The comparison cannot establish screening performance.';
 $('elapsedV').textContent=(i===4?'Full queue. ':'Historical checkpoint. ')+num(r.n)+' of 5,046 queue rows. Earlier samples are included in later ones. Change the time to compare coverage.';
 syncGap6();updateGap()
}
function stepV(i,animate=true){
 cancelAnimationFrame(travelFrame);introV=i;
 const cue=[
 ['P00776 is a known enzyme. The ring locates site 24 inside its predicted fold.','Focus on site','The ring marks a location in one fixed model.'],
 ['The cut exposes the selected atoms of histidine, aspartate and serine.','Isolate atoms','P00776 · Site 24 · Predicted chain A'],
 ['Keep one atom from each residue. The distances between these three centers define a triangle.','Measure X','The view removes the surrounding atoms.'],
 ['First measure from histidine to aspartate. This will be the X coordinate.','Measure Y','His149 CG to Asp171 OD1'],
 ['The second length connects histidine to serine. It supplies Y.','Measure Z','His149 CG to Ser253 OG'],
 ['The aspartate–serine distance closes the triangle. Each side now has its own measurement in ångströms.','Make a point','Each line will move to its own axis.'],
 ['The three lengths locate one point. Each axis measures one side in Å. The point represents the local arrangement.','Show all sites','P00776 · One site · Three lengths in Å'],
 ['Across 27 sites, Q9D6X6 is closest to P00776. Links use the root mean square difference of the three lengths.','Compare pair','All 27 carry a Trypsin annotation. For 26, it was the top hit.']
 ][i];
 $('headIV').textContent='Atlas · P00776 · '+(i+1)+'/8';
 $('gwords').textContent=cue[0];$('advance').textContent=cue[1];$('backIV').disabled=!i;
 $('guidedRead').textContent=cue[2];
 $('turn').setAttribute('aria-label',cue.join('. ')+(i>=3?' '+vec(H).slice(0,Math.min(3,i-2)).map((v,j)=>seqOf[j]+' '+fmt(v)+' Å').join(', '):''));
 $('desk').dataset.intro=i;
 let from=passage,to=timesV[i];
 let t0=performance.now(),ms=i===6||from===.55||from===1?740:490;
 if(i===7)choose({zoom:1,k:1});
 if(!animate||paused||from===to){scaleSlide(to);return}
 function frame(t){
  let q=paused||activeSlot!==$('turn')&&passage<.98?1:cap((t-t0)/ms);
  scaleSlide(q===1?to:mix(from,to,q*q*(3-2*q)));
  if(q<1)travelFrame=requestAnimationFrame(frame)
 }
 travelFrame=requestAnimationFrame(frame)
}
function rulerV(c,p,w,h,t){
 let v=vec(H),d=Math.min(w,h),u=cap((t-.28)/.235),pull=cap((t-.58)/.38),origin=[w*.46,h*.60],s=Math.min(w*.091,h*.068);
 let axes=[[-.8,.49],[0,-1],[.84,.37]],point=(vals)=>vals.reduce((o,j,i)=>[o[0]+s*axes[i][0]*j,o[1]+s*axes[i][1]*j],origin);
 let to=fieldLayout(w,h).lens.at(projectAt(v));
 let at=vals=>lerp(point(vals),to,pull);
 let colors=['ember','ice','ivory'],names=['His','Asp','Ser'];
 c.save();c.globalAlpha=1-pull;
 if(t<.04){let center=avg(p);reg(c,center,Math.max(9,d*.047));c.restore();return}
 let scale=cap((t-.085)/.1),shift=p.map(x=>x.slice(0,2)),mid=avg(shift),radius=Math.max(...shift.map(a=>Math.hypot(a[0]-mid[0],a[1]-mid[1])));
 let z=shift.map(a=>lerp(a,[w*.5+(a[0]-mid[0])*d*.29/radius,h*.59+(a[1]-mid[1])*d*.29/radius],scale));
 if(u<1){
  for(let j=0;j<3;j++){
   let [x,y]=z[j],dy=y>h*.59?1:-1;
   c.globalAlpha=1-u;dotAt(c,[x,y],5,'ivory');textAt(c,names[j],x,y+dy*19,'ivory','center',w<410?12:14)
  }
 }
 for(let [i,[a,b]] of pairs.entries()){
  let n=cap((t-.19-.03*i)/.029);if(!n)continue;
  let axis=v.map((q,j)=>i===j?q:0),A0=at([0,0,0]),tip=at(axis);
  c.globalAlpha=(1-pull)*n;
  let P=lerp(z[a],A0,u),Q=lerp(z[b],tip,u);
  seg(c,P,lerp(P,Q,n),colors[i],2.5);
  textAt(c,seqOf[i]+'  '+['His–Asp','His–Ser','Asp–Ser'][i]+'  '+fmt(v[i])+' Å',12,16+i*19,colors[i],'left',w<410?12:14);
  if(u>.85){
   textAt(c,seqOf[i],tip[0]+axes[i][0]*14,tip[1]+axes[i][1]*17,colors[i],'center',14);
   for(let j=0;j<3;j++)if(j!==i){
    let c2=axis.map((m,k)=>j===k?v[k]:m);
    seg(c,tip,at(c2),'gray',1,[3,4]);seg(c,at(c2),at(v),'gray',1,[3,4])
   }
  }
 }
 if(u>.95){reg(c,at(v));dotAt(c,at(v),3,'ember')}
 c.restore()
}
function initV(){
 listen('[data-epoch]',b=>changeEpoch(+b.dataset.epoch));
 $('repeatV').onclick=()=>{guided(4);atlasJump()};
 $('revealV').onclick=()=>{let v=$('curveV');v.hidden=!v.hidden;$('revealV').setAttribute('aria-expanded',!v.hidden);$('revealV').textContent=v.hidden?'Why does length matter?':'Hide historical reference';if(!v.hidden)alignIV()};
 $('advance').onclick=()=>guide===0&&introV<7?stepV(introV+1):guided(guide===7?-1:guide+1);
 $('backIV').onclick=()=>{if(guide===0)stepV(Math.max(0,introV-1));else if(guide===1){guided(0);stepV(7,false)}else guided(guide-1)};
 $('originV').onclick=()=>{
 if(guide===0){stepV(0,false);return}
 if(guide>0)guided(-1);
 choose({tab:'field'});manualTurn=true;scaleSlide(0);$('hint').textContent=A.a+' · '+runs[A.run]+' · '+(MM[A.a+A.run]?'Selected site, cut through the model':'No complete model here. Showing the measured triangle alone.')
 };
 let editing=false;
 $('draftV').onclick=()=>{
 editing=!editing;act($('draftV'),editing);$('draftV').textContent=editing?'Finish editing':'Edit draft text';
 all('#paper>p:not(.ref),#paper>h2').forEach(x=>{if(!x.querySelector('a')){if(editing)x.setAttribute('contenteditable','plaintext-only');else x.removeAttribute('contenteditable')}});
 $('editStatus').textContent=editing?'Edit the title and unlinked paragraphs. Save a text copy before reloading.':'Edits stay in this tab until reload. Figures, citations and data remain fixed.';
 };
 $('saveV').onclick=()=>{
  const a=document.createElement('a'),b=$('paper').cloneNode(true);
  b.querySelectorAll('.screen,button').forEach(x=>x.remove());
  const flat=x=>x.textContent.replace(/\s+/g,' ').trim();
  function toText(x){
   if(x.matches('table')){
    const cap=x.querySelector('caption');
    return [cap&&flat(cap),...Array.from(x.rows,row=>Array.from(row.cells,flat).join('\t'))].filter(Boolean).join('\n')
   }
   if(x.matches('.repV')){
    const parts=Array.from(x.children,flat).filter(Boolean),lines=[];
    for(let j=0;j<parts.length;j+=2)lines.push(parts[j]+'    '+parts[j+1]);
    return lines.join('\n')
   }
   if(x.matches('.lengthV'))return x.textContent.replace(/\s*\n\s*/g,'\n').replace(/ +/g,' ').trim();
   if(x.matches('.ref')){
    const url=x.querySelector('small');const line=flat(url);url.remove();
    return flat(x)+'\n'+line
   }
   if(x.matches('details'))return Array.from(x.children,toText).join('\n\n');
   if(x.matches('pre'))return x.textContent.trim();
   if(x.matches('svg'))return x.getAttribute('aria-label')||'';
   if(x.matches('figure,div:not(.tag)')&&x.children.length)return Array.from(x.children,toText).filter(Boolean).join('\n');
   return x.textContent.trim()
  }
  b.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));
  const prose=Array.from(b.children,toText).filter(Boolean).join('\n\n').replace(/\u00a0/g,' ')+'\n';
  a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(prose);a.download='Umbra-Methods.txt';a.click()
 };
 let detailPrint=[];
 window.addEventListener('beforeprint',()=>{detailPrint=all('#test details').map(e=>e.open);all('#test details').forEach(e=>e.open=true);printV=epochV;printGroup6=filter6;changeEpoch(4)});
 window.addEventListener('afterprint',()=>{all('#test details').forEach((e,i)=>e.open=detailPrint[i]);changeEpoch(printV);setGroup6(printGroup6)})
}
let printV=4,printGroup6=0;
