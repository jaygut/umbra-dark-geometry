let curveFrame=0,memberIV=0,hasEight=false,alignN=20,extent=200,briefRun=0;
const nearestIV=['Q9D6X6','Q03424'];
function clusterIV(){
 let n=hasEight?8:9;
 all('[data-member]').forEach((e,j)=>{act(e,j===memberIV);e.classList.toggle('hasPf',j>=n);e.setAttribute('aria-label','Member '+(j+1)+(j>=n?' with a Pfam accession':' without an accession')+'. Select as representative')});
 $('ruleIV').innerHTML='<strong>'+n+' of 10 · '+n*10+'%</strong><div>'+(n===9?'This cluster qualifies.':'This cluster falls below 90%.')+' Representative '+(memberIV+1)+(memberIV>=n?' has an accession.':' has no accession.')+' Changing the representative leaves the fraction unchanged.</div>';
 $('pickIV').textContent=memberIV===9?'Choose member 1':'Choose member 10';$('pfIV').textContent=hasEight?'Return to nine without a match':'Give one more a match'
}
function alignIV(n=alignN){
 let prior=alignN;alignN=n;
 let o=$('offsetIV');o.max=200-n;o.disabled=n===200;let start=+o.value;
 listenState('[data-len]',n,'len');
 all('.trackIV').forEach((e,i)=>{let size=i?extent:200;e.style.width=100*size/extent+'%';e.firstElementChild.style.width=100*n/size+'%';e.firstElementChild.style.left=100*start/size+'%';e.setAttribute('aria-label','Aligned positions '+(start+1)+' to '+(start+n)+' of '+size)});
 $('lenB').textContent=extent;$('flankIV').textContent=extent===400?'Return B to 200 positions':'Extend chain B to 400';
 let bits=[],matches=0;
 for(let g=0;g<n/20;g++){
 let indices=Array.from({length:20},(_,i)=>i).sort((a,b)=>Math.cos((g*20+a+9)**2)-Math.cos((g*20+b+9)**2)).slice(0,5);
 bits.push('<div>'+Array.from({length:20},(_,j)=>'<i class="'+(indices.includes(j)?'sameIV':'')+'"></i>').join('')+'</div>');matches+=indices.length}
 $('columnsIV').innerHTML=bits.join('');$('boundsIV').textContent='Window '+(start+1)+'–'+(start+n)+' · both chains';
 $('factsIV').innerHTML='<b>'+matches+' / '+n+' identical · 25%</b><span>Coverage A &nbsp; '+n+'/200 · '+(n/2)+'%</span><span>Coverage B &nbsp; '+n+'/'+extent+' · '+(100*n/extent)+'%</span>';
 let p=480*Math.pow(n,-.32*(1+Math.exp(-n/1000)));
 function optical(l){$('cursorR').setAttribute('transform','translate('+(54+2.78*(l-20))+',0)');$('histR').setAttribute('cy',269-2.9*480*Math.pow(l,-.32*(1+Math.exp(-l/1000))))}
 cancelAnimationFrame(curveFrame);let started=performance.now();
 if(paused||prior===n)optical(n);else{
 function sweep(t){let u=cap((t-started)/310);optical(mix(prior,n,u*u*(3-2*u)));if(u<1)curveFrame=requestAnimationFrame(sweep)}
 curveFrame=requestAnimationFrame(sweep)}
 $('captionIV').innerHTML='<b>Rost’s reference at '+n+' positions · '+p.toFixed(2)+'%</b><br>'+(extent===400?'Adding flanks to B halves its coverage. The aligned length and reference stay the same.':n===20?'Only five columns match. Extend the alignment to compare more positions at the same identity.':n===100?'Twenty-five columns match. The historical reference now lies close to 25%. It cannot determine whether these structures are alike.':'Fifty columns match. The reference has fallen below 25%. This comparison alone cannot establish homology or activity.')
}
function listenState(s,v,k){all(s).forEach(b=>act(b,+b.dataset[k]===v))}
function briefing(r){
 briefRun=r;listenState('[data-repeat]',r,'repeat');
 $('sticksIV').innerHTML=nearestIV.map(k=>{let d=delta(H,k,r);return '<div><b>'+k+'</b><div><i style="width:'+100*d/.07+'%"></i></div><span>'+f5(d)+' Å</span></div>'}).join('');
 $('rankIV').textContent=neighbors(H,r,data.common)[0]+' is closest to P00776. '+(r?'The original pair now ranks second.':'Only '+f5(delta(H,nearestIV[1],0)-delta(H,nearestIV[0],0))+' Å separates the two comparisons.')
}
function initIV(){
 listen('[data-member]',(el,j)=>{memberIV=j;clusterIV()});$('pickIV').onclick=()=>{memberIV=memberIV===9?0:9;clusterIV()};$('pfIV').onclick=()=>{hasEight=!hasEight;clusterIV()};clusterIV();
 $('lamp').oninput=e=>{holdCut=+e.target.value/100;track()};
 listen('[data-len]',b=>alignIV(+b.dataset.len));$('offsetIV').oninput=()=>alignIV();$('flankIV').onclick=()=>{extent=600-extent;alignIV()};alignIV();
 listen('[data-repeat]',e=>briefing(+e.dataset.repeat));briefing(0);
 $('continueIV').onclick=()=>{guided(briefRun?5:4);atlasJump()};
 $('backIV').onclick=()=>guided(Math.max(0,guide-1));
 $('groupGo').onclick=()=>{guided(-1);jump('selection')};
 $('backField').onclick=()=>{guided(-1);choose({tab:'field'});atlasJump()};
 $('selection').querySelector('.tag').insertAdjacentHTML('afterend','<button class="screen" id="backTopIV">← Return to the selected pair</button>');
 $('backTopIV').onclick=()=>$('backField').click();
 $('evidence').addEventListener('click',()=>{let k={opening:'origin',origin:'origin',twilight:'twilight',hinge:'atlas',mirror:'extra',change:'extra',shifts:'extra',selection:'extra',return:'origin'}[current];if(k&&route!=='paper')evidence(k)})
}
function guided(i){
 cancelAnimationFrame(travelFrame);if(guide>=0&&i<0)A.lock=false;seenAtlas=true;guide=i;let on=i>=0,flip=i===4||i===5,scope=i===3||flip;
 $('desk').classList.toggle('guiding',on);$('desk').dataset.guide=i;$('gline').hidden=!on;
 $('field').tabIndex=on?-1:0;
 $('headIV').textContent=on?'Fig. 3 / '+(flip?'Same 26 controls':i===3?'26 controls':'Known controls')+' · '+(i+1)+'/8':'Control sites · 26 of 27 have Trypsin hits';
 if(!on){$('guidedRead').innerHTML='';land();refreshAtlas();redraw();return}
 $('backIV').disabled=!i;
 $('gwords').textContent=[
 'Three lengths locate site 24 of P00776. Each axis measures one side in Å.',
 'The corresponding atoms form a similar triangle in Q9D6X6. The site difference is '+f5(delta(H,'Q9D6X6',0))+' Å.',
 'All 27 reference sites are controls. Of these, 26 have Trypsin hits. C1IBY0 joined the pilot later.',
 'Removing C1IBY0 alone changes two nearest neighbors. All reference coordinates stay fixed.',
 'Reference · Q9D6X6 is closer to P00776 by only 0.00581 Å. Keep this pair pinned.',
 'Pilot · Q03424 is now closer to P00776. The near tie reverses across predictions.',
 'Back to all 27 reference sites. Focus on C1JE15. Turning the camera to YZ changes no computed neighbor.',
 'With the same YZ view, omit His–Asp from a second calculation. Eight of 27 nearest neighbors change.'
 ][i];
 $('advance').textContent=['Compare','All 27','Set aside one','Inspect pair','Pilot repeat','Restore 27','Omit a side','Explore'][i];
 let config={...defaults(),manual:true,cohort:scope?'cross':'all',tab:i===1?'pair':'field',style:'cut',run:i===5?2:0,zoom:flip?2:1,k:flip?1:3,lock:true};
 if(i>=6)Object.assign(config,{a:'C1JE15',b:'C1IBY0',tab:'drop',view:flat.YZ,proj:'YZ',k:1,zoom:2,ghost:i===7});
 let loss=data.common.filter(k=>neighbors(k,0,allIds)[0]!==neighbors(k,0,data.common)[0]).sort();
 const exclusion=loss.map(a=>{let b=neighbors(a,0,allIds)[0],c=neighbors(a,0,data.common)[0];return '<div><b>'+a+'</b>　'+b+' '+f5(delta(a,b,0))+' → '+c+' '+f5(delta(a,c,0))+' Å</div>'}).join('');
 let paired='<div class="pinIV" aria-label="Site differences in angstroms">'+nearestIV.map(k=>'<div><b>'+k+'</b> '+f5(delta(H,k,config.run))+' Å</div>').join('')+'</div><button id="toggleIV">'+(i===4?'Compare pilot':'Compare reference')+'</button>';
 $('guidedRead').innerHTML=flip?paired:i===0?'One point for one site. Its three distances alone cannot establish activity.':i===2?'Blue rings · two sites nearest C1IBY0. Diamond · different template (763).':i===3?'<div class="lostIV">'+exclusion+'</div>':i===6?'Closest by all three lengths · C1IBY0 at 0.06371 Å':i===7?'Three lengths → C1IBY0　/　Two lengths → Q3UKY7':'';
 if(flip)$('toggleIV').onclick=()=>{guided(i===4?5:4);$('toggleIV').focus({preventScroll:true})};
 choose(config);land();if(i===0){resetView();stepV(0,false)};
 if(i===1)$('guidedRead').innerHTML=tableSides();
 redraw()
}

