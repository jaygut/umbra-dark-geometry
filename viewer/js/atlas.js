function prepare(id){
 let c=$(id),w=c.clientWidth,h=c.clientHeight,r=viewport(w,h,c),x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);return [x,w,h]
}
function seg(x,a,b,col='gray',weight=1,dash=[]){
 x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.strokeStyle=tint(col);x.lineWidth=weight;x.setLineDash(dash);x.stroke();x.setLineDash([])
}
function textAt(c,s,x,y,color='ivory',align='center',size=12){
 c.font='500 '+size+'px "IBM Plex Mono",monospace';c.fillStyle=tint(color);c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
}
function dotAt(c,p,r,col,ring=false){
 c.beginPath();c.arc(p[0],p[1],r,0,Math.PI*2);
 if(ring){c.strokeStyle=tint(col);c.lineWidth=1.5;c.stroke()}else{c.fillStyle=tint(col);c.fill()}
}
const allIds=Object.keys(S).sort(), home=rot(1.2211,.13402,-4.0155), flat={XY:I,XZ:[[1,0,0],[0,0,1],[0,-1,0]],YZ:[[0,1,0],[0,0,1],[1,0,0]]}, seqOf=['X','Y','Z'];
const defaults=()=>({a:H,b:'Q9D6X6',run:0,cohort:'all',k:3,manual:false,view:home,zoom:1,lock:false,style:'surface',overlay:false,proj:'3D',tab:'field',ghost:false});
const atlas=defaults(),A=atlas,vec=(id,r=A.run)=>S[id].v[r], ids=(r=A.run,co=A.cohort)=>allIds.filter(k=>vec(k,r)&&(!['both','fam'].includes(co)||S[k].entry===387)&&(!['cross','both'].includes(co)||data.common.includes(k))), delta=(a,b,r=A.run)=>Math.hypot(...sub(vec(a,r),vec(b,r)))/Math.sqrt(3),f5=n=>n.toFixed(5),shortRun=r=>runs[r],nrank=(x,r=A.run,l=ids(r),omit=-1)=>l.filter(y=>x!==y).map(y=>[y,Math.hypot(...sub(vec(x,r),vec(y,r)).filter((_,i)=>i!==omit))/Math.sqrt(omit===-1?3:2)]).sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0])),neighbors=(...p)=>nrank(...p).map(a=>a[0]),edges=()=>neighbors(A.a).slice(0,A.k), missing=()=>[A.a,A.b].filter(k=>!ids().includes(k)),whole=()=>[A.a,A.b].every(k=>MM[k+A.run]),ghostDim=()=>['YZ','XZ','XY'].indexOf(A.proj),tagID=k=>k+' · site '+S[k].idx+' / '+S[k].entry;
let backup=null,points=[],strokes=[],plotDrag=null,gridKey='',guide=-1,zoomJob=0,storedScale=1;
const act=(b,on)=>b.setAttribute('aria-pressed',on),listen=(s,f)=>all(s).forEach((b,i)=>b.onclick=()=>f(b,i)),siteRow=(k,r=A.run)=>'<tr><th>'+k+'</th>'+vec(k,r).map(v=>'<td>'+fmt(v)+'</td>').join('')+'</tr>';
function tableSides(){
 const a=vec(A.a),b=vec(A.b),d=sub(b,a),q=d.map(Math.abs),j=q.indexOf(Math.max(...q));
 return '<table class="sides"><tr><th>Å</th>'+labels.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+siteRow(A.a)+siteRow(A.b)+'<tr><th>Δ B−A</th>'+d.map((v,i)=>'<td class="'+(i===j?'major':'')+'">'+diff(v)+'</td>').join('')+'</tr></table><small>'+labels[j]+' contributes most to the site difference. 3D separation '+f5(Math.hypot(...d))+' Å.</small>'
}
function inspectPair(key=false){
 let l=ids(), ok=!missing().length;
 $('moreBody').innerHTML='<h3>'+(key?'Reading Figure 3':'From atoms to a site difference')+'</h3><p>'+shortRun(A.run)+' · '+l.length+' sites · '+l.length*(l.length-1)/2+' pairs. '+(allIds.filter(x=>!l.includes(x)).join(', ')||'No sites')+' excluded.</p>'+
 (ok?'<p>'+tagID(A.a)+' → '+tagID(A.b)+' · site difference '+f5(delta(A.a,A.b))+' Å</p>'+tableSides():'<p>'+missing().join(', ')+' unavailable for this selection.</p>')+
 '<p>The atlas uses detector positions. Q9D6X6 uses Asp245, six residues away from the UniProt annotation. The original repeat comparison fixes 26 proteins. C1IBY0 was added later. The expanded analysis is in Methods. One dot is one site from entry 387. A diamond marks entry 763. In residue labels H, D and S stand for histidine, aspartate and serine. Read the axes as X = H–D, Y = H–S, Z = D–S, in Å. The cross marks the focus. Rings mark your comparator. Each solid ray goes to one of the closest '+A.k+' sites by all three lengths. Long dashes indicate a pinned pair outside that set. Short dots are a separate two-coordinate test. Cell brightness decreases linearly from zero to the largest site difference in view.</p><p>The plot uses a common offset of (3.6, 4.8, 4.8) Å. One scale per view. The small view always contains the entire cohort. Changing a lens never removes a site from ranking. Use the arrows to rotate in 3D. Lock preserves the angle. Ties use accession order at unrounded precision.</p>'+
 '<p>Site difference = √(Σ Δ² / 3). All three lengths can agree despite different orientations, handedness, nearby residues, charge or function. Lines cannot establish interaction or ancestry. Site numbers refer to the reference call. Other predictions use those atom identities without a new detection.</p>'+
 (ok?[A.a,A.b].map(k=>'<h3>'+tagID(k)+'</h3><p>Selected positions · '+S[k].pos.join(' / ')+'<br>UniProt active-site annotations · '+panel7.annotation[k].join(' / ')+(k==='Q9D6X6'?' · <a href="#annotation">Check Asp239 and Asp245</a>':k==='Q6IE06'?' · labelled putatively inactive':'')+'</p><small>'+S[k].template+' · '+S[k].n+' positions · '+(MM[k+A.run]?'full model included':'selected atoms only')+'</small><div class="scrolltable"><table><tr><th>Chain A</th><th>x</th><th>y</th><th>z · Å</th><th>pLDDT /100</th></tr>'+S[k].xyz[A.run].map((p,i)=>'<tr><th>'+mids[i]+S[k].pos[i]+' '+atomNames[i]+'</th>'+p.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>').join(''):'')+
 '<h3>Coordinates of each site</h3><table><tr><th>Site · Å</th><th>X</th><th>Y</th><th>Z</th></tr>'+l.map(k=>siteRow(k)).join('')+'</table><a href="#fig3">Methods and source →</a>';
 $('more').showModal();$('more').scrollTop=0
}
function choose(next,follow=false){
 if(!missing().length)backup={...A};
 Object.assign(A,next);
 if(follow)A.manual=false;
 if(!A.manual&&ids().includes(A.a))A.b=neighbors(A.a)[0];
 if(A.tab==='drop'&&(A.run!==0||A.cohort!=='all'||A.proj==='3D')){A.tab='field';A.ghost=false}
 if(A.tab!=='drop')A.ghost=false;
 refreshAtlas()
}
function ordered(){
 let r=nrank(A.a),l=ids(),pos=r.findIndex(q=>q[0]===A.b);
 return {r,pos:pos+1,winner:r[0][0],lead:r[1][1]-r[0][1],d:r[pos][1],n:l.length}
}
function drawGrid(){
 let l=ids(),n=l.length,k=l.join()+A.run;
 let m=$('matrix'),box=$('matrixBox');
 if(k!==gridKey){
 gridKey=k;let top=Math.max(...l.flatMap(x=>l.map(y=>delta(x,y))));
 $('scaleD').textContent=top.toFixed(3);document.querySelector('.keyD i').innerHTML=Array.from({length:25},(_,n)=>'<b style="opacity:'+(1-n/24)+'"></b>').join('');
 m.innerHTML='<thead><tr><th>Å</th>'+l.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+l.map((a,i)=>'<tr><th scope="row">'+a+'</th>'+l.map((b,j)=>{
 let d=delta(a,b),s=a+' → '+b+' · '+f5(d)+' Å';
 return '<td><button tabindex="-1" data-i="'+i+'" data-j="'+j+'" aria-label="'+s+'" title="'+s+'" class="'+(i===j?'diagonal':'')+'" style="--intensity:'+(1-d/top)+'"></button></td>'}).join('')+'</tr>').join('')+'</tbody>';
 }
 for(let b of all('.pick,.mirror',m)){b.classList.remove('pick','mirror');b.tabIndex=-1;b.removeAttribute('aria-current')}
 let i=l.indexOf(A.a),j=l.indexOf(A.b),b=gridCell(i,j);b.classList.add('pick');b.tabIndex=0;b.setAttribute('aria-current','true');gridCell(j,i).classList.add('mirror');gridReveal(b)
}
const gridCell=(i,j)=>$('matrix').rows[i+1].cells[j+1].firstElementChild;
function gridReveal(b){
 let box=$('matrixBox'),v=box.getBoundingClientRect(),p=b.getBoundingClientRect(),q=$('matrix').rows[0].cells[0].getBoundingClientRect();
 box.scrollLeft+=Math.min(0,p.left-v.left-q.width-5)+Math.max(0,p.right-v.right+6);
 box.scrollTop+=Math.min(0,p.top-v.top-q.height-5)+Math.max(0,p.bottom-v.bottom+6)
}
$('matrix').onclick=e=>{let b=e.target.closest('button');if(!b)return;
 let l=ids(),a=l[b.dataset.i],t=l[b.dataset.j];choose({a,b:t,manual:a!==t},a===t);
 if(e.detail===0)$('matrix').querySelector('.pick').focus({preventScroll:true})};
$('matrix').onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();
 let {i,j}=e.target.dataset,limit=x=>Math.min(ids().length-1,Math.max(0,x));
 let b=gridCell(limit(+i+(e.key==='ArrowDown')-(e.key==='ArrowUp')),limit(+j+(e.key==='ArrowRight')-(e.key==='ArrowLeft')));
 b.focus({preventScroll:true});gridReveal(b)};
function listRanks(){
 let rows=nrank(A.a),l=ids(),matched=l.filter(x=>data.common.includes(x)),fixed=matched.includes(A.a);
 $('listTool').innerHTML='<h3>'+A.a+' · '+runs[A.run]+'</h3><p>Choose a row to pin it. The first column ranks the current cohort. The last three columns hold the same '+matched.length+' IDs across predictions. A dash means unavailable.</p><table><tr><th>Rank</th><th>Compare</th><th>Gap · Å</th><th>Ref.</th><th>Earlier</th><th>Pilot</th></tr>'+rows.map(([k,d],i)=>'<tr class="'+(k===A.b?'major':'')+'"><td>'+(i+1)+'</td><td><button data-compare="'+k+'">'+k+'</button></td><td>'+f5(d)+'</td>'+runs.map((_,r)=>'<td>'+(fixed&&matched.includes(k)?1+neighbors(A.a,r,matched).indexOf(k):'—')+'</td>').join('')+'</tr>').join('')+'</table>';
 listen('[data-compare]',b=>choose({b:b.dataset.compare,manual:true,tab:'field'}))
}
function ghostReport(){
 let j=ghostDim(),q=measures.proj[2-j],a=A.a,b=neighbors(a)[0],f=nrank(a,0,ids(),j)[0],g=f[0];
 return '<div class="ghostStats"><b>'+A.proj+' only · '+q.n+'/27 neighbors change</b><br>Three sides → '+b+'<br>Two sides → '+g+' · RMS '+f5(f[1])+' Å<br>Missing '+labels[j]+' · Å<table><tr><th>Site</th><th>Length</th><th>|Δ|</th></tr>'+[...new Set([a,b,g])].map(k=>'<tr><td>'+k+'</td><td>'+fmt(vec(k)[j])+'</td><td>'+fmt(Math.abs(vec(a)[j]-vec(k)[j]))+'</td></tr>').join('')+'</table></div>'
}
function refreshAtlas(){
 syncMeasures();
 let l=ids(),bad=missing(),ok=!bad.length,n=l.length,t=A.tab;
 $('originV').textContent=MM[A.a+A.run]?'Molecule':'Triangle';
 $('originV').setAttribute('aria-label',(MM[A.a+A.run]?'Show model of ':'Show measured triangle for ')+A.a+' and keep selection');
 let focused=document.activeElement; 
 $('one').innerHTML=allIds.map(k=>'<option>'+k+'</option>').join('');$('one').value=A.a;
 $('two').innerHTML=allIds.filter(k=>k!==A.a).map(k=>'<option>'+k+'</option>').join('');$('two').value=A.b;
 for(let [k,v] of Object.entries({plane:A.proj,pop:A.cohort,kk:A.k}))$(k).value=v;
 act($('pin'),A.manual);act($('follow'),!A.manual);act($('fix'),A.lock);$('fix').textContent=A.lock?'Unlock':'Lock';$('fix').disabled=A.proj!=='3D';$('fix').title=A.proj==='3D'?'Keep the 3D camera angle':'Switch to 3D to rotate';
 for(let key of ['r','tab','z'])all('[data-'+key+']').forEach(b=>act(b,b.dataset[key]==({r:A.run,tab:t,z:A.zoom})[key]));
 for(let [k,on] of Object.entries({scopeTool:t==='field'||t==='drop',gridTool:t==='grid',listTool:t==='list',pairTool:t==='pair'}))$(k).hidden=!ok||!on;
 $('missing').hidden=ok;$('originV').disabled=false;
 $('hint').textContent=({field:'Dot = site · solid line = closest by three lengths',drop:'Solid = three sides · dotted = two sides only',pair:'Solid = first site · dashed = second · scale in Å',grid:'Choose a cell · the diagonal follows the nearest',list:'Select a row to pin a pair in the field'})[t];
 let group=runs[A.run]+' · '+n+' sites / '+n*(n-1)/2+' pairs';
 if(!ok){
 $('originV').disabled=true; $('reason').textContent=bad.map(k=>k+(k==='C1IBY0'?(A.run===2?' was absent from the original pilot comparison.':' joined after the original comparison.'):' belongs to entry 763, excluded here.')).join(' ')+' The selection stays in place.';
 $('pairRead').textContent=group+' · Site difference unavailable';$('mini').innerHTML='';$('printedSelection').textContent=A.a+' → '+A.b+' · '+group+' · '+$('reason').textContent;
 return
 }
 let {r,pos,winner,lead,d}=ordered(),info=group+' · Site/entry '+[A.a,A.b].map(k=>S[k].idx+'/'+S[k].entry).join(' → ');
 let note=winner+' leads by '+f5(lead)+' Å';if(t==='drop'&&A.ghost)note='Two sides → '+neighbors(A.a,0,l,ghostDim())[0]+' · omit '+labels[ghostDim()];
 $('pairRead').innerHTML='<small>'+group+' <br>Site / entry '+[A.a,A.b].map(k=>S[k].idx+'/'+S[k].entry).join(' → ')+'</small><div><strong>Difference '+f5(d)+' Å</strong> <b>#'+pos+(pos>A.k?' · outside top '+A.k:' / '+(n-1))+'</b></div><span>'+note+'</span>';
 $('printedSelection').innerHTML='<h3>Selected comparison · '+A.a+' → '+A.b+'</h3><p>'+info+' · site difference '+f5(d)+' Å · rank '+pos+'. '+note+'.</p>'+tableSides();
 $('mini').innerHTML=t==='drop'?ghostReport():tableSides()+'<div class="rankMini">'+r.slice(0,3).map(([k,d],i)=>'<button data-best="'+k+'">'+(i+1)+' &nbsp; '+k+' &nbsp; '+f5(d)+' Å</button>').join('')+'</div>';
 listen('[data-best]',b=>choose({b:b.dataset.best,manual:true}));
 $('zooms').hidden=t==='drop';$('pathZoom').hidden=t==='drop';
 $('choices').hidden=true;
 if(t==='grid')drawGrid();
 if(t==='list')listRanks();
 if(t==='pair'){
 $('pairModel').hidden=!whole();
 $('matchMode').textContent=A.style==='surface'?'Cut to atoms':'Show folds';
 $('overlayBtn').textContent=A.overlay?'Separate':'Overlay';
 $('avail').textContent=whole()?'Shared scale. Asp → Ser horizontal, His above, using these very points. Projected markers can lie behind the surface. No whole-fold fit.':'Measured triangles only. No complete '+runs[A.run].toLowerCase()+' model here for '+[A.a,A.b].filter(k=>!MM[k+A.run]).join(' or ')+'. Asp → Ser horizontal, His above.';
 $('pairTool').classList.toggle('triOnly',!whole());
 $('twins').setAttribute('aria-label',A.a+' and '+A.b+' · '+runs[A.run]+' predicted structures. Drag or use arrow keys.');
 $('pairTool').querySelector('.twinTitles').innerHTML=[A.a,A.b].map(k=>'<span>'+k+' · '+S[k].n+' aa</span>').join('');
 triangles()
 }
 if(t==='drop'){$('ghostBar').hidden=false;$('ghostBar').innerHTML=['XY','XZ','YZ'].map(p=>'<button data-plane="'+p+'" aria-pressed="'+(p===A.proj)+'">'+p+'</button>').join('')+'<button id="recompute">'+(A.ghost?'Hide alternative':'Omit one length')+'</button><button id="ghostMore">Why?</button>';
 listen('[data-plane]',b=>projectMode(b.dataset.plane));$('recompute').onclick=()=>choose({ghost:!A.ghost});$('ghostMore').onclick=()=>{$('moreBody').innerHTML='<h3>What the camera lost</h3>'+ghostReport()+'<p>The dotted edge uses the root mean square over two retained sides. The solid edge uses all three, whichever way you turn the camera. Measured lengths in Å below.</p><table><tr><th>ID</th><th>H–D</th><th>H–S</th><th>D–S</th></tr>'+[...new Set([A.a,neighbors(A.a)[0],neighbors(A.a,0,l,ghostDim())[0]])].map(k=>siteRow(k)).join('')+'</table>';$('more').showModal()}}
 else $('ghostBar').hidden=true;
 if(typeof route!=='undefined'){drawPlot();track();invalidate()}
}
const field=$('field'),origin=[3.6,4.8,4.8],norm=p=>Math.hypot(...p),bounds=p=>[0,1].map(j=>{let q=p.map(x=>x[j]);return [Math.min(...q),Math.max(...q)]});
const projectAt=(p,M=A.view)=>{let [x,y,z]=apply(M,sub(p,origin));return [x,-y,z]};
function fieldLayout(w,h){
 let mob=w<520,l=ids(),raw=l.map(k=>projectAt(vec(k))),pool=l.flatMap(k=>S[k].v.filter(Boolean).map(v=>projectAt(v))),cluster=l.filter(k=>S[k].entry===387).flatMap(k=>S[k].v.filter(Boolean).map(v=>projectAt(v)));
 if([2,3].includes(guide)){pool=allIds.flatMap(k=>S[k].v.filter(Boolean).map(v=>projectAt(v)));cluster=allIds.filter(k=>S[k].entry===387).flatMap(k=>S[k].v.filter(Boolean).map(v=>projectAt(v)))}
 let col=mob?w*.245:w*.255,outer=[12,28,col-24,Math.max(52,h-(mob?142:157))],inner=[col+12,24,w-col-23,h-56];
 function frame(p,box,near=false){
 let bb=bounds(p),[x,y,u,v]=box,mid=bb.map(([a,b])=>(a+b)/2),size=bb.map(([a,b])=>b-a);
 let s=Math.min((u-(mob?9:38))/Math.max(.01,size[0]),(v-(mob?16:40))/Math.max(.01,size[1]));
 if(near){mid=projectAt(vec(A.a));s=Math.min(u,v)/.45;
 if(guide===4||guide===5){let left=[H,'Q9D6X6','Q03424'].flatMap(k=>[0,2].map(r=>projectAt(vec(k,r))));mid=bounds(left).map(a=>(a[0]+a[1])/2);s=Math.min(u,v)/.18}
 }
 let at=q=>[x+u/2+(q[0]-mid[0])*s,y+v/2+(q[1]-mid[1])*s,q[2]],inside=p=>p[0]>x+4&&p[0]<x+u-4&&p[1]>y+4&&p[1]<y+v-4;
 return {s,at,inside,box,mid}
 }
 let full=frame(pool,outer),lens=frame(A.zoom===0?pool:cluster,inner,A.zoom===2);
 return {l,raw,full,lens,col,mob}
}
function reg(c,p,r=10){
 dotAt(c,p,r,'ember',true);for(let a of [1,-1]){seg(c,[p[0]+a*(r-2),p[1]],[p[0]+a*(r+5),p[1]],'ember',1.5);seg(c,[p[0],p[1]+a*(r-2)],[p[0],p[1]+a*(r+5)],'ember',1.5)}
}
function drawPlot(){
 if($('scopeTool').hidden||missing().length||!field.clientWidth)return;
 let [c,w,h]=prepare('field'),{l,raw,full,lens,col,mob}=fieldLayout(w,h),hot=A.a,b=A.b,near=edges(),outs=[hot,b].filter(k=>!lens.inside(lens.at(projectAt(vec(k))))),g=A.tab==='drop'&&A.ghost?neighbors(hot,0,l,ghostDim())[0]:null;
 points=[];strokes=[];let small=mob?10:12;
 seg(c,[col,0],[col,h],'dark');
 textAt(c,mob?'ALL '+l.length:'ALL '+l.length+'   /   Å',col/2,12,'ice','center',small);
 let count=l.filter((_,i)=>lens.inside(lens.at(raw[i]))).length;
 textAt(c,(A.zoom?count+'/'+l.length+' IN LENS'+('   ×'+(lens.s/full.s).toFixed(1)):'FULL FIELD')+(outs.length?' · '+outs.join(' + ')+' in overview':''),col+9,12,'ice','left',small);
 let [x,y,u,v]=lens.box,[a,f,m,n]=full.box;
 let top=full.at(lens.mid),r=full.s/lens.s,lo=Math.max(a,top[0]-u*r/2),hi=Math.min(a+m,top[0]+u*r/2),t=Math.max(f,top[1]-v*r/2),end=Math.min(f+n,top[1]+v*r/2);
 if(A.zoom&&hi>lo&&end>t){
 c.strokeStyle=tint('steel');c.strokeRect(lo,t,hi-lo,end-t);
 for(let [p,q] of [[[hi,t],[x,y]],[[hi,end],[x,y+v]]])seg(c,p,q,'steel',1,[2,4])
 }
 let ghostLine=g&&g!==near[0],isOutside=!near.includes(b),order=[...near,...(isOutside?[b]:[])];
 for(let pane of [full,lens]){
 let mini=pane===full,[xx,yy,uu,vv]=pane.box,at=k=>pane.at(raw[l.indexOf(k)]),pa=at(hot);
 c.save();c.beginPath();c.rect(xx,yy,uu,vv);c.clip();
 if(!mini){
 let gridStep=pane.s*([.5,.1,.05][A.zoom]);
 if(gridStep>7){
 c.globalAlpha=.5;
 for(let axis=0;axis<2;axis++){
 let o=pane.at([0,0,0])[axis],start=[x,y][axis],span=[u,v][axis];
 for(let t=start+((o-start)%gridStep);t<start+span;t+=gridStep){
 let p=axis?[x,t]:[t,y],q=axis?[x+u,t]:[t,y+v];seg(c,p,q,'thin',.9)
 }}
 c.globalAlpha=1}
 if(A.proj==='3D'){
 let floor=[4,5].includes(guide)?Math.min(...data.common.flatMap(k=>[vec(k,0)[2],vec(k,2)[2]])):Math.min(...l.map(k=>vec(k)[2]));
 for(let k of l){let p=at(k),q=pane.at(projectAt([vec(k)[0],vec(k)[1],floor]));c.globalAlpha=.68;seg(c,p,q,'dark',.85,[2,4]);c.globalAlpha=1}
 }
 }
 if([2,3].includes(guide)&&!mini){
 for(let a of ['C1JE15','P15638']){
 let b=neighbors(a,0,l)[0];seg(c,at(a),at(b),'ice',2.4);
 dotAt(c,at(a),8,'ice',true);
 }}
 for(let k of order){
 let p=at(k);
 if(!pane.inside(p)||!pane.inside(pa))continue;
 let dash=k===b&&isOutside?[9,5]:[];
 seg(c,pa,p,k===b?'ember':k===near[0]?'ivory':'gray',k===b?2:1.4,dash);strokes.push({a:pa,b:p,id:k,mini})
 }
 if(ghostLine&&pane.inside(pa)&&pane.inside(at(g))){
 seg(c,pa,at(g),'ground',4);seg(c,pa,at(g),'ice',2.3,[2,4]);if(order.includes(g))seg(c,pa,at(g),'ivory',.7)
 }
 let sorted=l.slice().sort((a,b)=>at(a)[2]-at(b)[2]);
 for(let k of sorted){
 let p=at(k);if(!pane.inside(p))continue;
 if(mini&&k==='Q6IE06')textAt(c,mob?'763':'Q6IE06 · 763',Math.min(xx+uu-(mob?10:43),Math.max(xx+(mob?10:43),p[0])),p[1]+(p[1]+23>yy+vv?-16:16),'gray','center',11);let selected=k===hot||k===b,rad=mini?2.5:mob?4:5,ink=selected?'ember':near.includes(k)?'ivory':'ice';
 if(S[k].entry===763){c.save();c.translate(p[0],p[1]);c.rotate(Math.PI/4);c.strokeStyle=tint(ink);c.lineWidth=1.7;c.strokeRect(-rad,-rad,2*rad,2*rad);c.restore()}else dotAt(c,p,rad,ink);
 if(!mini)dotAt(c,[p[0]-1,p[1]-1],1.2,'ivory');
 points.push({k,p,mini})
 }
 for(let k of [b,hot])if(pane.inside(at(k)))k===hot?reg(c,at(k),mini?6:10):dotAt(c,at(k),mini?5:8,'ember',true);
 if(g&&pane.inside(at(g)))dotAt(c,at(g),mini?7:12,'ice',true);
 if(!mini){
 let occupied=[],pool=points.filter(q=>!q.mini);
 for(let k of new Set(guide===4||guide===5?[H,'Q9D6X6','Q03424']:[...([2,3].includes(guide)?['C1JE15','P15638',...(guide===2?['C1IBY0']:['Q6AXZ6','P12546'])]:[]),hot,b,g,'Q6IE06',near[0],...near,...(mob?[]:l.slice(0,3))])){
 if(!k||!l.includes(k)||!pane.inside(at(k)))continue;
 let [xx1,yy1]=at(k),ink=k===hot||k===b?'ember':k===g?'ice':'light',found=false;
 let L=mob?44:60;
 for(let d of [24,46,70,100,136,172,202]){for(let side of [xx1>x+u/2?-1:1,xx1>x+u/2?1:-1])for(let dy of [-1,1,0]){
 let tx=xx1+side*(L/2+d*.75),ty=yy1+dy*d;
 if(found||tx-L/2<x||tx+L/2>x+u||ty<y+12||ty>y+v-12||occupied.some(([a,b])=>Math.abs(a-tx)<L+8&&Math.abs(b-ty)<22)||pool.some(q=>Math.abs(q.p[0]-tx)<L/2+8&&Math.abs(q.p[1]-ty)<16))continue;
 seg(c,[xx1+side*6,yy1+dy*5],[tx-side*(L/2),ty],ink,.8);
 c.fillStyle=tint('ground');c.fillRect(tx-L/2,ty-8,L,16);textAt(c,k,tx,ty,ink,'center',small);
 occupied.push([tx,ty]);found=true
 }if(found)break}
 }
 }
 c.restore();
 let inc=[2,1,.5,.2,.1,.05,.02].find(d=>d*pane.s<Math.min(uu*.78,78))||.01,base=h-9;
 seg(c,[xx,base],[xx+inc*pane.s,base],'ivory',2);
 textAt(c,inc+' Å',xx,base-11,'light','left',small)
 }
 let M=A.view,center=[col/2,h-(mob?73:80)];for(let [i,k] of seqOf.entries()){
 let off=[M[0][i],-M[1][i]];if(norm(off)<.03)continue;
 let dir=unit(off),radius=(mob?18:25),p=add(center,mul(off,radius)),q=add(center,mul(dir,(i===2?radius+14:radius+4)));seg(c,center,p,'ice',1.3);textAt(c,k,...q,'ivory','center',small)
 }
 if(mob)textAt(c,A.proj,col/2,h-38,'gray','center',10);let desc=A.tab==='drop'?A.proj+(A.ghost?' · '+measures.proj[2-ghostDim()].n+'/27 change':' · 3 sides'):A.k+' nearest · Å';
 textAt(c,desc,x+u*.48,h-12,'gray','center',small);
 field.setAttribute('aria-label',A.a+' to '+A.b+' · '+f5(delta(hot,b))+' Å. '+desc+'. Arrows rotate in 3D. Choose through Ranks or Matrix.');
}
function dseg(p,a,b){let v=sub(b,a).slice(0,2),z=sub(p,a);return norm(sub(z,mul(v,cap(dot(z,v)/(dot(v,v)||1)))))}
function decide(p){
 if(guide>=0)guided(-1);
 let choices=points.filter(t=>norm(sub(p,t.p))<(t.mini?7:11)).sort((a,b)=>norm(sub(p,a.p))-norm(sub(p,b.p)));
 if(choices.length===1)return refocus(choices[0].k);
 let near=choices.length?[]:strokes.filter(t=>dseg(p,t.a,t.b)<6).sort((a,b)=>dseg(p,a.a,a.b)-dseg(p,b.a,b.b));
 if(near.length===1)return choose({b:near[0].id,manual:true,tab:'pair'});
 if(!near.length&&!choices.length){$('choices').hidden=true;return}
 $('choices').hidden=false;
 $('choices').style.left=p[0]<field.clientWidth/2?'auto':'0';
 $('choices').style.right=p[0]<field.clientWidth/2?'0':'auto';
 $('choices').innerHTML='<b>Choose '+(near.length?'a line':'a site')+'</b>'+[...new Set(near.length?near.map(t=>t.id):choices.map(t=>t.k))].map(k=>'<button data-hit="'+k+'">'+k+'</button>').join('')+'<button id="cancelHits">Close</button>';
 listen('[data-hit]',b=>near.length?choose({b:b.dataset.hit,manual:true,tab:'pair'}):refocus(b.dataset.hit));$('cancelHits').onclick=()=>$('choices').hidden=true
}
function refocus(k){if(guide>=0)guided(-1);seenAtlas=true;if(k===A.b&&A.manual)choose({a:k,b:A.a});else choose({a:k})}
field.onpointerdown=e=>{plotDrag=[e.clientX,e.clientY,A.view,false];field.setPointerCapture(e.pointerId)};
field.onpointermove=e=>{
 if(!plotDrag)return;
 let [x,y,M]=plotDrag,u=e.clientX-x,v=e.clientY-y;if(Math.hypot(u,v)<5)return;plotDrag[3]=true;
 if(!A.lock&&A.proj==='3D'){A.view=mat(rot(u*.009,v*.009),M);drawPlot()}
};
field.onpointercancel=()=>plotDrag=null;
field.onpointerup=e=>{let p=field.getBoundingClientRect();if(plotDrag&&!plotDrag[3])decide([e.clientX-p.x,e.clientY-p.y]);plotDrag=null};
field.onkeydown=e=>{if(!e.key.startsWith('Arrow')||A.lock||A.proj!=='3D')return;e.preventDefault();A.view=mat(rot(.14*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),.14*((e.key==='ArrowUp')-(e.key==='ArrowDown'))),A.view);drawPlot()};
function projectMode(p){choose({proj:p,view:flat[p]||home})}
function triangles(){
 let [c,w,h]=prepare('triangles');if(!w||!h||missing().length)return;
 // Align Asp with the origin and Ser with the positive axis. An obtuse angle
 // at Asp puts His left of that origin. Fit both signed extents to the canvas.
 const shapes=[A.a,A.b].map(k=>{
  const [x,y,z]=vec(k),dx=(x*x+z*z-y*y)/(2*z),rise=Math.sqrt(Math.max(0,x*x-dx*dx));
  return {dx,z,rise,lo:Math.min(0,dx),hi:Math.max(z,dx)}
 });
 const lo=Math.min(...shapes.map(t=>t.lo)),hi=Math.max(...shapes.map(t=>t.hi));
 const height=Math.max(...shapes.map(t=>t.rise)),span=A.overlay?hi-lo:Math.max(...shapes.map(t=>t.hi-t.lo));
 const top=22,bottom=whole()?24:42,space=Math.max(1,h-top-bottom);
 const scale=Math.min((w/(A.overlay?1:2)-48)/span,space/height),base=top+(space+height*scale)/2;
 const outlines=shapes.map((t,j)=>{
  const origin=A.overlay?(w-(hi+lo)*scale)/2:w*(.25+j*.5)-(t.hi+t.lo)*scale/2;
  return [[origin+t.dx*scale,base-t.rise*scale],[origin,base],[origin+t.z*scale,base]]
 });
 for(const [j,p] of outlines.entries()){
  const ink=j?'ice':'ember';
  for(const [a,b] of pairs)seg(c,p[a],p[b],ink,1.65,j?[4,3]:[]);
  p.forEach((v,i)=>{
   dotAt(c,v,j?5:3,ink,j===1);
   if(!A.overlay||!j||Math.abs(v[0]-outlines[0][i][0])>24)textAt(c,'HDS'[i],v[0],v[1]+(i?14:-14),ink,'center')
  })
 }
 textAt(c,'1 Å',8,h-13,'gray','left',10);seg(c,[8,h-3],[8+scale,h-3],'ivory',1.5)
}
function turnIntoPoint(c,p,w,h,t){
 let v=vec(A.a),u=cap((t-.1)/.32),m=cap((t-.67)/.27),R=rot(-.65,.54,.05),ctr=mul(v,.5),s=Math.min(w,h)/11,layout=fieldLayout(w,h),end=layout.lens,late=q=>end.at(projectAt(q)),at=q=>{let [x,y]=apply(R,sub(q,ctr));let base=late(v),dest=late(q);return lerp([w*.5+s*x,h*.52-s*y],lerp(base,dest,.008),m)},start=at([0,0,0]),q=at(v);
 c.globalAlpha=cap(1-(t-.82)*6);
 if(!MM[A.a+A.run]){
 let [X,Y,Z]=v,dx=(X*X+Z*Z-Y*Y)/(2*Z),l=w/2-Z*s/2;
 p=[[l+s*dx,h*.6-s*Math.sqrt(X*X-dx*dx)],[l,h*.6],[l+Z*s,h*.6]]
 }
 for(let i=0;i<3;i++){
 let [j,k]=pairs[i],z=[0,0,0];z[i]=v[i];
 if(u>=.8){
 let corners=[[0,0],[1,0],[1,1],[0,1]].map(f=>{let a=0;return at(v.map((x,d)=>i===d?x:x*f[a++]))});
 c.save();c.beginPath();for(let a of corners)c.lineTo(...a);c.closePath();c.globalAlpha*=.13;c.fillStyle=tint(i===2?'ember':'ice');c.fill();c.restore();
 for(let n=0;n<4;n++)seg(c,corners[n],corners[(n+1)%4],'steel')
 }
 seg(c,lerp(p[j].slice(0,2),start,u),lerp(p[k].slice(0,2),at(z),u),'ember',2);
 if(u>.96&&m<.2){let [x,y]=at(z);textAt(c,seqOf[i],x,y-12,'ivory')}
 textAt(c,seqOf[i]+'  '+labels[i]+'  '+fmt(v[i])+' Å',12,38+i*18,'light','left',w<420?11:13)
 }
 textAt(c,A.a+'  /  '+(t<.23?(MM[A.a+A.run]?'ATOM CENTERS':'TRIANGLE ONLY'):t<.6?'THREE RULERS':'ONE SITE'),12,14,'ember','left');
 if(t>.42&&q[0]>0&&q[0]<w&&q[1]>0&&q[1]<h)reg(c,q);c.globalAlpha=1
}
function scaleSlide(v){
 passage=v;$('transform').value=Math.round(v*100);
 let show=v<.98&&!$('scopeTool').hidden;
 $('transform').setAttribute('aria-valuetext',v<.12?'Selected atoms':v<.45?'Three measured lengths':v<.8?'One point':'Site field');
 all('[data-pull]').forEach(b=>act(b,Math.abs(v-Number(b.dataset.pull))<.001));
 if(guide<0&&A.tab==='field'&&!missing().length)$('hint').textContent=show?(A.a+' · '+(v<.12?(MM[A.a+A.run]?'Selected atoms':'Measured triangle'):v<.45?'Lengths to axes':'One point')+' · Å'):'Dot = site · solid line = closest by three lengths';
 
 $('turn').hidden=!show;$('turn').style.opacity=cap((.98-v)*9);field.style.opacity=cap((v-.80)*5);
 if(show){activate($('turn'));invalidate()}else drawPlot()
}
function land(){manualTurn=true;scaleSlide(1);$('choices').hidden=true}
function atlasJump(){
 if(route==='short'||(route==='paper'&&saved?.route==='short'))document.body.classList.add('visitAtlas');
 closeDialogs();if(route==='paper'){route=saved?.route||'full';updateMode()}
 let r=$('pass').getBoundingClientRect(),head=document.querySelector('header').offsetHeight;scrollBy(0,r.top+Math.max(0,r.height-$('desk').offsetHeight)-head);
 land();refreshAtlas();track()
}
function scenario(i){
 seenAtlas=true;
 if(i===0)choose({...defaults(),zoom:0});
 if(i===1)choose({...defaults(),zoom:1,manual:true,cohort:'cross'});
 if(i===2)choose({...defaults(),zoom:1,manual:true,run:2,cohort:'cross'});
 if(i===3)choose({...defaults(),tab:'drop',a:'C1JE15',manual:false,proj:'YZ',view:flat.YZ,zoom:2,k:1,ghost:true});
 if(i===4)choose({...defaults(),tab:'pair',zoom:1,manual:true});
 land()
}
listen('[data-tab]',b=>{let t=b.dataset.tab;land();if(t==='drop'){if(A.cohort!=='all'||A.run!==0){$('moreBody').innerHTML='<h3>Change population?</h3><p>This test uses all 27 reference sites. Both accessions stay selected if pinned.</p><button id="allowShift">Use all reference sites</button>';$('more').showModal();$('allowShift').onclick=()=>{$('more').close();choose({run:0,cohort:'all',tab:t,proj:'YZ',view:flat.YZ,ghost:true,zoom:2})}}else choose({tab:t,proj:'YZ',view:flat.YZ,ghost:true,zoom:2})}else choose({tab:t})});
listen('[data-r]',b=>{land();choose({run:+b.dataset.r})});listen('[data-z]',b=>{land();choose({zoom:+b.dataset.z})});
$('one').onchange=e=>{land();refocus(e.target.value)};$('two').onchange=e=>{land();choose({b:e.target.value,manual:true})};
$('pop').onchange=e=>{land();choose({cohort:e.target.value})};$('kk').onchange=e=>choose({k:+e.target.value});
$('pin').onclick=()=>choose({manual:true});$('follow').onclick=()=>choose({},true);
$('fix').onclick=()=>choose({lock:!A.lock});$('plane').onchange=e=>{land();projectMode(e.target.value)};
$('homeCam').onclick=()=>choose({view:home,proj:'3D',lock:false,zoom:0});
$('matchMode').onclick=()=>{resetView();choose({style:A.style==='surface'?'cut':'surface'})};
$('overlayBtn').onclick=()=>choose({overlay:!A.overlay});
$('rules').onclick=()=>inspectPair(true);$('readMore').onclick=()=>inspectPair();
$('undo').onclick=()=>{land();choose(backup||defaults())};$('newChoice').onclick=()=>choose({a:H,manual:false});
$('fresh').onclick=()=>{guided(-1);twinPose=null;resetView();choose(defaults());atlasJump()};
$('demo').onclick=()=>guided(0);$('advance').onclick=()=>guided(guide===7?-1:guide+1);$('dismiss').onclick=()=>guided(-1);
$('trick').onclick=()=>{guided(-1);scenario(3);atlasJump()};$('race').onclick=()=>{guided(-1);scenario(1);atlasJump()};
function stability(){
 let ranks=data.common.map(k=>runs.map((_,r)=>neighbors(k,r,data.common)[0])), rows=runs.map((_,r)=>nrank(H,r,data.common));
 $('rankLead').textContent='P00776 · matched 26 only · Å';
 $('rank').innerHTML=rows.map((q,r)=>'<button data-example="'+r+'" class="rank" aria-label="'+runs[r]+', nearest '+q[0][0]+', site difference '+f5(q[0][1])+' ångströms, gap to second '+f5(q[1][1]-q[0][1])+' ångströms. Open the 26 matched controls."><span>'+['Reference','Earlier','Pilot'][r]+'</span><span data-rank8="Nearest">'+q[0][0]+'</span><span data-rank8="Diff. Å">'+f5(q[0][1])+'</span><span data-rank8="Gap Å">'+f5(q[1][1]-q[0][1])+'</span></button>').join('');
 listen('[data-example]',b=>{guided(-1);choose({...defaults(),run:+b.dataset.example,cohort:'cross',zoom:1});atlasJump()});
 $('persistRows').innerHTML=['Earlier','Pilot','Both'].map((s,i)=>{let h=ranks.map(q=>i===2?q.every(x=>x===q[0]):q[i+1]===q[0]);return '<div class="persist">'+s+'<div>'+h.map((x,i)=>'<i title="'+data.common[i]+'" class="'+(x?'held':'')+'"></i>').join('')+'</div>'+h.filter(Boolean).length+' / 26</div>'}).join('')+'<small>Long marks retain the reference nearest, short ones change. One mark per matched accession in order.</small>'
}
