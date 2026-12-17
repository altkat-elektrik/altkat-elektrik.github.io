let cache,style
export async function open({Q,P,cam,rooms,zoneId,render}){
if(document.querySelector('#tes'))return
if(!style){let l=document.createElement('link');l.rel='stylesheet';l.href=new URL('./prova_tesisat.css',import.meta.url);style=new Promise((ok,no)=>{l.onload=ok;l.onerror=no});document.head.append(l)}
let D=cache??await fetch(new URL('./prova_tesisat_veri.json',import.meta.url),{cache:'no-store'}).then(r=>r.json());await style;cache=D
const T=Q.threeB,W=innerWidth,H=innerHeight,m=W<=720,L=m?0:300,V=(x,y,z)=>new T.Vector3(-x,z,-y),F=v=>v==null?'—':typeof v==='number'?v.toLocaleString('tr-TR',{maximumFractionDigits:2}):v
const root=document.createElement('section');root.id='tes'
const tabs=['Hatlar ve pano · öneri','Cihazlar','Tuşlar','Duvar açılımı','Mühendise sorular','Odalar','TV','Isıtma'],btn=(a,t,c='')=>'<button class="'+c+'" data-t="'+a+'">'+t+'</button>',opts=(a,v)=>a.map((x,i)=>'<option value="'+i+'" '+(v===i?'selected':'')+'>'+x+'</option>').join(''),$=s=>root.querySelector(s)
root.innerHTML='<canvas></canvas><canvas style="pointer-events:none"></canvas><div class="legend"></div><aside><header><h2>Tesisat</h2><b>'+D.badge+'</b><div class="handle2">━　'+D.badge+'</div><small>Ne nerede: bir noktaya bas → yerini ve ölçüsünü gör. Hat yolları öneri · mühendis onaylayacak.</small><div class="tabs">'+tabs.map((t,i)=>btn('tab:'+i,t)).join('')+'</div></header>'+tabs.map((t,i)=>'<details id="t'+i+'"><summary>'+t+'</summary><div></div></details>').join('')+'</aside><div class="top">'+btn('wires','Hatları göster')+btn('reset',m?'Sıfırla':'Seçimi temizle')+btn('top','Üstten bak')+'<select aria-label="Renk"><option>Renk: Faz</option><option>Renk: Tür</option></select>'+btn('exit',m?'Kapat ×':'Tesisatı kapat ×')+'</div><div class="card" hidden></div><div class="paper" hidden></div>'
let strong=false
for(let i of [5,1,6,7,2,0,3,4]){
 $('aside').append($('#t'+i));$('.tabs').append($('[data-t="tab:'+i+'"]'))
}
document.body.append(root)
let sheet=$('aside'),card=$('.card'),paper=$('.paper'),cv=$('canvas'),lab=$('canvas+canvas'),ctx=lab.getContext('2d'),ratio=Math.min(2,devicePixelRatio)
lab.width=W*ratio;lab.height=H*ratio;lab.style.width=W+'px';lab.style.height=H+'px';ctx.scale(ratio,ratio)
const r=new T.WebGLRenderer({canvas:cv,antialias:true}),scene=new T.Scene(),geo=new T.BoxGeometry(),obj=new T.Object3D(),color=new T.Color()
r.setPixelRatio(Math.min(1.5,devicePixelRatio));r.setSize(W,H);r.setClearColor(0x10191d)
const saved=Q.saveView(),oldTurn={...Q.turnView},oldD=Q.dolly.clone(),bg=Q.scene.background,exp=Q.renderer.toneMappingExposure,prior=Q.orbit
if(!prior){Q.around();Q.renderer.toneMappingExposure=exp}
const d=Q.dolly,v=Q.turnView,eye=cam.clone(),names=Object.keys(rooms),nodes=Object.values(D.p),lines=Object.values(D.d),medium=[...new Set(D.g.map(g=>g.ortam))],pal=['#32cbff','#ff659d','#78ef99','#b4a0ff','#adbac0','#eea572'],leg=[['L1','L2','L3','3N','Zayıf / boş'],['Aydınlatma','Priz','Cihaz','Klima','Isıtma','Veri']],dash=[[10,3],[5,3],[2,3],[9,4,2,4],[5,5],[14,5],[8,2,2,2]]
let mode=0,selected='',ids=[],focus=[],hits=[],inside=false,raf,sc=0,room=0,wi=0,highlight=new Set(),tab=0
const xyz=p=>[p.x,p.y,p.z],path=id=>D.p[id]?.yollar||[],uniq=a=>[...new Set(a)],pos=(a,b)=>a.map((x,i)=>(x+b[i])/2)
function batch(data,opacity,wire=false){
let mat=new T.MeshBasicMaterial({transparent:opacity<1,opacity,depthWrite:opacity===1,wireframe:wire}),mesh=new T.InstancedMesh(geo,mat,Math.max(1,data.length))
mesh.count=data.length;mesh.frustumCulled=false
data.forEach(([a,b,c],i)=>{obj.position.copy(V(...pos(a,b)));obj.scale.set(...[0,2,1].map(j=>Math.max(.1,Math.abs(a[j]-b[j]))));obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,color.set(c))})
mesh.renderOrder=scene.children.length;scene.add(mesh);return mesh
}
let owners=[],walls=[],furn=[],cols=[]
for(let w of P.walls){
 let pt=(x,y,z)=>w.axis==='x'?[x,y,z]:[y,x,z],block=(a,b,z,h)=>{if(b>a&&h>z)owners.push(w),walls.push([pt(a,w.a0,z),pt(b,w.a1,h),0xb6d3d7])},start=w.r0
 for(let o of [...w.ops||[]].sort((a,b)=>a.r0-b.r0)){block(start,o.r0,0,P.H);block(o.r0,o.r1,0,o.sill);block(o.r0,o.r1,o.head,P.H);start=o.r1}block(start,w.r1,0,P.H)
}
for(let c of P.cols)cols.push([[c.x0,c.y0,0],[c.x1,c.y1,P.H],0x40525a])
Q.furn.updateWorldMatrix(true,true);Q.furn.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();let {min:a,max:b}=g.boundingBox.clone().applyMatrix4(o.matrixWorld);if((b.x-a.x)*(b.y-a.y)*(b.z-a.z)>3500)furn.push([[-b.x,-b.z,a.y],[-a.x,-a.z,b.y],0x9bc4cc])})
batch(furn,.024)
let wallMesh=batch(walls,.115)
batch(cols,1)
batch(walls.filter(([a])=>a[2]===0).map(([a,b])=>[a,[b[0],b[1],1.8],0x91bfcc]),.78)
let depth=batch(walls,.01);depth.material.colorWrite=false;depth.material.depthWrite=true
const phase=i=>Math.max(0,['L1','L2','L3','3N','Z'].indexOf(['L1','L2','L3','3N'].includes(D.d[i]?.besleme)&&i!=='IND'?D.d[i].besleme:'Z'))
const type=i=>/^AY/.test(i)?0:/^(AC|K0)/.test(i)?3:/^(HP|YE|KOM)$/.test(i)?4:/^(SELV|DATA)$/.test(i)?5:/^(FR|BM|CM|KR|OC|BUZ|DAV|IND)$/.test(i)?2:1
// Bir parçaya bir dörtgen. Kalınlık CSS pikseli, örtülme duvar derinliğinden.
const strip=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
strip.instanceCount=D.g.length
for(let n of ['a','b','tint','info'])strip.setAttribute(n,new T.InstancedBufferAttribute(new strip.attributes.position.array.constructor(3*D.g.length),3))
let uniforms={size:{value:new T.Vector2(W,H)},nearby:{value:0}}
for(let hidden of [true,false]){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,depthFunc:hidden?T.GreaterDepth:T.LessEqualDepth,side:T.DoubleSide,forceSinglePass:true,uniforms,
 vertexShader:`
 attribute vec3 a,b,tint,info;
 uniform vec2 size;
 varying vec3 col,meta;varying vec2 uvp;
 void main(){
 vec4 A=projectionMatrix*modelViewMatrix*vec4(a,1.),B=projectionMatrix*modelViewMatrix*vec4(b,1.);
 if(max(A.w,B.w)<.1){gl_Position=vec4(2.,2.,2.,1.);return;}
 if(A.w<.1)A=mix(A,B,(.1-A.w)/(B.w-A.w));
 if(B.w<.1)B=mix(B,A,(.1-B.w)/(A.w-B.w));
 vec2 delta=(B.xy/B.w-A.xy/A.w)*size*.5;
 float l=length(delta);vec2 dir=delta/max(l,.001);
 vec4 p=mix(A,B,uv.x);
 p.xy+=2.*p.w*(vec2(-dir.y,dir.x)*position.y*(info.x+4.)+dir*position.x*.6)/size;
 gl_Position=p;uvp=vec2(uv.x*l,position.y*(info.x+4.));meta=info;col=tint;
 }`,
 fragmentShader:`varying vec3 col,meta;varying vec2 uvp;uniform float nearby;
 void main(){
 float gap=meta.z;
 if(nearby>.5&&gap>0.&&mod(uvp.x,gap+4.)>gap)discard;
 float h=abs(uvp.y)-meta.x;
 float power=1.-smoothstep(-.2,.5,h)+.16*exp(-max(0.,h));
 gl_FragColor=vec4(col,min(1.,power)*meta.y*${hidden?'0.6':'1.0'});
 }`})
 let o=new T.Mesh(strip,mat);o.frustumCulled=false;o.renderOrder=scene.children.length;scene.add(o)
}
let dots=batch(nodes.map(p=>[xyz(p).map(x=>x-4),xyz(p).map(x=>x+4),0xdcfafa]),.91)
dots.material.depthTest=false
function rebuild(){
 D.g.forEach((g,j)=>{
 let [a,b]=g.koseler,i=g.devreler[0],on=highlight.has(j),index=medium.indexOf(g.ortam)
 let c=color.set((on?selected:i).startsWith('IK')?'#43ffbf':on?'#ffcf75':pal[mode?type(i):phase(i)]).convertLinearToSRGB().multiplyScalar(.87+.13*(index%3)/2)
 let attrs=strip.attributes
 attrs.a.setXYZ(j,...V(...a).toArray());attrs.b.setXYZ(j,...V(...b).toArray())
 attrs.tint.setXYZ(j,c.r,c.g,c.b)
 attrs.info.setXYZ(j,(g.boruSayisi>1?3.2:1.7)+(on?.9:0),on?1:selected?.13:strong?1:.22,/tavan/.test(g.ortam)?0:(dash[index]||dash[0])[0])
 })
 for(let n of ['a','b','tint','info'])strip.attributes[n].needsUpdate=true
 dots.material.opacity=selected?.22:.84
 $('.legend').innerHTML=leg[mode].map((t,i)=>'<span><i style="border-top:3px solid '+pal[i]+'"></i>'+t+'</span>').join('')+'<span class="desc">Uzakta düz · yaklaşınca desenli</span>'+btn('help','?')+'<em class="water">Elektrik hattı　<span style="color:#ff9c77">━ Isıtma borusu · su</span><span style="color:#43ffbf">━ Isıtma kumandası · öneri</span></em><div hidden>'+medium.map((t,i)=>'<span>'+(/tavan/.test(t)?'━━':(dash[i]||dash[0])[0]<6?'┄┄':'╍╍')+' '+t+'</span>').join('')+'<br>▧ Kolon · geçilmez　△ Kiriş kontrolü　× Isıtma kesişimi</div>'
}
function fit(){
 inside=false;let h=(m?sheet.getBoundingClientRect().top-12:H)-132,w=W-L-28
 v.fit=Math.max(1620*H/h,1510*H/w)/.61+400;v.dist=v.fit;v.az=.29;v.el=1.19
 d.setViewOffset(W,H,-L/2,(H-h)/2-52,W,H);Q.placeDolly()
 if(focus.length>1){
 let a=focus.map(x=>V(...x).project(d)),rng=k=>[Math.min(...a.map(p=>p[k])),Math.max(...a.map(p=>p[k]))], [x,X]=rng('x'),[y,Y]=rng('y'),z=Math.max(1,Math.min(4,1.62*w/W/(X-x),1.6*h/H/(Y-y)))
 let dx=(x+X)*W/4-L/2,dy=-(y+Y)*H/4+H/2-h/2-52
 d.setViewOffset(W,H,W/2+dx-(W+L)/2/z,H/2+dy-(52+h/2)/z,W/z,H/z)
 }
}
function draw(){
 if(!root.isConnected)return
 if(!inside)Q.placeDolly()
 let camera=inside?eye:d
 uniforms.nearby.value=+(inside||v.dist<v.fit*.65||!!selected)
 r.render(scene,camera);ctx.clearRect(0,0,W,H);hits=[]
 let taken=[],bottom=m?sheet.getBoundingClientRect().top-68:H-68
 const project=a=>{let p=V(...a).project(camera);return [(p.x+1)*W/2,(1-p.y)*H/2,p.z]}
 function mark(a,t,c='#d8f6f8',force=false){
 let [x,y,z]=project(a);if(z>1||z< -1||x<L||y<44||y>bottom)return
 ctx.font='500 '+(m?10:12)+'px Arial';let w=ctx.measureText(t).width+9
 ctx.fillStyle=c;ctx.fillRect(x-2,y-2,5,5)
 for(let [u,v] of [[6,-19],[6,3],[-w-6,-19],[-w-6,3],...(force?[[5,-40],[-w,-40],[5,24]]:[])]){
 let l=x+u,h=y+v;if(l<L+1||l+w>W||h<44||h+18>bottom||taken.some(([i,j,b])=>l<i+b+2&&i<l+w+2&&Math.abs(j-h)<19))continue
 taken.push([l,h,w]);ctx.fillStyle='#10191df2';ctx.fillRect(l,h,w,18);ctx.fillStyle=c;ctx.fillText(t,l+4,h+13);break
 }}
 nodes.forEach(p=>{let [x,y,z]=project(xyz(p));if(z<1&&z> -1)hits.push({x,y,p})})
 if(!selected&&!strong){
 ctx.save();ctx.font=(m?10:13)+'px Arial';ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='#14212a'
 for(let {x,y,p} of hits){
 let light=p.tur==='Işık',t=p.tur==='termostat'?'T':light?'☼':p.tur==='Priz'?'⊙':/Anahtar|Kumanda/.test(p.tur)?'▣':'·'
 ctx.fillStyle=light?'#F2C36B':'#c5faff';ctx.strokeText(t,x,y+4);ctx.fillText(t,x,y+4)}
 ctx.restore()
 }
 let thermostat=selected.startsWith('IK')?D.p[selected.slice(2)]:null
 if(thermostat){
 ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#43ffbf';ctx.setLineDash([5,3])
 for(let i of thermostat.yollar[0].g){
 let [a,b]=D.g[i].koseler.map(project)
 if([a,b].some(q=>Math.abs(q[2])>1))continue
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
 ctx.restore()

 ctx.save();ctx.fillStyle='#ffa45252'
 for(let room of thermostat.bolge){
 ctx.beginPath()
 for(let [x,y] of P.zones.find(z=>z.id===zoneId(room)).poly){
 let [u,v,z]=project([x,y,0]);if(Math.abs(z)<=1)ctx.lineTo(u,v)}
 ctx.closePath();ctx.fill()}
 ctx.restore()
 }
 const activeLoops=thermostat?loops.filter(c=>thermostat.bolge.includes(c.room)):selected.startsWith('su:')?[loops[+selected.slice(3)]]:[]
 for(let c of activeLoops){
 ctx.save();ctx.lineWidth=m?1.6:2.2;ctx.shadowBlur=4;ctx.lineJoin='round'
 for(let [pts,color] of [[[...c.start,...c.path],'#ff7042'],[c.end,'#ffd0b8']]){
 ctx.strokeStyle=ctx.shadowColor=color;ctx.beginPath()
 for(let [x,y] of pts){let [u,v,z]=project([x,y,2]);if(Math.abs(z)>1)continue;ctx.lineTo(u,v)}
 ctx.stroke()}
 ctx.restore()
 }
 for(let c of activeLoops)mark([...c.path[Math.floor(c.path.length/2)],2],waterName(c),'#ffba98',true)
 for(let id of ids){let p=D.p[id];if(p)mark(xyz(p),id+' '+p.ad,'#ffda92',true)}
 if(selected.startsWith('q:'))for(let t of D.q[+selected.slice(2)].eski||[])mark(xyz(t),t.id+' · Eski yer (kalktı)','#ffcf79',true)
 mark(D.pano,'01 Pano','#F2C36B',true)
 let boru=thermostat||selected.startsWith("su:")||tab===7?[]:D.g.filter(g=>g.boruSayisi>1&&(!selected||g.devreler.includes(selected))).sort((a,b)=>b.boruSayisi-a.boruSayisi)
 if(boru.length&&uniforms.nearby.value)mark(pos(...boru[0].koseler),boru[0].boruSayisi+' boru · ortak güzergâh','#fff',true)
 if(!selected||thermostat?.bolge.includes('Mutfak')||selected==="su:1"||D.w.some(t=>ids.includes(t[0])))for(let a of D.w.filter((v,i,a)=>a.findIndex(x=>String(v[3])===String(x[3]))===i)){
 let [x,y]=project([...a[3],0]);ctx.fillStyle='#ff997c';ctx.fillText('×',x-3,y+4)
 if(a===D.w[0])mark([...a[3],0],'× '+a[2],'#ffab99',true)}
 let risks=D.q.find(q=>q.segments)?.segments||[]
 ctx.fillStyle='#ffd49e'
 if(uniforms.nearby.value)for(let i of risks)if((!selected||highlight.has(i))&&D.g[i]){let [x,y,z]=project(pos(...D.g[i].koseler));if(z<1&&x>L&&y<bottom&&y>48&&!taken.some(([l,h,w])=>x>=l-4&&x<=l+w+4&&y>=h-4&&y<=h+22)){ctx.beginPath();ctx.moveTo(x,y-2);ctx.lineTo(x-2,y+2);ctx.lineTo(x+2,y+2);ctx.fill()}}
 let seen=new Set()
 for(let b of D.b)if(!seen.has(b.label)&&(b.devreler.includes(selected)||!selected&&uniforms.nearby.value)){
 seen.add(b.label);mark(b.xyz,'□ Buat '+b.label)}
 cv.title=seen.size?'Buat sayısı ve yeri mühendis kararı':''
 if(uniforms.nearby.value)for(let a of boru.filter((g,i,a)=>a.findIndex(o=>o.boruSayisi===g.boruSayisi)===i).slice(1,m?2:4))mark(pos(...a.koseler),a.boruSayisi+' boru · ortak güzergâh')
 for(let a of P.cols){let [x,y,z]=project([(a.x0+a.x1)/2,(a.y0+a.y1)/2,P.H]);if(z<1&&!taken.some(([l,h,w])=>x>l-8&&x<l+w+8&&y>h-8&&y<h+26)){ctx.fillStyle='#a1b2b9';ctx.fillText('▧',x-4,y)}}
}
function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})}
let start,drag
cv.onpointerdown=e=>{if(!e.isPrimary){start=null;return}start=[e.clientX,e.clientY];drag=0}
cv.onpointermove=e=>{if(start&&e.buttons){drag+=Math.abs(e.movementX)+Math.abs(e.movementY);if(inside){eye.rotation.y-=e.movementX*.005;eye.rotation.x-=e.movementY*.004;schedule()}}}
cv.onpointerup=e=>{if(!start)return;start=null;if(drag>8)return
 let h=hits.map(h=>[Math.hypot(h.x-e.clientX,h.y-e.clientY),h.p]).sort((a,b)=>a[0]-b[0])[0];if(h&&h[0]<(m?9:7)){near(h[1].id);picked=true;return}
 let ray=new T.Raycaster();ray.setFromCamera({x:e.clientX*2/W-1,y:1-e.clientY*2/H},inside?eye:d)
 let hit=ray.intersectObject(wallMesh)[0]
 if(hit){
 let w=owners[hit.instanceId],q=[-hit.point.x,-hit.point.z],j=w.axis==='x'?0:1
 let choices=faces.flatMap((ws,r)=>ws.filter(o=>o.id===w.id&&o.r0<=q[j]&&o.r1>=q[j]).map(o=>[r,o]))
 if(choices.length){
 let [r,face]=choices.find(([r])=>[w.a0-3,w.a1+3].some(c=>{let t=[...q];t[1-j]=c;return Q.zone(...t)===zoneId(names[r])&&Math.abs(c-q[1-j])<6}))||choices[0]
 let p=nodes.filter(p=>p.oda===names[r]&&p.yuz.split('/')[0]===w.id).sort((a,b)=>V(...xyz(a)).distanceTo(hit.point)-V(...xyz(b)).distanceTo(hit.point))[0]
 picked=true;near(p?.id,null,true,{w:face,room:names[r]})
 }
 }
}
let entering=false
async function near(id,dev,all=false,face){
 if(entering||document.querySelector('#ty'))return
 entering=true
 try{let mod=await import('./prova_tesisat_yakin.js');if(root.isConnected)await mod.show({id,dev,all,face,wallName,D,P,Q,root,zoneId,F,names,furn})}
 catch(e){console.warn(e);cardShow('Tesisat verisi yüklenemedi','')}
 finally{entering=false}
}
let picked=false
Q.bindOrbit(cv,schedule,z=>{if(picked||inside)return;let n=names.find(i=>zoneId(i)===z);if(!n)return;inside=true;let [x,y,h,a,p]=rooms[n];eye.position.copy(V(x,y,h));eye.rotation.set(p,-a,0,'YXZ');eye.updateMatrixWorld();draw()})
cv.addEventListener('pointerdown',()=>picked=false)
const content=i=>$('#t'+i+'>div'),row=(a,title,detail='',on=false)=>btn(a,title+(detail?'<small>'+detail+'</small>':''),'row'+(on?' active':'')),circuit=id=>id==='01'?'DB':path(id)[0]?.d,pts=i=>nodes.filter(p=>p.yollar.some(y=>y.d===i)||p.id==='01'&&i==='DB')
function choose(i,list=[],gs=null){
 selected=i;ids=list;highlight=new Set(gs??D.g.flatMap((g,j)=>g.devreler.includes(i)?[j]:[]))
 focus=[...highlight].flatMap(j=>D.g[j].koseler).concat(ids.map(id=>xyz(D.p[id])))
 card.hidden=paper.hidden=true;fit();rebuild();draw()
}
function cardShow(title,body){card.innerHTML=btn('hide','×')+'<b>'+D.badge+'</b><h2>'+title+'</h2>'+body;card.hidden=false;card.scrollTop=0}
const spec=a=>[a?.id,a?.besleme,a?.sigortaA?F(a.sigortaA)+' A':'Pasif',a?.kablo].filter(Boolean).join(' · ')
function point(id,dev){
 let p=D.p[id],i=dev||circuit(id),a=D.d[i],paths=path(id).filter(y=>y.d===i),gs=paths.flatMap(y=>y.g),env=uniq(gs.map(j=>D.g[j].ortam))
 choose(i,[id],gs)
 let [wall]=p.yuz.split('/'),w=P.walls.find(o=>o.id===wall),edges=w?[w.r0,w.r1,...w.ops.flatMap(o=>[o.r0,o.r1])].map(x=>Math.abs(x-p[w.axis])):(()=>{let z=P.zones.find(z=>z.id===zoneId(p.oda)).poly;return z.slice(0,-1).map(([x,y],i)=>{let [u,v]=z[(i+1)%z.length];return Math.hypot(p.x-Math.min(Math.max(x,u),Math.max(Math.min(x,u),p.x)),p.y-Math.min(Math.max(y,v),Math.max(Math.min(y,v),p.y)))})})()
 let questions=D.q.filter(q=>q.ilgili.includes(id)||q.ilgili.includes(i))
 cardShow(id+' · '+p.ad,'<small>'+p.oda+' · '+p.tur+' · '+p.yuz+'</small><p>'+spec(a)+(a?.mA?' · '+a.mA+' mA '+a.tip:'')+'</p><p>Bitmiş zeminden '+F(p.z)+' cm (betondan '+F(p.hamZ)+' cm)</p><p>'+(w?'En yakın iki kenar':'En yakın oda kenarları')+' · '+(edges.sort((x,y)=>x-y)).slice(0,2).map(F).join(' / ')+' cm</p><p>'+(paths.length?(paths[0].tip==='besleme'?'Panodan':paths[0].tip)+' '+F(paths[0].m)+' m · '+env.join(' → '):'Pano başlangıcı · 0 m')+'</p>'+(a?.tarama?'<b>ΔU %'+F(a.yuzde)+' · mühendis kontrolü</b>':'')+(D.w.some(t=>t[0]===id)?'<b>Yerden ısıtma kesişimi</b>':'')+questions.map(q=>'<p>'+q.soru+'</p>').join('')+'<small>Senaryo '+D.surum+' · Hat denetimi</small>')
}
function panel(){
 let html='<p>Buat sayısı ve yeri mühendis kararı</p><p>Kiriş yerleri sahada ölçülecek, kirişe kanal açılmaz.</p><p>'+D.notes.replace(', daire','<br>Daire')+'</p>'+btn('load','Birlikte çalışma ↓','active')+(m?'':btn('sections','Başlıklar',''))+'<div class="cols title"><span>Yük W</span><span>Hesap / sigorta A</span><span>Kesit mm²</span></div>'
 for(let a of lines){
 let i=a.id,sel=selected===i
 html+=row('line:'+i,'<span class="circuitName"><span class="phase" style="color:'+pal[phase(i)]+'">'+(a.besleme||'—')+'</span><b>'+i+'</b>　'+a.ad+'</span>',
 '<span class="cols"><span>'+F(a.w)+'</span><span>'+F(a.hesapA??a.A)+' / '+F(a.sigortaA)+'</span><span>'+(a.kablo||'Pasif')+'</span></span>'+(a.sinir?'<em>Sigortanın %'+Math.round(a.kullanilanOran??a.oranYuzde) +"’si</em>":'')+(a.tarama?'<em>ΔU %'+F(a.yuzde)+' · incele</em>':''),sel)
 if(sel)html+='<small>'+ (i==='DB'?'Pano referansı':F(a.m)+' m')+' · ΔU %'+F(a.yuzde)+' · HATLAR<br>'+ (a.izKaynak?'G20 · B2 / '+F(a.izA)+' A · düzeltme bekliyor<br>':'')+(a.formul||'Pasif hat')+(a.cosfi?' · cosφ '+F(a.cosfi):'')+(a.ureticiA?' · Üretici '+F(a.ureticiA)+' A':'')+' · YÜK</small>'+pts(i).map(p=>row('p:'+p.id+':'+i,p.id+' · '+p.ad,p.oda+' · '+F(p.z)+' cm')).join('')
 }
 content(0).innerHTML=html+'<article id="loads"></article>';load()
}
function load(){
 const s=D.s[sc],a=s.fazA,max=Math.max(...a),range=Math.max(...D.s.flatMap(t=>t.fazA),...D.limit)*1.04
 $('#loads').innerHTML='<h2>Birlikte çalışma</h2><select id="heat">'+opts(uniq(D.s.map(x=>x.secim)).map(t=>({A9:'Kombi 9 kW',A12:'Kombi 12 kW',B:'Isı pompası'})[t]||t),Math.floor(sc/6))+'</select><select id="scenario">'+opts(uniq(D.s.map(x=>x.an)),sc%6)+'</select><p>'+D.limit.map(v=>'│ 3×'+v+' A').join('　')+'</p>'+a.map((v,i)=>'<div class="phaseRow">L'+(i+1)+'　<b>'+F(v)+' A</b><div class="gauge"><i style="width:'+100*v/range+'%"></i>'+D.limit.map(t=>'<u style="left:'+100*t/range+'%"></u>').join('')+'</div></div>').join('')+'<p>En yüksek L'+(a.indexOf(max)+1)+' · Dengesizlik %'+F(s.dengesizlikYuzde)+'</p><small>'+D.formul+' · YÜK</small><p>'+F(s.w)+' W · '+s.hatlar.join(' · ')+'</p>'
}
content(1).innerHTML=D.c.map(o=>'<article><b>'+o.ad+'</b>'+o.hatlar.map(h=>row('p:'+h.nokta+':'+h.devre,h.nokta+' · '+(h.devre==='DATA'?'Medya borusu':h.sistem==='besleme'?'Elektrik':h.sistem)+' · '+F(h.uzunlukCm/100)+' m',spec(D.d[h.devre])+' · '+F(D.p[h.nokta]?.z)+' cm<br>'+h.erisim)).join('')+'<small>'+o.soru+'</small></article>').join('')
let frames=uniq(D.k.map(x=>x.cerceve))
content(2).innerHTML=frames.map(f=>'<article><b>'+f+'</b>'+D.k.filter(k=>k.cerceve===f).sort((a,b)=>a.sira-b.sira).map(k=>row('key:'+k.id,k.id+' · '+k.gruplar.map(g=>B.groups[g]?.ad||g).join(', '),'→ '+(k.armaturler.join(', ')||'Toplu kapatma')+' · '+k.kumanda)+(k.id==='100'?'<p>100 ↔ 104 · Vaviyen ya da darbe rölesi · mühendis seçer</p>':'')).join('')+'</article>').join('')
function key(id){
 let k=D.k.find(o=>o.id===id),list=uniq([id,...k.armaturler]).filter(i=>D.p[i])
 choose('key:'+id,list,list.flatMap(i=>path(i).flatMap(y=>y.g)))
 cardShow(id+' · '+k.cerceve,'<p>'+k.kumanda+' → '+k.devreler.join(', ')+'</p><p>Armatürler · '+(k.armaturler.join(', ')||'Toplu kapatma')+'</p>'+(k.es.length?'<p>'+id+' ↔ '+k.es.join(', ')+' · İki yerden kumanda</p>':''))
}
const questions=D.q.map((q,i)=>row('q:'+i,(i<10?(i+1)+'. ':q.id+' · ')+q.soru+(q.oncelik===8?' '+q.neden:''),(q.durum==='kapalı'?'Kapalı':'Açık')+' · '+q.ilgili.join(' · ')))
content(4).innerHTML=questions.slice(0,10).join('')+'<details><summary>Diğer notlar</summary>'+questions.slice(10).join('')+'</details>'
const location=p=>row('place:'+p.id,p.id+' · '+p.ad,p.tur+' · '+F(p.z)+' cm')
function roomList(index){
 content(5).innerHTML=names.map((name,i)=>{
 let list=nodes.filter(p=>p.oda===name),count=re=>list.filter(p=>re.test(p.tur)).length
 return row('room:'+i,name,count(/^Priz$/)+' priz · '+count(/Kumanda|Anahtar/)+' tuş · '+count(/Işık/)+' ışık'+(count(/termostat/)?' · 1 termostat':''),i===index)+(i===index?list.map(location).join(''):'')
 }).join('')
}
roomList()
content(6).innerHTML=[['Güç prizleri',53,54,55,118],['Medya borusu',56],['TV arka ışığı ve tuşu',116,67]].map(([t,...list])=>'<article><b>'+t+'</b>'+list.map(i=>location(D.p[i])).join('')+'</article>').join('')
const loops=D.heat.circuits,waterName=c=>(c.name===c.room?c.room:c.room+' · '+c.name)+' · su borusu'
const thermostats=nodes.filter(p=>p.tur==='termostat')
function heating(){
 let html='<p>Kombi → kolektör → odalar</p>'
 for(let p of thermostats){
 let on=selected==='IK'+p.id
 html+=row('zone:'+p.id,p.ad,p.bolge.join(' + '),on)
 if(on)html+=row('place:'+p.id,'Yerini ve ölçüsünü gör →',p.z+' cm · Isıtma kumandası → kolektör')
 }
 html+=row('water:85','Kombi · 85','Çamaşır · doğu duvarı')+row('water:collector','Kolektör dolabı','Çamaşır · kuzey duvarı')+'<p>Öneri · Kolektöre elektrik beslemesi ve kolektörden kombiye (85) “çalış” sinyali. Kesit, gerilim ve kablo tipi mühendis kararı.</p><small>Isıtma borusu · su　Gidiş / soluk dönüş<br>Döşeme boruları şematik · ısıtma projesi belirleyecek</small>'
 for(let z of [...thermostats,{oda:'Banyo',bolge:['Banyo']},{oda:'Çamaşır',bolge:['Çamaşır']}]){
 let group=loops.filter(c=>z.bolge.includes(c.room))
 html+='<article><b>'+z.oda+(z.id?' bölgesi':'')+' · '+group.length+' devre</b>'+group.map(c=>row('loop:'+loops.indexOf(c),waterName(c),'',selected==='su:'+loops.indexOf(c))).join('')+'</article>'
 }
 content(7).innerHTML=html+'<p>Banyo: duvar termostatı yok; dağıtım dolabından ayrı ayarlanır.</p><p>Çamaşır: ısıtma bölgesi kararı bekliyor.</p><p>Teknik uygulama öneri; tesisatçı ve mühendis onaylar.</p>'
}
heating()
function question(i){
 let q=D.q[i],list=q.ilgili.filter(id=>D.p[id]),ls=q.ilgili.filter(id=>D.d[id])
 choose('q:'+i,list,q.segments||uniq([...list.flatMap(id=>path(id).flatMap(o=>o.g)),...D.g.flatMap((g,j)=>g.devreler.some(d=>ls.includes(d))?[j]:[])]))
 cardShow(q.soru,'<p>'+q.neden+'</p><p>'+q.oneri+'</p><small>'+q.ilgili.join(' · ')+(focus.length?'':' · Etkin yol yok')+'</small>')
}
let faces=names.map(n=>{
 let po=P.zones.find(z=>z.id===zoneId(n)).poly
 return P.walls.filter(w=>nodes.some(p=>p.oda===n&&p.yuz.split('/')[0]===w.id)||po.some((v,i)=>{
 let u=po[(i+1)%po.length],j=w.axis==='x'?0:1,k=1-j
 return u[k]===v[k]&&Math.min(Math.abs(w.a0-v[k]),Math.abs(w.a1-v[k]))<=8&&Math.min(w.r1,Math.max(v[j],u[j]))-Math.max(w.r0,Math.min(v[j],u[j]))>5
 })).map(w=>{
 let j=w.axis==='x'?0:1,a=po.map(v=>v[j]),extra=nodes.filter(p=>p.oda===n&&p.yuz.split('/')[0]===w.id).map(p=>p[w.axis])
 let r0=Math.min(Math.max(w.r0,Math.min(...a)),...extra.map(x=>x-5)),r1=Math.max(Math.min(w.r1,Math.max(...a)),...extra.map(x=>x+5))
 return {...w,r0,r1,ops:w.ops.filter(o=>o.r1>r0&&o.r0<r1).map(o=>({...o,r0:Math.max(r0,o.r0),r1:Math.min(r1,o.r1)}))}
 })
})
function wallName(w,n){
 let a=nodes.filter(q=>q.oda===n&&q.yuz.split('/')[0]===w.id),labels=a.map(q=>q.ad+' '+(D.k.find(k=>k.id===q.id)?.cerceve||'')).join(' ')
 let j=w.axis==='x'?1:0,poly=P.zones.find(z=>z.id===zoneId(n)).poly
 let positive=a.length?a[0].yuz.endsWith('a1'):poly.reduce((s,t)=>s+t[j]-(w.a0+w.a1)/2,0)>0
 let dir=j?(positive?'Güney':'Kuzey'):(positive?'Doğu':'Batı')
 if(/yatak/i.test(labels))return 'Yatak başı duvarı'
 if(/TV ünitesi/.test(labels))return 'TV duvarı'
 if(/Tezgâh/.test(labels))return 'Tezgâh duvarı'
 let type=/Dağıtım panosu/.test(labels)?"pano":w.id.startsWith("PR_")?"korkuluk":/Makine|Çamaşır makine/.test(labels)?'makine':/Şifonyer/.test(labels)?'şifonyer':/Ayna/.test(labels)?'ayna':w.ops.some(o=>o.tip==='pencere')?'pencere':w.ops.length?'kapı':''
 return dir+(type?' · '+type:'')+' duvarı'
}
function wallSelectors(){
 content(3).innerHTML='<select id="roomT">'+opts(names,room)+'</select><select id="wallT">'+opts(faces[room].map(w=>wallName(w,names[room])),wi)+'</select>'+btn('wall','Açılımı göster','active')
}
function wall(){
 let w=faces[room][wi],ax=w.axis,j=ax==='x'?0:1,perp=ax==='x'?'y':'x',list=nodes.filter(p=>p.oda===names[room]&&p.yuz.split('/')[0]===w.id).sort((a,b)=>a[ax]-b[ax]),side=list[0]?.yuz.split('/')[1]||(P.zones.find(z=>z.id===zoneId(names[room])).poly.reduce((sum,v)=>sum+v[1-j]-(w.a0+w.a1)/2,0)>0?'a1':'a0'),flip=(ax==='x')===(side==='a1'),width=w.r1-w.r0,s=Math.min(800/width,1.04),X=v=>50+s*(flip?w.r1-v:v-w.r0),Y=z=>340-z*s
 let rect=(a,b,z,h,fill)=>'<rect x="'+Math.min(X(a),X(b))+'" y="'+Y(h)+'" width="'+s*(b-a)+'" height="'+(h-z)*s+'" fill="'+fill+'" stroke="#9ED6DA"/>'
 let svg='<svg viewBox="0 0 900 403"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#93aab2"/></pattern></defs>'+rect(w.r0,w.r1,0,P.H,'none')
 let edges=[w.r0,w.r1]
 for(let o of w.ops){edges.push(o.r0,o.r1);svg+=rect(o.r0,o.r1,o.sill,o.head,'#31454e')+'<text x="'+X((o.r0+o.r1)/2)+'" y="'+Y((o.sill+o.head)/2)+'" fill="white" text-anchor="middle">'+o.id+'</text>'}
 for(let c of P.cols){let l=Math.max(w.r0,c[ax+0]),h=Math.min(w.r1,c[ax+1]);if(h>l&&c[perp+0]<=w.a1&&c[perp+1]>=w.a0){edges.push(l,h);svg+=rect(l,h,0,P.H,'url(#hatch)')}}
 for(let {koseler:[a,b]} of D.g)if([a,b].every(p=>p[1-j]>=w.a0-3&&p[1-j]<=w.a1+3)&&Math.min(a[j],b[j])<=w.r1&&Math.max(a[j],b[j])>=w.r0)svg+='<path stroke="#F2C36B" stroke-width="2" stroke-dasharray="5 2" d="M'+X(Math.max(w.r0,Math.min(w.r1,a[j])))+' '+Y(a[2])+'L'+X(Math.max(w.r0,Math.min(w.r1,b[j])))+' '+Y(b[2])+'"/>'
 let lastX=-10
 let sorted=[...list].sort((a,b)=>X(a[ax])-X(b[ax]))
 sorted.forEach((p,i)=>{
 let x=X(p[ax]),y=Y(p.z),l=Math.min(866-(sorted.length-1-i)*44,Math.max(lastX+44,x)),h=26
 lastX=l;svg+='<g data-t="p:'+p.id+'"><path d="M'+x+' '+y+'V'+(Y(P.H)-4)+'L'+l+' 32" fill="none" stroke="#9ED6DA" stroke-width="1"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#F2C36B" stroke="#122024"/><text text-anchor="middle" x="'+l+'" y="'+h+'" fill="#fff">'+p.id+'</text></g>'
 })
 svg+='<path d="M50 374h'+s*100+'m0 -6v12M50 368v12" stroke="#9ED6DA"/><text x="'+(60+s*100)+'" y="380" fill="#9ED6DA">1 m</text></svg>'
 paper.innerHTML=btn('hide','×')+btn('print','Yazdır')+btn('face:'+(list[0]?.id||''),'Yakından bak')+'<h2>'+names[room]+' · '+wallName(w,names[room])+'</h2><small>'+D.badge+' · '+F(width)+' × '+F(P.H)+' cm</small>'+'<div class="draft">'+svg+'</div><table><tr><th>Nokta</th><th>Zemin cm</th><th>Yakın kenar cm</th></tr>'+list.map(p=>'<tr data-t="p:'+p.id+'"><td>'+p.id+' · '+p.ad+'</td><td>'+F(p.z)+'</td><td>'+F(Math.min(...edges.map(x=>Math.abs(p[ax]-x))))+'</td></tr>').join('')+'</table>'
 card.hidden=true;paper.hidden=false;paper.scrollTop=0;paper.scrollLeft=0
}
function section(i){
 if(i===7)heating()
 root.classList.remove("loadingT")
 tab=i;schedule();card.hidden=paper.hidden=true
 root.querySelectorAll('aside>details').forEach(d=>d.open=d.id==='t'+i)
 root.querySelectorAll('.tabs button').forEach((b,j)=>b.classList.toggle('active',b.dataset.t==='tab:'+i))
 sheet.scrollTop=m||i<0?0:$('#t'+i).offsetTop-$('header').offsetHeight
}
root.querySelectorAll('aside>details>summary').forEach(s=>s.onclick=e=>{let i=+s.parentNode.id.slice(1);e.preventDefault();section(tab===i?-1:i)})
let closed=false
function close(){
 if(closed)return
 closed=true
 document.querySelector('#ty .back')?.click()
 ro.disconnect();cancelAnimationFrame(raf);root.remove();scene.children.forEach(o=>{o.material.dispose();o.dispose?.()});geo.dispose?.();r.dispose();r.forceContextLoss()
 if(!prior)saved()
 Object.assign(v,oldTurn);d.copy(oldD);Q.scene.background=bg;Q.renderer.toneMappingExposure=exp
 render(true);delete window.TES
}
root.onchange=e=>{
 let i=e.target.selectedIndex
 switch(e.target.id){
 case 'scenario':sc=Math.floor(sc/6)*6+i;load();break
 case 'heat':sc=i*6+sc%6;load();break
 case 'roomT':room=i;wi=0;wallSelectors();wall();break
 case 'wallT':wi=i;wall();break
 default:mode=i;rebuild();draw()
 }}
root.onclick=e=>{
 let b=e.target.closest('[data-t]');if(!b)return
 let [a,i,k]=b.dataset.t.split(':')
 switch(a){
 case 'wires':content(7).querySelectorAll('.active').forEach(b=>b.classList.remove('active'));strong=!strong;b.textContent=strong?'Hatları kıs':'Hatları göster';choose('');panel();heating();break
 case 'place':near(i);break
 case 'room':roomList(+i);$('[data-t="room:'+i+'"]').scrollIntoView({block:'start'});break
 case 'zone':choose('IK'+i,[i],[]);heating();panel();$('[data-t="zone:'+i+'"]').scrollIntoView({block:'start'});break
 case 'loop':choose('su:'+i);heating();break
 case 'water':near(i,null,false,{heat:true,collector:i==='collector'});break
 case 'help':{let el=$('.legend div');el.hidden=!el.hidden;break}
 case 'sections':section(-1);break
 case 'exit':close();break
 case 'tab':section(+i);break
 case 'reset':content(7).querySelectorAll('.active').forEach(b=>b.classList.remove('active'));root.classList.remove('loadingT');choose('');panel();heating();sheet.scrollTop=0;break
 case 'hide':card.hidden=paper.hidden=true;break
 case 'top':card.hidden=paper.hidden=true;fit();draw();break
 case 'load':root.classList.add('loadingT');$('#loads').scrollIntoView({block:'end'});break
 case 'line':choose(i,pts(i).map(p=>p.id));panel();$('[data-t="line:'+i+'"]').scrollIntoView({block:'center'});break
 case 'face':near(i,null,true,{w:faces[room][wi],room:names[room]});break
 case 'key':near(i);break
 case 'p':near(i,k);break
 case 'q':question(+i);break
 case 'wall':wall();break
 case 'print':window.print()
 }}
let handle=$('.handle2')
handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId)
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId)){let h=Math.max(115,Math.min(H*.38,H-e.clientY));sheet.style.height=h+'px';root.style.setProperty('--sheet',h+'px');fit();schedule()}}
window.TES={wallName,near,D,faces,section,draw,point,key,wall,get ids(){return ids},get count(){return highlight.size},get inside(){return inside},get hits(){return hits}}
panel();wallSelectors();section(5);choose('')
const ro=new ResizeObserver(()=>root.style.setProperty('--head',$('header').offsetHeight+'px'));ro.observe($('header'))
}
