let holdCut=null,seenAtlas=false,groupBy=0,mirrorState=2,wideShift=false;
function syncMeasures(){
 let k=A.a,b=A.b,p=third.hits[k],r=third.shifts[k],family=third.hits;
 let labs=groupBy===0?['Trypsin','Pro_Al_protease']:groupBy===1?['Template 387','Template 763']:['Three predictions','Later addition'];
 function group(a){return +(groupBy===0?family[a].pfam!=='Trypsin':groupBy===1?S[a].entry!==387:!third.shifts[a])}
 $('families').innerHTML=labs.map((s,i)=>{
 let v=allIds.filter(a=>group(a)===i);
 return '<div><strong>'+s+' · '+v.length+'</strong><div class="familyDots">'+v.map(a=>'<button data-mark="'+a+'" aria-pressed="'+(a===k)+'" class="'+(a===b?'other':'')+'"><i class="'+(S[a].entry===763?'gem':'')+'"></i>'+a+'</button>').join('')+'</div></div>'}).join('');
 $('familyRead').innerHTML='<b>'+k+' · '+p.pfam+' · template '+S[k].entry+'</b> · '+(r?'all three predictions':'outside the original repeat set')+'. UniRef50 target '+p.target+' · '+p.identity+'% reported identity. Coverage is missing.<br>Ring = comparator '+b+' · circle = template 387 · diamond = 763. All 27 reference sites remain here irrespective of field filters.';
 listen('[data-mark]',el=>{let a=el.dataset.mark;choose({manual:true});refocus(a);document.querySelector('[data-mark="'+a+'"]').focus({preventScroll:true})});
 all('[data-family]').forEach((el,i)=>act(el,i===groupBy));
 all('[data-shift]').forEach(el=>act(el,el.dataset.shift===k));
 $('shiftRead').innerHTML=r?'<b>'+k+' · Site difference in Å</b><table><tr><th>Nearest · '+r.near+'</th><td>'+f5(r.d)+'</td></tr>'+r.rep.map((v,i)=>'<tr><th>'+runs[i+1]+'</th><td>'+f5(v)+(r.over[i]?' · exceeds':'')+'</td></tr>').join('')+'</table>':'C1IBY0 joined after the original comparison.';
 $('quickD').textContent=r?k+' · Å　│ '+f5(r.d)+'　● '+f5(r.rep[0])+'　◇ '+f5(r.rep[1]):'C1IBY0 · Outside original 26';
 $('showShift').textContent=r?'Locate '+k+' in Figure 3 ↑':'Return to Figure 3 ↑';
 all('#shifts tbody tr').forEach(row=>row.classList.toggle('selectedRow',row.cells[0].textContent===k));
}
function glass(){
 let [ctx,w,h]=prepare('glass');if(!w)return;
 let x=C.j-1,y=C.i-1,r=C.r,sz=Math.min(w,h)/9;
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
 let a=y+i,b=x+j;
 if(Math.max(a,b)>=297||Math.min(a,b)<0)continue;
 let delta=diffs[r][a][b]-diffs[0][a][b];
 ctx.fillStyle=tint(delta>0?'ivory':'blue');ctx.globalAlpha=cap(Math.abs(delta)/C.lim)**.61;
 let x1=Math.round((j+4)*sz),y1=Math.round((i+4)*sz);ctx.fillRect(x1,y1,Math.round((j+5)*sz)-x1,Math.round((i+5)*sz)-y1);ctx.globalAlpha=1
 }
 ctx.strokeStyle=tint('ember');ctx.lineWidth=2;ctx.strokeRect(4*sz,4*sz,sz,sz);
 $('glassText').textContent='9 × 9 · full map around '+C.i+' / '+C.j+' · '+(Math.max(x,y)<115?'I · before':Math.min(x,y)<115?'II · across':'III · within')+'. Arrows move one residue.';
}
function showMirror(n=mirrorState){
 mirrorState=n;
 let m=third.mirror.p,ex=unit(sub(m[2],m[1])),ez=unit(sub(m[3],m[4])),ey=cross(ex,ez),ctr=avg(m.slice(0,3)),t=+$('angle').value*Math.PI/180;
 let c=Math.cos(1.1),b=Math.sin(1.1);[ex,ey]=[sub(mul(ex,c),mul(ey,b)),add(mul(ex,b),mul(ey,c))];
 let u=sub(mul(ey,Math.sin(t)),mul(ez,Math.cos(t)));
 all('#mirrorWork svg').forEach((svg,j)=>{
 let ids=[0,1,2,j+3],v=ids.map(i=>{let p=sub(m[i],ctr);return [145+27*dot(p,ex),141+27*dot(p,u)]}),show=n>j;
 let points=v.slice(0,3).map(p=>p.join(',')).join(' ');
 svg.querySelector('polygon').setAttribute('points',points);
 all('path',svg).slice(0,6).forEach((e,i)=>{let [a,b]=[[0,1],[1,2],[2,0],[0,3],[1,3],[2,3]][i];e.setAttribute('d','M'+v[a].join(' ')+' L'+v[b].join(' '));e.style.visibility=i>=3&&!show?'hidden':'visible'});
 all('circle',svg).forEach((e,i)=>{let [x,y]=v[i],l=all('text',svg)[i];e.setAttribute('cx',x);e.setAttribute('cy',y);l.setAttribute('x',x+(i>1?31:-34));l.setAttribute('y',y+5);l.style.visibility=e.style.visibility=i===3&&!show?'hidden':'visible'});
 svg.nextElementSibling.style.visibility=show?'visible':'hidden';
 svg.previousElementSibling.textContent=show?(j?'Construction · reflected Gly′':'Model · site 25'):'Plane · site 24'
 });
 $('mirrorNote').textContent=['Histidine, aspartate and serine define the same plane in both views.','The model records Gly254 Cα on one side of the plane.','The volume changes sign when the point crosses the plane. The six distances agree.'][n];
 all('[data-reflect]').forEach((e,i)=>act(e,i===n))
}
function foldTo(n){
 n=+n;$('fold').value=n;
 let i=n<21?0:n<45?1:n<68?2:n<92?3:4;
 all('[data-fold]').forEach((el,j)=>act(el,i===j));
 $('hingeStage').dataset.phase=i;
 $('foldNote').textContent=['Read each strip from residue 1. The brackets run from histidine to aspartate.','Serine completes the triangle. The two predicted backbones follow the order shown above.','These surfaces enclose the same predicted atoms. Drag to rotate both.','Display cut · His CG, Asp OD1 and Ser OG. Dashed lines measure separation.','His–Asp differs by only '+fmt(Math.abs(vec(H,0)[0]-vec('Q9D6X6',0)[0]))+' Å. The site comparison also includes both distances to serine.'][i];
 if(activeSlot===$('duet')){camera=I;mag=1;invalidate()}else if($('duet').getBoundingClientRect().top>0&&$('duet').getBoundingClientRect().top<innerHeight)activate($('duet'))
}
function stripRead(){
 let i=$('whichAA').selectedIndex;
 $('letters').innerHTML=[H,'Q9D6X6'].map(k=>{let seq=MM[k+0].seq,p=S[k].pos[i];return '<div>'+k+' &nbsp; '+(p-7)+' … '+seq.slice(p-8,p-1)+'<b>'+seq[p-1]+'</b>'+seq.slice(p,p+7)+' … '+(p+7)+'</div>'}).join('')
}
function reflowShift(){
 let max=wideShift?Math.max(...Object.values(third.shifts).map(a=>Math.max(a.d,...a.rep)))*1.02:.15;
 all('[data-shift]').forEach(b=>{
 let x=third.shifts[b.dataset.shift];all('i',b).forEach((el,i)=>{let value=[x.d,...x.rep][i];el.style.left=100*Math.min(value/max,1)+'%';el.classList.toggle('beyond',value>max)})});
 $('sMid').textContent=(max/2).toFixed(3);
 all('[data-shift]').forEach(el=>{let v=third.shifts[el.dataset.shift];el.lastElementChild.textContent=v.d>max?'→ '+v.d.toFixed(3):''});
 $('sMax').textContent=wideShift?max.toFixed(3):'0.15';
 $('stretch').textContent=wideShift?'Enlarge to 0.15 Å':'Show full scale';
 $('sTail').textContent=wideShift?'Full range · one common linear scale':'→ Q6IE06 reference tick lies beyond 0.15 Å at '+f5(third.shifts.Q6IE06.d)+' Å.'
}
function setupThird(){
 $('openCut').onclick=()=>{holdCut=approach<.5?1:0;track()};
 $('fold').oninput=e=>foldTo(e.target.value);listen('[data-fold]',el=>foldTo(el.dataset.fold));foldTo(0);
 $('whichAA').onchange=stripRead;stripRead();
 $('toField').onclick=()=>{seenAtlas=true;guided(-1);scenario(1);choose({cohort:'all'});atlasJump();scaleSlide(0)};
 listen('[data-reflect]',el=>showMirror(+el.dataset.reflect));$('angle').oninput=()=>showMirror();$('mirrorHome').onclick=()=>{$('angle').value=23;showMirror(2)};showMirror();
 listen('[data-family]',(el,j)=>{groupBy=j;syncMeasures()});
 listen('[data-shift]',el=>refocus(el.dataset.shift));$('stretch').onclick=()=>{wideShift=!wideShift;reflowShift()};reflowShift();
 $('only387').onclick=()=>{guided(-1);choose({tab:'field',cohort:'fam'});atlasJump()};
 $('showShift').onclick=$('backField').onclick=()=>{guided(-1);choose({tab:'field'});atlasJump()};
 $('groupGo').onclick=()=>{guided(-1);jump('selection')};
 listen('[data-pull]',b=>{manualTurn=true;scaleSlide(+b.dataset.pull)});
 $('archive').ontoggle=()=>{redraw();track()};
}

let ribbon=null;
function connectChains(w,h){
 let s=$('threads'),stage=$('hingeStage').getBoundingClientRect(),r=$('duet').getBoundingClientRect();
 s.style.top='0';s.style.height=r.bottom-stage.top+'px';
 let [c]=prepare('threads');ribbon={c,stage,r}
}
function chainLeader(j,i,pt,offset,ink){
 let {c,stage,r}=ribbon,l=all('.chainScale')[j].getBoundingClientRect(),k=j?'Q9D6X6':H;
 let a=[l.left-stage.left+(S[k].pos[i]-.5)*l.width/S[k].n,l.bottom-stage.top],z=[pt[0]+offset,r.top-stage.top+pt[1]];
 let along=[a[0]+(i===1?25:0),r.top-stage.top+5];
 c.globalAlpha=.64;
 seg(c,z,along,ink,1,[2,4]);seg(c,along,a,ink,1,[2,4]);c.globalAlpha=1
}

