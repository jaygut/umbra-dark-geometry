const $=id=>document.getElementById(id), all=(s,e=document)=>[...e.querySelectorAll(s)], cap=x=>Math.max(0,Math.min(x,1)), mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t)), sub=(a,b)=>a.map((x,i)=>x-b[i]), add=(a,b)=>a.map((x,i)=>x+b[i]), mul=(a,r)=>a.map(x=>x*r), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), unit=a=>mul(a,1/Math.hypot(...a)), cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a], avg=p=>mul(p.reduce(add),1/p.length), apply=(M,p)=>M.map(r=>dot(r,p)), mat=(M,N)=>M.map(r=>r.map((_,i)=>r.reduce((s,x,j)=>s+x*N[j][i],0))), I=[[1,0,0],[0,1,0],[0,0,1]], H='P00776',E='MGYP10047409324', mids=['His','Asp','Ser'], atomNames=['CG','OD1','OG'], pairs=[[0,1],[0,2],[1,2]], labels=['H–D','H–S','D–S'], runs=['Reference run','Earlier prediction','Pilot repeat'], S=data.sites, MM=data.models, fmt=x=>x.toFixed(4), diff=x=>(x<0?'−':'+')+fmt(Math.abs(x)), num=x=>x.toLocaleString('en-US'), tint=n=>palette[n], px=n=>spaces[n];
function rot(y,p,r=0){
 let a=Math.cos(y),b=Math.sin(y),c=Math.cos(p),d=Math.sin(p),u=Math.cos(r),v=Math.sin(r);
 return mat([[u,-v,0],[v,u,0],[0,0,1]],[[a,0,b],[d*b,c,-a*d],[-c*b,d,a*c]])
}
function face(p){
 let [h,d,s]=p,x=unit(sub(s,d)),z=unit(cross(sub(d,h),sub(s,h))),y=cross(z,x);
 return [x,y,z]
}
const glCanvas=document.createElement('canvas'),overlay=document.createElement('canvas');
glCanvas.setAttribute('aria-hidden',true);overlay.setAttribute('aria-hidden',true);
const gl=glCanvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true});
let activeSlot=null,cache={},loading=new Set,failed=false,program,un={},dirty=0,drag=null, selection=-1,side=-1,focusRun=0,focusMode='surface',camera=I,mag=1,light=0,passage=0,approach=0;
const slots=()=>all('.slot');
function initGL(){
 if(!gl)return;
 const vs=`#version 300 es
 in vec3 position;
 in vec4 normal;
 uniform mat3 matrix;
 uniform vec3 origin;
 uniform vec3 scale;
 out vec3 N;
 out float ambient;
 out vec3 view;
 void main(){
 view=matrix*(position-origin);
 N=matrix*normal.xyz;
 ambient=normal.w;
 float w=1.0-view.z*scale.z;
 gl_Position=vec4(view.x*scale.x,view.y*scale.y,-view.z*scale.z*0.30,w);
 }`;
 const fs=`#version 300 es
 precision highp float;
 in vec3 N;
 in float ambient;
 in vec3 view;
 uniform vec3 ice, ivory, dark, ember;
 uniform float exposure, cut, metal, study;
 out vec4 pixel;
 void main(){
 if(view.z>cut)discard;
 vec3 n=normalize(N);
 vec3 v=normalize(vec3(-view.xy*.002,1.));
 vec3 l=normalize(mix(vec3(-.65,.75,.055),vec3(.72,.28,.65),study>1.?0.:study));
 float h=clamp(dot(l,n),0.,1.);
 float fres=pow(1.-max(0.,dot(n,v)),3.);
 float rim=pow(max(0.,dot(n,normalize(vec3(.74,.34,-.56)))),2.);
 float bounce=max(dot(n,normalize(vec3(-.5,-.4,-.7))),0.);
 float spec=pow(max(dot(n,normalize(v+l)),0.),42.);
 float soft=pow(max(dot(n,normalize(v+l)),0.),7.);
 float a=clamp(ambient,0.,1.);
 vec3 base=mix(mix(dark,ivory,.88),ember,metal);
 vec3 col=base*(.045+.84*h+.095*soft)+ivory*.37*spec+ice*(rim*.77+bounce*.22+fres*.25+.045);
 col*=mix(.16,1.04,a)*exposure;
 col+=metal*ember*.22;
 if(cut<900. && cut-view.z<max(.09,fwidth(view.z)*1.65))col=ice*.86;
 if(study>=2. && metal<.5){
  float t=study-2.;
  float wave=smoothstep(-.075,.075,t*1.4-.19-(view.x*.0045+view.y*.0045+.5));
  vec3 key=normalize(vec3(-.65+.96*t,.54,.24));
  float streak=pow(max(dot(n,normalize(v+key)),0.),28.);
  col=col*(.018+.91*wave)+wave*ice*(.28*streak+.22*max(dot(n,key),0.))*a;
  if(wave<.03||t<.002)discard;
 }
 pixel=vec4(col,1.);
 }`;
 program=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(program,sh)
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
 for(let s of ['matrix','origin','scale','ice','ivory','dark','ember','exposure','cut','metal','study'])un[s]=gl.getUniformLocation(program,s);
 for(let n of ['ice','ivory','dark','ember'])gl.uniform3fv(un[n],rgbValues[n].map(x=>x/255));
 gl.clearColor(...rgbValues.ground.map(x=>x/255),1)
}
function mesh(verts,normals,tris){
 let vao=gl.createVertexArray();gl.bindVertexArray(vao);
 for(let [name,arr,size] of [['position',verts,3],['normal',normals,4]]){
  let loc=gl.getAttribLocation(program,name);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,0,0)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(tris),gl.STATIC_DRAW);
 gl.bindVertexArray(null);return {vao,n:tris.length}
}
let moving=false,settle=0;
function moveView(){
 moving=true;clearTimeout(settle);
 settle=setTimeout(()=>{moving=false;invalidate()},180);invalidate()
}
function motionMesh(v,n,t){
 let cells=new Map,bin=new Uint32Array(v.length/3),points=[],normals=[],counts=[],faces=[];
 for(let i=0,j=0;i<bin.length;i++,j+=3){
  let k=Math.round(v[j]/1.34)*1048576+Math.round(v[j+1]/1.34)*1024+Math.round(v[j+2]/1.34),b=cells.get(k);
  if(b===undefined){b=cells.size;cells.set(k,b);counts.push(0);points.push(0,0,0);normals.push(0,0,0,0)}
  bin[i]=b;counts[b]++;
  for(let m=0;m<3;m++){points[3*b+m]+=v[j+m];normals[4*b+m]+=n[4*i+m]}
  normals[4*b+3]+=n[4*i+3]
 }
 for(let b=0;b<counts.length;b++){
  let j=b*4,s=Math.hypot(normals[j],normals[j+1],normals[j+2])||1;
  for(let m=0;m<3;m++){points[3*b+m]/=counts[b];normals[j+m]/=s}
  normals[j+3]/=counts[b]
 }
 for(let j=0;j<t.length;j+=3){
  let a=bin[t[j]],b=bin[t[j+1]],c=bin[t[j+2]];
  if(a!==b&&b!==c&&c!==a)faces.push(a,b,c)
 }
 return mesh(points,normals,faces)
}
async function requestModel(key){
 if(!gl||failed||loading.has(key)||cache[key])return;
 loading.add(key)
 try{
 let b=atob(meshes[key]),a=new Uint8Array(b.length);for(let j=0;j<b.length;j++)a[j]=b.charCodeAt(j);
 let buf=await new Response(new ReadableStream({start(controller){controller.enqueue(a);controller.close()}}).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 let n=new DataView(buf).getUint32(0,true),v=Float32Array.from(new Int16Array(buf,4,n*3),x=>x/200),norm=Float32Array.from(new Int8Array(buf,4+6*n,n*4),x=>x/127);
 if(failed)return;
 let triangles=n<65536?new Uint16Array(buf,4+10*n):new Uint32Array(buf.slice(4+10*n));
 cache[key]=mesh(v,norm,triangles);cache[key].quick=motionMesh(v,norm,triangles);
 }catch(e){failed=true}
 finally{loading.delete(key);invalidate()}
}
function primitives(parts){
 let V=[],N=[],T=[];
 for(let [a,b,r] of parts){
 let sphere=!b, l=sphere?(r===.54?7:16):1, k=r===.54||r===.52?10:20, z=sphere?[0,0,1]:unit(sub(b,a)),x=unit(cross(z,Math.abs(z[0])>.8?[0,1,0]:[1,0,0])),y=cross(z,x);
 for(let i=0;i<=l;i++)for(let j=0;j<=k;j++){
  let t=j*2*Math.PI/k, u=sphere?i*Math.PI/l:Math.PI/2;
  let n=add(mul(z,Math.cos(u)),mul(add(mul(x,Math.cos(t)),mul(y,Math.sin(t))),Math.sin(u)));
  let p=add(sphere?a:lerp(a,b,i),mul(n,r)),idx=V.length/3;
  V.push(...p);N.push(...n,1);
  if(j&&i){let m=idx-k-2;T.push(...(sphere?[m,idx-1,idx,m,idx,m+1]:[m,idx,idx-1,m,m+1,idx]))}
 }
 }
 return mesh(V,N,T)
}
function rods(key,mode){
 let m=MM[key],parts=[],a=m.sticks;
 if(mode==='trace'){
 m.ca.forEach((p,i)=>{parts.push([p,null,.54]);if(i&&Math.hypot(...sub(p,m.ca[i-1]))<4.3)parts.push([p,m.ca[i-1],.52])})
 }else if(mode.startsWith('signals')){
 let active=Number(mode.slice(7));
 m.points.forEach((p,i)=>{if(active<0||pairs[active].includes(i))parts.push([p,null,.56])})
 }else{
 for(let i=0;i<a.length;i++){
  let p=a[i].slice(2);parts.push([p,null,.31])
  for(let b of a.slice(0,i))if(b[0]===a[i][0]&&Math.hypot(...sub(p,b.slice(2)))<1.82)parts.push([p,b.slice(2),.155])
 }
 }
 return primitives(parts)
}
function resetView(){camera=I;mag=1;invalidate()}
function invalidate(){if(!dirty)dirty=requestAnimationFrame(render)}
function viewport(W,H,canvas){
 let ratio=Math.min(devicePixelRatio||1,2.5,canvas===glCanvas?(moving?.54:Math.sqrt(2300000/(W*H))):3);
 if(canvas.width!==Math.round(W*ratio)||canvas.height!==Math.round(H*ratio)){canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)}
 return ratio
}
function render(){
 dirty=0;if(!activeSlot||!activeSlot.clientWidth)return;
 let slot=activeSlot,w=slot.clientWidth,h=slot.clientHeight,kind=slot.dataset.kind;
 if(overlay.parentNode!==slot)slot.append(glCanvas,overlay);
 let ratio=viewport(w,h,overlay),ctx=overlay.getContext('2d');ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
 let useGL=gl&&!failed&&!gl.isContextLost();
 glCanvas.hidden=!useGL;
 if(useGL){ratio=viewport(w,h,glCanvas);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
 if(kind==='turn'&&(missing().length||!MM[A.a+A.run])){glCanvas.hidden=true;slot.dataset.state='triangle';if(missing().length)return;turnIntoPoint(ctx,[],w,h,passage);return}
 let hinge=kind==='duet', fval=+document.getElementById('fold').value;let keys=hinge?[H+'0','Q9D6X60']:kind==='turn'?[A.a+A.run]:kind==='twins'?[atlas.a+atlas.run,atlas.b+atlas.run]:[['hero','close','env'].includes(kind)?E+'2':H+(kind==='lab'?focusRun:0)]
 if(!keys.every(k=>MM[k])){glCanvas.hidden=true;return}
 if(hinge)connectChains(w,h);let ready=useGL&&keys.every(k=>cache[k]);if(useGL)keys.forEach(requestModel);
 slot.dataset.state=ready?'surface':useGL?'loading':'trace';
 for(let j=0;j<keys.length;j++){
 let key=keys[j],m=MM[key],dual=keys.length===2, W=w/keys.length, offset=W*j;
 ctx.save();ctx.beginPath();ctx.rect(offset,0,W,h);ctx.clip();ctx.translate(offset,0);
 let environmental=['hero','close'].includes(kind),hero=kind==='start',scene=hinge?(fval<45?'trace':fval<68?'surface':fval<92?'cut':'rulers'):kind==='lab'?focusMode:dual?atlas.style:kind;
 let plane=scene==='cut'||scene==='atoms'||scene==='rulers'||kind==='turn',showSite=plane||scene==='trace'||scene==='surface'||dual;
 let site=m.points.length?avg(m.points):m.center;
 let t=kind==='turn'?passage:0;
 let target=hero?[7,11,-10]:plane?site:m.center;
 let orient=hero?rot(-.85,-.21,.35):plane?face(m.points):rot(.47,.35,-.21);
 if(dual&&!plane){orient=face(m.points);target=m.center}
 if(hero&&light)orient=rot(.65,-.42,-.32);
 if(kind==='env')orient=rot(.34,-.3,.55);
 if(environmental)orient=light?rot(.34,-.30,.55):rot(.34,-.30,h>W*1.26?.24:W<500&&h<W*.68?-.68:-.32);
 let matView=mat(camera,orient);
 let size=hero?(light?85:44):plane?16:dual?Math.max(...keys.map(k=>MM[k].radius))*2.1:m.radius*2.1;
 let zoom=mag*Math.min(W,h)/size, dist=hero?148:plane?68:5*size;
 if(environmental){zoom*=light?1.02:h>W*1.26?Math.min(1.58,.98*h/W):Math.min(1.68,1.11*W/Math.min(W,h))}
 if(environmental&&W<500&&h<W*.80&&!light){
  // Fit the initial projected chain at compact widths. Keep the scale fixed while the user rotates.
  let dx=0,dy=0;
  for(let p of m.ca){let [x,y,z]=apply(orient,sub(p,target)),a=1/(1-z/dist);dx=Math.max(dx,Math.abs(x)*a);dy=Math.max(dy,Math.abs(y)*a)}
  zoom=mag*Math.min(W/(2*dx+14),h/(2*dy+14))
 }
 if(hinge&&fval>=45&&fval<68){let u=cap((fval-53)/15);target=lerp(m.center,site,u);zoom=mag*Math.min(W,h)/mix(size,16,u);dist=mix(5*size,68,u)}
 let constructing=kind==='turn'&&guide===0;
 let focusV=constructing?cap(t/.08):1;
 if(kind==='turn'){zoom*=1-.46*cap(t*2);dist=68}
 if(constructing){target=lerp(m.center,site,focusV);size=mix(m.radius*2.25,16,focusV);zoom=mag*Math.min(W,h)/size;dist=mix(5*m.radius*2.25,68,focusV)}
 let project=p=>{
 let [x,y,z]=apply(matView,sub(p,target)),sc=zoom/(1-z/dist);
 return [W/2+x*sc,h/2-y*sc,z]
 };
 let pts=m.points.map(project);
 function draw(model,strength=1,metal=0,cut=1000){
  if(!model||strength<=0)return;
  gl.uniformMatrix3fv(un.matrix,false,new Float32Array([0,1,2].flatMap(i=>matView.map(r=>r[i]))));
  gl.uniform3fv(un.origin,target);
  gl.uniform3f(un.scale,2*zoom/W,2*zoom/h,1/dist);
  gl.uniform1f(un.exposure,strength);gl.uniform1f(un.cut,cut);gl.uniform1f(un.metal,metal);gl.uniform1f(un.study,environmental&&metal<.5?2+(kind==='close'?1:approach):light);
  gl.bindVertexArray(model.vao);gl.drawElements(gl.TRIANGLES,model.n,gl.UNSIGNED_INT,0)
 }
 let surf=scene!=='trace'&&scene!=='atoms'&&scene!=='rulers';
 if(ready){
 gl.viewport(Math.round(offset*ratio),0,Math.round(W*ratio),Math.round(h*ratio));
 if(surf)draw(moving?cache[key].quick:cache[key],constructing?(1-.52*focusV)*cap((.19-t)/.11):plane?.48*cap(1-t*4):hero?1.04:1,0,constructing?mix(m.radius,-2.25,focusV):plane?-2.25:1000)
 if(kind==='hero'&&approach<.98){gl.uniform1f(un.study,0);draw(cache[key+'trace']??=rods(key,'trace'),.95,1)}
 if(scene==='trace'||(plane&&scene==='cut'))draw(cache[key+'trace']??=rods(key,'trace'),plane?.25:1,0,plane?-1.8:1000)
 if(plane&&scene!=='rulers'){
  draw(cache[key+'rods']??=rods(key,'sticks'),.96*(constructing?focusV*cap((.19-t)/.09):cap(1-t*3.1)))
  let show='signals'+(kind==='lab'?side:-1);draw(cache[key+show]??=rods(key,show),(constructing?focusV*cap((.19-t)/.09):cap(1-t*3.1)),1)
 }
 }else{
 let path=m.ca.map(project);
 ctx.strokeStyle=tint('ice');ctx.lineWidth=plane?1:2;
 if(!plane||scene==='cut'||constructing&&t<.19)for(let u=1;u<path.length;u++){if(Math.hypot(...sub(m.ca[u-1],m.ca[u]))>4.3)continue;ctx.globalAlpha=cap(.58+path[u][2]/size);ctx.beginPath();ctx.moveTo(...path[u-1].slice(0,2));ctx.lineTo(...path[u].slice(0,2));ctx.stroke()}
 ctx.globalAlpha=1;ctx.font='12px "IBM Plex Mono"';ctx.fillStyle=tint('ivory');ctx.fillText(W<220?(useGL?'Loading…':'Cα · software'):(useGL?'Resolving surface…':'Cα trace · software view'),Math.min(16,W*.07),h-16)
 }
 if(environmental){slot.dataset.model=key;showSite=false;}
 if(constructing)rulerV(ctx,pts,W,h,t);else if(hero||showSite){
 let which=kind==='lab'?side:-1,sep=(x,y)=>{ctx.beginPath();ctx.moveTo(...x);ctx.lineTo(...y);ctx.stroke()};
 ctx.font='500 '+(W<420?11:13)+'px "IBM Plex Mono"';ctx.textBaseline='middle';
 if(hinge){
 let ink=j?'ice':'ember',pxx=pts.map(v=>v.slice(0,2));
 for(let i=0;i<(fval<21?2:3);i++){
 let pt=pxx[i],l=S[m.id].pos[i],box=$('duet').getBoundingClientRect(),r=all('.chainScale')[j].getBoundingClientRect();
 let tx=r.left-box.left+(l-.5)/S[m.id].n*r.width-offset;
 if(fval<68)chainLeader(j,i,pt,offset,ink);
 if(fval>=68){let label=[W*[.5,.21,.79][i],h*[.87,.14,.14][i]];seg(ctx,pt,label,ink,.9);textAt(ctx,'HDS'[i]+l,...label,'ivory','center',W<240?11:14)}
 }
 if(fval<68)seg(ctx,pts[0],pts[1],ink,1.6)
 }
 if(plane){
 ctx.globalAlpha=kind==='turn'?cap(1-t*1.65):1;
 for(let [i,[a,b]] of pairs.entries()){
 if(which>=0&&which!==i)continue;
 let p=pts[a],q=pts[b];ctx.strokeStyle=tint('ember');ctx.lineWidth=1.6;ctx.setLineDash([4,4]);sep(p,q);ctx.setLineDash([])
 }
 if(kind==='turn'){ctx.globalAlpha=1;turnIntoPoint(ctx,pts,W,h,t)}
 }
 if(kind!=='turn'||t<.2) {
 if(!plane&&hero){let p=project(site);
 if(kind==='close'||(kind==='hero'&&approach>.86)){
 ctx.strokeStyle=tint('ember');ctx.setLineDash([3,4]);for(let [a,b] of pairs)sep(pts[a],pts[b]);ctx.setLineDash([]);
 for(let x of pts)dotAt(ctx,x,3.6,'ember')
 }
 if(p[0]>0&&p[0]<W&&p[1]>0&&p[1]<h){
 ctx.strokeStyle=tint('ember');ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(...p.slice(0,2),10,0,Math.PI*2);ctx.stroke();
 for(let a of [-1,1]){sep([p[0]+7*a,p[1]],[p[0]+16*a,p[1]]);sep([p[0],p[1]+7*a],[p[0],p[1]+16*a])}
 }
 }else if(kind!=='turn'||t<.1){
 if(!plane&&kind==='lab'&&selection>=0){
 let p=project(m.ca[selection]);ctx.strokeStyle=tint('ember');ctx.lineWidth=2;ctx.beginPath();ctx.arc(p[0],p[1],9,0,Math.PI*2);ctx.stroke()
 }
 pts.forEach((p,i)=>{
 if(hinge&&i===2&&fval<21)return;let active=which<0||pairs[which].includes(i);
 ctx.fillStyle=active?tint('ember'):tint('gray');
 ctx.beginPath();ctx.arc(p[0],p[1],plane?(ready&&scene!=='rulers'?2:6):3.3,0,Math.PI*2);ctx.fill();
 if(plane&&!dual&&kind!=='turn'){
 let text=mids[i]+' '+S[m.id].pos[i]+' '+atomNames[i],dest=[[.5,.85],[.19,.17],[.8,.17]][i],x=W*dest[0],y=h*dest[1],l=ctx.measureText(text).width+12;
 ctx.lineWidth=1;ctx.strokeStyle=ctx.fillStyle;sep(p,[x,y]);
 ctx.fillStyle=tint('ground');ctx.fillRect(x-l/2,y-11,l,22);ctx.fillStyle=active?tint('ivory'):tint('gray');ctx.textAlign='center';ctx.fillText(text,x,y)
 }
 })
 }
 }
 }
 ctx.restore()
 }
 if(kind==='hero'||kind==='close'){
 if(useGL){ctx.save();ctx.globalCompositeOperation='destination-over';ctx.drawImage(glCanvas,0,0,w,h);ctx.restore()}
 glCanvas.hidden=true
 }
}
function hookSlot(slot){
 slot.setAttribute('tabindex',0);
 slot.onfocus=()=>activate(slot);
 slot.onpointerdown=e=>{activate(slot);if(e.pointerType==='touch'&&slot.dataset.kind==='turn')return;drag=[e.clientX,e.clientY,camera];slot.setPointerCapture(e.pointerId)};
 slot.onpointermove=e=>{if(drag&&slot.hasPointerCapture(e.pointerId)){camera=mat(rot((e.clientX-drag[0])*.009,(e.clientY-drag[1])*.009),drag[2]);moveView()}};
 slot.onlostpointercapture=()=>drag=null;
 slot.onkeydown=e=>{if(e.key==='Home'){e.preventDefault();resetView()}else if(e.key.startsWith('Arrow')){e.preventDefault();camera=mat(rot((e.key==='ArrowRight')*.14-(e.key==='ArrowLeft')*.14,(e.key==='ArrowDown')*.14-(e.key==='ArrowUp')*.14),camera);invalidate()}}
}
let twinPose=null;
function activate(slot){
 if(!slot||slot===activeSlot)return;
 if(activeSlot){let still=activeSlot.querySelector('img');if(still)still.hidden=false}
 if(activeSlot&&activeSlot.dataset.kind==='twins')twinPose=[camera,mag];
 activeSlot=slot;
 if(slot.dataset.kind==='twins'&&twinPose){[camera,mag]=twinPose;invalidate()}else resetView()
}
glCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;invalidate()});
glCanvas.addEventListener('webglcontextrestored',()=>{cache={};failed=false;initGL();invalidate()});
try{initGL()}catch(e){failed=true}
