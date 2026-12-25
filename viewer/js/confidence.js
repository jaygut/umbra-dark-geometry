let gapMode=0,gapSweep=7167,gapLayout=[],gapFrame=0,gapPlayed=false,gapPct=1,gapActive=false;
const gapField=$('gField'),gapGroups=[gapData.R,gapData.E],gapPad=38;
function gapCounts(arr,t){
 let lo=0,hi=arr.length;
 while(lo<hi){let mid=(lo+hi)>>1;if(arr[mid][1]<t)lo=mid+1;else hi=mid}
 let end=lo;while(end<arr.length&&arr[end][1]===t)end++;
 return [lo,end-lo]
}
function packGap(all,x,size,maxH,y){
 let pitch=size;
 for(;;){
  let tracks=[],marks=[];
  for(let [key,q] of all){
   let a=x(q),k=tracks.findIndex(z=>a-z>=pitch);
   if(k<0)k=tracks.length;
   tracks[k]=a;
   let off=Math.ceil(k/2)*(k%2?-1:1);
   marks.push({key,q,x:a,y:y+off*pitch,r:pitch*.415,l:off})
  }
  if(pitch*(tracks.length+1)<maxH)return marks;
  pitch*=.945
 }
}
function drawGap(){
 if(!gapField.clientWidth)return;
 let [c,w,h]=prepare('gField'),a=gapPad,b=w-12,x=q=>a+(b-a)*q/10000,top=34,bottom=h-32,H=bottom-top;
 let s=w<510?10:12,cy=j=>top+H*(1-j);
 const active=chosen6(),highlight=(filter6||status7.pin)&&gapGroups[1].some(d=>d[0]===active.id)||(!filter6&&active.id===sample.id&&gapSweep===4495&&epochV===4);
 let focus=highlight?active.q:7447,focusName=highlight?active.id:E,absent=!highlight&&(filter6||status7.pin);
 for(let n=0;n<=4;n++){
  let t=x(n*2500);
  seg(c,[t,top],[t,bottom],'steel',1,[1,5]);
  textAt(c,['0','0.25','0.5','0.75','1'][n],t,h-12,'light','center',s)
 }
 seg(c,[a,bottom],[b,bottom],'gray',1);
 let ctr0=top+H*.157,ctr1=top+H*.661;
 if(gapMode){
  for(let n of [0,.5,1]){let y=cy(n);seg(c,[a,y],[b,y],'steel',1,[2,5]);textAt(c,100*n+'%',a-5,y,'light','right',s)}
 }else{
  seg(c,[a,cy(.685)],[b,cy(.685)],'dark');
  textAt(c,'Controls · 49',a,ctr0,'ice','left',s+1);
  textAt(c,['Environmental','Matched','Nominated'][filter6]+' · '+num(gapGroups[1].length),a,cy(.685)+11,'ivory','left',s+1)
 }
 for(let [z,ink,dash] of [[7000,'gray',[5,5]],[7167,'ice',[2,3]],...(absent?[]:[[focus,'ember',[1,2]]])])seg(c,[x(z),top-4],[x(z),bottom],ink,1,dash)
 const where=focus<5000?1:-1;
 if(!absent)seg(c,[x(focus),top-5],[x(focus)+9*where,15],'ember',1);
 let caption=(w<470?(highlight?active.id===sample.id?'Nominee':'Selected':'Opening'):focusName)+' · '+pc6(focus);
 if(!absent)textAt(c,caption,x(focus)+13*where,13,'ember',where>0?'left':'right',s);
 else textAt(c,'Selection outside this group',a,13,'gray','left',s);
 let pin=null;
 if(!gapMode){
  gapLayout=[packGap(gapData.R,x,Math.min(11,H*.04),H*.29,ctr0),packGap(gapGroups[1],x,Math.min(5,w*.0065),H*.54,ctr1)];
  gapLayout.forEach((arr,i)=>{
   c.fillStyle=tint(i?'ivory':'ice');
   for(let pt of arr){
    let {x:a,q,key,r,l}=pt,y=i?mix(ctr0,pt.y,gapPct):pt.y;
    c.globalAlpha=i?(.53+.43*(.5+.5*Math.cos(l*.21+q*.001)))*gapPct:1;
    c.beginPath();c.arc(a,y,r,0,Math.PI*2);c.fill();
    if(!i&&r>1.25){c.fillStyle=tint('ground');c.beginPath();c.arc(a,y,r*.42,0,2*Math.PI);c.fill();c.fillStyle=tint('ice')}
    if(!absent&&key===focusName)pin=[a,y];
   }
   c.globalAlpha=1
  })
 }else{
  gapGroups.forEach((arr,i)=>{
   c.setLineDash(i?[]:[6,2]);c.lineWidth=i?1.7:2;c.strokeStyle=tint(i?'ivory':'ice');c.beginPath();c.moveTo(a,bottom);
   for(let j=0;j<arr.length;j++){let q=arr[j][1];c.lineTo(x(q),cy(j/arr.length));c.lineTo(x(q),cy((j+1)/arr.length))}
   c.lineTo(b,top);c.stroke();c.setLineDash([]);
   let below=gapCounts(arr,gapSweep)[0];
   dotAt(c,[x(gapSweep),cy(below/arr.length)],4,i?'ivory':'ice',true);
  });
  if(!absent)pin=[x(focus),cy(gapCounts(gapGroups[1],focus)[0]/gapGroups[1].length)]
 }
 seg(c,[x(gapSweep),top-6],[x(gapSweep),bottom+3],'ivory',1.3);
 if(pin){dotAt(c,pin,6,'ember',true);dotAt(c,pin,3,'ember')}
 let p=x(gapSweep);c.fillStyle=tint('ivory');c.beginPath();c.moveTo(p-5,top-7);c.lineTo(p+5,top-7);c.lineTo(p,top+1);c.fill();
}
function updateGap(t=gapSweep){
 gapSweep=Math.max(0,Math.min(10000,Math.round(t)));act($('pinCase'),gapSweep===4495&&filter6===2&&chosen6().id===sample.id);
 $('gapToCase').hidden=chosen6().id!==sample.id||!(filter6||gapSweep===4495&&epochV===4);
 let v=(gapSweep/10000).toFixed(4),s=$('gLine');s.value=gapSweep;s.setAttribute('aria-valuetext',v+' chain-mean pLDDT');
 $('gDetail').innerHTML='<div>Strictly below <b>'+v+'</b></div>'+gapGroups.map((arr,i)=>{
  let [n,same]=gapCounts(arr,gapSweep);
  return '<div><strong>'+(i?['Environmental','With a match','Nominated'][filter6]:'Reference')+'</strong><span>'+num(n)+' / '+num(arr.length)+' · '+(100*n/arr.length).toFixed(1)+'%</span><small>'+same+' tied</small></div>'
 }).join('');
 $('gapKey').textContent=(gapMode?'Solid · selected group. Dashed · references. At the white line, a height of 50% means half the group falls below that score.':'Blue rings · references. Pale dots · selected group. Vertical spacing separates marks.')+' The white line counts values strictly below it. The blue minimum and gray guide have no role in screening here.';
 gapField.setAttribute('aria-label',(gapMode?'Fractions strictly below the chosen value. ':'One mark per prediction. ')+$('gDetail').innerText+((filter6||status7.pin)&&gapGroups[1].some(d=>d[0]===chosen6().id)||gapSweep===4495&&epochV===4&&chosen6().id===sample.id?' Selected '+chosen6().id+' at '+pc6(chosen6().q)+'.':filter6||status7.pin?' Selection outside this group.':' Opening model at 0.7447.'));
 listenState('[data-gpick]',gapSweep,'gpick');listenState('[data-gmode]',gapMode,'gmode');drawGap();bridge7()
}
function initGap(){
 $('gLine').oninput=e=>updateGap(+e.target.value);
 listen('[data-gpick]',el=>{if(+el.dataset.gpick===7447)status7.pin=false;if(+el.dataset.gpick===7447&&filter6)setGroup6(0);updateGap(+el.dataset.gpick)});
 listen('[data-gmode]',el=>{gapMode=+el.dataset.gmode;gapPct=1;cancelAnimationFrame(gapFrame);updateGap()});
 let move=e=>{let box=gapField.getBoundingClientRect();updateGap((e.clientX-box.left-gapPad)/(box.width-gapPad-12)*10000)};
 gapField.onpointerdown=e=>{gapField.setPointerCapture(e.pointerId);move(e)};
 gapField.onpointermove=e=>{if(gapField.hasPointerCapture(e.pointerId))move(e)};
 new ResizeObserver(()=>drawGap()).observe(gapField);
 new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting){if(gapPlayed){cancelAnimationFrame(gapFrame);gapPct=1;drawGap()}return}if(gapPlayed)return;
 gapPlayed=true;
 if(paused||gapMode){gapPct=1;drawGap();return}
 let start=performance.now();gapPct=0;
 function reveal(t){let v=paused?1:cap((t-start)/730);gapPct=1-Math.pow(1-v,3);drawGap();if(v<1)gapFrame=requestAnimationFrame(reveal)}
 gapFrame=requestAnimationFrame(reveal)
 },{threshold:.4}).observe(gapField);updateGap()
}
