let pilotTrack=true,stageNo=0,layers=[];
function stream(i=stageNo,env=pilotTrack){
 pilotTrack=env;stageNo=Math.max(0,Math.min(i,11));
 let k=stageNo,rec=trackInfo[k],from=data.env,c=data.control;
 let input=env?[
 '18,155,509 representatives → 2,000,000 probed. This record is not traced through the probe.',
 'A separate draw of 2,000,000 from '+num(from[3])+' eligible → '+num(from[5])+' after disorder. '+num(from[4]-from[5])+' lost here.',
 num(from[5])+' sequences → '+num(from[6])+' vectors. '+num(from[5]-from[6])+' lost.',
 num(from[6])+' environmental vectors + 66 controls → 1,282,509 indexed. No further loss. The 4,096 strokes count queued contributions, never cell occupancy.',
 num(from[7])+' meet the hardware length gate → 4,992 selected. '+num(from[7]-from[8])+' eligible left out. 54 controls bring the queue to 5,046.',
 'All 4,992 environmental records have a model, as do 54 reused controls. The first four confidence views show earlier observations of this queue.',
 'The search found 858 local matches across 229 environmental proteins. The other 4,763 have no accepted site.',
 'Of 229 queries, 172 had a sequence or family hit. Neither search found a match for 57. NR was skipped.',
 'Foldseek returned an alignment for 227 of 229. It returned one for 56 of 57 nominations. Nine of the 57 had a best reported E-value ≤ 0.001 in an exploratory check.',
 'No biome or contig links were available. All 4,992 environmental records remain.',
 'Each of 4,992 environmental records has a decision. Search status distinguishes missing tests from no hits.',
 'The screen nominated 57 proteins and abstained on 4,935. None has an activity measurement here.'][k]:
 ['104 annotated controls → 104 probed. No sample loss.','104 sequences → 66 retained. 38 lost.','66 → 59 vectors. Seven removed.','59 vectors → one flat group. No record loss.','59 → 49 queued. Ten lost to length.','49 slots → 49 predictions. No missing rows.','49 models → 35 matched proteins. Fourteen without a site. 94 calls → 43 with three positions. Exclude 16 with glutamate to reach 27 distinct compatible sites.','35 of 35 queried have both hits. Zero survive the sequence veto.','35 of 35 have a reported structural hit. No aligned site test.','No biome among 49 models. Metadata are missing.','49 models → 49 decisions. No records dropped.','49 abstentions → 0 nominations. Five queries ran. Two returned rows.'][k];
 $('tName').textContent=rec[1];$('tID').textContent=(env?(k?E:'Pilot · sample'):H)+' / '+(k+1);
 $('tStep').innerHTML='<b>'+input+'</b><br>'+(!env&&k===0?'All annotated controls are counted, including those that never reach folding.':rec[5]);$('tSource').textContent=rec[4]+' · '+rec[env?7:6];
 $('tracks').innerHTML=trackInfo.map((v,j)=>'<button data-step="'+j+'" aria-pressed="'+(j===k)+'" '+('')+'>'+(j+1)+'<span>'+v[0]+'</span></button>').join('');
 listen('[data-step]',b=>stream(+b.dataset.step));act($('trackE'),env);act($('trackH'),!env);
 $('tNext').textContent=k===11?'Decision ↓':'Next →';$('tPrev').disabled=k===0;
 bridge()
}
function bridge(){
 if(!$('routeMap').clientWidth)return;
 let [c,w,h]=prepare('routeMap'),k=stageNo;layers=[];
 $('bridgeKey').textContent=pilotTrack?'One dash per 10,000 representatives, last '+num(data.env[0]%10000)+'. One stroke per index cell, height by queue contribution. One mark per slot or fold row. White marks show controls. Amber locates cell 0 and slot 47. Layer order conveys stages only.':'Each position counts one record within a lane. The last 49 modeled records stay in place. Additional rows count evidence or decisions, never a new population.';
 if(pilotTrack){
 let z=[data.env[0],groups.length,queue.length,queue.filter(q=>q[4]!==null).length];
 let target=[0,0,1,1,2,3][k]??3;
 for(let j=3;j>=0;j--){
 let marks=j===3?queue.filter(q=>q[4]!==null):queue;
 let s=w*.53,v=h*.125,o=h*(.095+.24*j),at=(a,b)=>[w*.365+(a-.5)*s-(b-.5)*s*.34,o+(a-.5)*v*.48+(b-.5)*v],p=new Path2D();
 for(let [a,b] of [[0,0],[1,0],[1,1],[0,1]])p.lineTo(...at(a,b));p.closePath();layers.push([p,[0,3,4,5][j]]);
 c.lineWidth=1;c.strokeStyle=tint(j===target?'ice':'dim');c.stroke(p);
 let n=[Math.ceil(z[0]/10000),4096,z[2],z[3]][j],cols=[52,64,87,87][j];
 for(let i=0;i<n;i++){
 let a=at((i%cols+.5)/cols,(Math.floor(i/cols)+.5)/Math.ceil(n/cols)),d=j===0?Math.min(1,(z[0]-i*10000)/10000):1;
 c.globalAlpha=(target===j?1:.46)*d;
 if(j===1)seg(c,a,[a[0],a[1]-groups[i].length*h*.005],i===0?'ember':'ice',1);
 else{c.fillStyle=tint(j>=2&&i===46?'ember':j>=2&&!en(marks[i][0])?'ivory':'ice');c.fillRect(a[0],a[1],s/cols*.5,Math.max(1,h/460))}
 }
 c.globalAlpha=1;textAt(c,['1 per 10k','queue share','1 per slot','1 per row'][j],w-3,o+26,'gray','right',10);textAt(c,['Reps','Cells','Slots','Fold rows'][j],w-3,o-9,'light','right',w>420?13:11);textAt(c,num(z[j]),w-3,o+10,j===target?'ivory':'ice','right',w>420?14:11)
 }
 textAt(c,'24 DEC 2026  /  UTC−5',8,h-14,'gray','left',11)
 }else{
 let values=[104,66,59,59,49,49,35,35,35,0,49,0],leg=['Input','After slice','Vectors','Indexed','Queued','Modeled','Sites','Dual hits','Structure hit','Biome data','Abstained','Nominated'];
 for(let j=0;j<12;j++){
 let y=16+j*(h-30)/11,top=values[j],p=new Path2D();p.rect(0,y-h/26,w,h/13);layers.push([p,j]);
 textAt(c,leg[j],3,y,j===k?'ember':'gray','left',11);
 for(let i=0;i<104;i++){
 let x=105+i*(w-152)/104;if(j>=6&&i>=49)continue;
 seg(c,[x,y-5],[x,y+5],i>=top?'dark':k===j?'ember':j>=10?'ivory':'ice',Math.max(1,(w-152)/140));
 if(j>=6&&i<49&&i>=top)seg(c,[x,y-1],[x,y+1],'gray',1)
 }
 textAt(c,top,w-6,y,'light','right')
 }
 }
}
$('routeMap').onclick=e=>{let t=e.target,b=t.getBoundingClientRect(),c=t.getContext('2d');let p=layers.findLast(([p])=>c.isPointInPath(p,(e.clientX-b.x)*t.width/b.width,(e.clientY-b.y)*t.height/b.height));if(p)stream(p[1])};
$('routeMap').onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();stream(stageNo+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))}};
$('trackE').onclick=()=>stream(0,true);$('trackH').onclick=()=>stream(0,false);$('tPrev').onclick=()=>stream(stageNo-1);
$('tNext').onclick=()=>stageNo===11?jump(pilotTrack?'frontier':'report'):stream(stageNo+1);
$('tDetail').onclick=()=>{if(stageNo===4){$('slotIdx').value=pilotTrack?47:4;showQueue()}if(stageNo===3){$('cell').value=pilotTrack?0:2329;cells()}if(pilotTrack&&stageNo>=6)return stageNo<9?jump(stageNo===6?'landscape':'frontier'):evidence(stageNo);if(!pilotTrack&&stageNo<5)return evidence(stageNo);jump(stageNo===5?(pilotTrack?'pilot-example':'inside'):tag(stageNo))};
