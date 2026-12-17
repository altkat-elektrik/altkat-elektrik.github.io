let styles
export async function show(opts){
 const {D,P,Q,root,id,dev,all,zoneId,F,names,furn}=opts
 if(!styles){
 let l=document.createElement('link');l.rel='stylesheet';l.href=new URL('./prova_tesisat_yakin.css',import.meta.url)
 styles=new Promise((ok,no)=>{l.onload=ok;l.onerror=()=>{styles=null;no(Error('Stil'))}});document.head.append(l)
 }
 await styles;await Promise.all([document.fonts.load('14px Plex'),document.fonts.load('600 14px Y')]);if(!root.isConnected)return
 function emptyFace({w,room}){
 let j=w.axis==='x'?0:1,v=P.zones.find(z=>z.id===zoneId(room)).poly
 let side=v.reduce((sum,t)=>sum+t[1-j]-(w.a0+w.a1)/2,0)>0?'a1':'a0'
 return {oda:room,yuz:w.id+'/'+side,[w.axis]:(w.r0+w.r1)/2,[j?'x':'y']:w[side],z:P.H/2,yollar:[]}
 }
 const collector=opts.face?.collector,heat=opts.face?.heat
 const p=collector?{oda:'Çamaşır',yuz:'D4/a0',x:190,y:802,z:50,yollar:[]}:D.p[id]||emptyFace(opts.face),k=D.k.find(o=>o.id===id),lamp=k?.armaturler.map(i=>D.p[i]).filter(Boolean)||[],paths=p.yollar.filter(y=>!dev||y.d===dev),cir=paths[0]?.d||'DB',a=D.d[cir]
 const [wall,side]=p.yuz.split('/'),w=P.walls.find(w=>w.id===wall),ax=w?.axis||'y',j=ax==='x'?0:1,perp=j?'x':'y',sign=p.yuz.startsWith('ada')?(Q.devicesB.items[id]?.f.dx||1):side==='a0'?-1:1
 const cm=v=>v==null?"—":(+v.toFixed(5)).toLocaleString('tr-TR',{maximumFractionDigits:1})
 const faceName=w?opts.wallName(w,p.oda):p.yuz.startsWith('ada')?'Ada':p.yuz
 const hue=d=>({L1:'#54dff5',L2:'#ff91b6',L3:'#b7ef8c','3N':'#bba1ff'}[D.d[d]?.besleme]||'#d2adff')
 const xyz=q=>[q.x,q.y,q.z],u=xyz(p),nodes=Object.values(D.p).filter(q=>q.oda===p.oda&&q.yuz===p.yuz&&q!==p)
 const edges=w?[[w.r0,'Duvar ucu'],[w.r1,'Duvar ucu'],...w.ops.flatMap(o=>[[o.r0,o.id],[o.r1,o.id]])]:P.zones.find(z=>z.id===zoneId(p.oda)).poly.map(v=>[v[j],'Oda sınırı'])
 for(let c of P.cols)if(w&&c[perp+0]<=w.a1&&c[perp+1]>=w.a0)for(let x of [c[ax+0],c[ax+1]])if(x>=w.r0&&x<=w.r1)edges.push([x,'Kolon'])
 const [[edge,label],[edge2,label2]]=edges.sort(([x],[y])=>Math.abs(x-u[j])-Math.abs(y-u[j])),dist=+Math.abs(edge-u[j]).toFixed(5)
 const right=(edge-u[j])*(j?-1:1)*sign>0
 const refer=label==='Kolon'?'kolondan':/^Y?P\d/.test(label)?'pencereden':w?.ops.some(o=>o.id===label)?'kapı kasasından':'köşeden'
 const branch=paths.filter(y=>y.box&&y.metre!=null).sort((a,b)=>a.metre-b.metre)[0],junction=D.b.find(b=>b.id===branch?.box)
 const boxName=junction&&junction.label+' · '+cm(branch.metre)+' m',hint='Buat sayısı ve yeri mühendis kararı'
 const groups=k?.gruplar||[],qs=D.q.filter(q=>q.ilgili.includes(id)||q.ilgili.includes(cir))
 const W=innerWidth,m=W<=720&&innerHeight>W,box=document.createElement('section')
 box.id='ty';box.innerHTML=`<div class="film"><canvas></canvas><i class="pulse" hidden></i></div>
 <nav><button class="back">‹ Çık</button><span>${p.oda.toLocaleUpperCase('tr')} / ${faceName.toLocaleUpperCase('tr')}</span><button class="center">Ortala</button></nav>
 <aside><div class="row"><h2>${id} · ${p.tur==='termostat'?p.ad:k?k.cerceve+' · Tuş':p.tur+' · '+p.ad}</h2><small>${[cir,...k?.devreler||[]].join(' / ')}</small></div>
 <div class="pair"><div><strong>${cm(p.z)}</strong> cm<br>Bitmiş zeminden<br>(betondan ${cm(p.hamZ)} cm)</div><div><b>${cm(dist)} cm ${right?'→':'←'}</b><br>${right?'Sağdaki':'Soldaki'} ${refer}</div></div>
 ${junction?'<small title="'+hint+'">Buat: '+boxName+'</small>':''}
 <label>Eşya <output>35%</output></label><input type="range" aria-label="Eşya" min="0" max="100" value="35"><div class="row ends">yok <span>tam</span></div>
 <details><summary>Ayrıntı</summary><p>${p.tur==='termostat'?'Isıtma kumandası · öneri · kolektör':'Elektrik hattı · '+p.ad} · ${p.yuz} · ${label2} kenarı ${cm(Math.abs(edge2-u[j]))} cm</p>${[...paths,...lamp.flatMap(q=>q.yollar)].map(y=>{let a=D.d[y.d];return '<p>'+[y.d,a?.besleme,a?.sigortaA&&F(a.sigortaA)+' A',a?.kablo,F(y.m)+' m'].filter(Boolean).join(' · ')+'<br>'+[...new Set(y.g.map(i=>D.g[i].ortam))].join(' → ')+(a?.tarama?' · ΔU %'+F(a.yuzde)+' · incele':'')+'</p>'}).join('')}${qs.map(q=>'<p>'+q.soru+'</p>').join('')}${D.w.some(x=>x[0]===id)?'<p>Yerden ısıtma kesişimi</p>':''}</details>
 <footer>Öneri · mühendis onaylayacak<button class="play">▶ İzle</button></footer></aside>`
 if(heat)box.classList.add('waterView')
 if(collector){
 box.querySelector('.row').innerHTML='<h2>Kolektör dolabı · Çamaşır</h2>'
 box.querySelector('.pair').innerHTML='<div>Kuzey duvarı<br>x 150–230 cm</div><div>Bitmiş zeminden<br>20–80 cm</div>'
 box.querySelector('details').hidden=true
 }
 if(heat)box.querySelector('label').insertAdjacentHTML('beforebegin','<small style="color:#ffb596;display:block">Isıtma borusu · su　Gidiş / dönüş</small>')
 if(!id)box.querySelector('aside').innerHTML='<h2>'+p.oda+' · '+faceName+'</h2><p>Bu duvar yüzünde kayıtlı nokta yok.</p><label>Eşya <output>35%</output></label><input aria-label="Eşya" type="range" value="35"><footer>Öneri · mühendis onaylayacak</footer>'
 box.insertAdjacentHTML('beforeend','<button class="finish">Tesisatı kapat ×</button>')
 if(m)box.querySelector('footer').prepend(box.querySelector('.finish'))
 box.querySelector('.finish').onclick=()=>root.querySelector('[data-t=exit]').click()
 document.body.append(box)
 const $=s=>box.querySelector(s),film=$('.film'),cv=$('canvas'),ctx=cv.getContext('2d'),H=innerHeight-(m?$('aside').offsetHeight:0),R=Math.min(devicePixelRatio,2)
 film.style.height=H+'px';cv.width=W*R;cv.height=H*R;ctx.scale(R,R)
 const {cam,r,zone,update,capture,light,u:uniform}=B.E,T=Q.threeB,V=([x,y,z])=>new T.Vector3(-x,z,-y)
 const ceiling=p.yuz==='tavan',island=p.yuz.startsWith('ada'),angled=ceiling||island
 let roll,pitch,local=new Set()
 let images=[],front,empty,project,scale,camXYZ
 // Her iki tam çözünürlüklü geçişi aynı bakıştan al. Prova kamerasını hemen geri ver.
 function daylight(){
 const depthRT=new T.WebGLRenderTarget(1,1),linearRT=new T.WebGLRenderTarget(1,1)
 depthRT.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const solid=new T.MeshBasicMaterial({side:T.DoubleSide})
 const depthScene=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const readDepth=new T.ShaderMaterial({uniforms:{mapZ:{value:depthRT.depthTexture},inverse:{value:cam.projectionMatrixInverse}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'uniform sampler2D mapZ;uniform mat4 inverse;varying vec2 v;void main(){vec4 p=inverse*vec4(v*2.-1.,texture2D(mapZ,v).r*2.-1.,1.);float d=clamp(floor(-p.z/p.w*32.+.5),0.,65535.);gl_FragColor=vec4(floor(d/256.),mod(d,256.),0.,255.)/255.;}'})
 // Panel çizicisine verilen geometri kimlikleri panelin kendi Three örneğinden gelmeli.
 let PanelGeometry
 Q.furn.traverse(o=>{
 if(PanelGeometry||!o.isMesh)return
 let proto=Object.getPrototypeOf(o.geometry)
 while(Object.getPrototypeOf(proto)?.isBufferGeometry)proto=Object.getPrototypeOf(proto)
 if(o.geometry.type==='BufferGeometry')PanelGeometry=proto.constructor
 })
 const Geo=PanelGeometry||T.BufferGeometry
 let quad=new T.Mesh(new Geo().copy(new T.PlaneGeometry(2,2)),readDepth);depthScene.add(quad)
 function depth(){
 let width=cv.width,height=cv.height,buf=new Uint8Array(width*height*4),z=new Float32Array(width*height)
 depthRT.setSize(width,height);linearRT.setSize(width,height)
 let prev=Q.scene.overrideMaterial
 try{Q.scene.overrideMaterial=solid;r.setRenderTarget(depthRT);
 const gl=r.getContext()
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Derinlik hedefi kurulamadı')
 r.render(Q.scene,cam)
 r.setRenderTarget(linearRT)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Okuma hedefi kurulamadı')
 r.render(depthScene,screen);r.readRenderTargetPixels(linearRT,0,0,width,height,buf)
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){let k=4*((height-j-1)*width+i);z[j*width+i]=(buf[k]*256+buf[k+1])/32}
 return z
 }catch(err){throw err}finally{Q.scene.overrideMaterial=prev;r.setRenderTarget(null)}
 }

 const old=Q.furn.visible,air=Q.air.visible
 try{
 for(let n of [0,1]){
 Q.furn.visible=!!n;Q.air.visible=!!n
 r.shadowMap.needsUpdate=true;Q.render()
 let c=document.createElement('canvas');c.width=cv.width;c.height=cv.height
 c.getContext('2d').drawImage(r.domElement,0,0,c.width,c.height);images.push(c)
 if(n)front=depth();else empty=depth()
 }
 }finally{Q.furn.visible=old;Q.air.visible=air;r.shadowMap.needsUpdate=true
 depthRT.dispose();linearRT.dispose();solid.dispose();readDepth.dispose();quad.geometry.dispose()}
 }
 function room(){
 const old=cam.clone(),turn={...Q.turnView},day=uniform.day.value,bg=Q.scene.background,ex=r.toneMappingExposure,restore=Q.saveView()
 try{
 if(Q.orbit)Q.around()
 let z=zoneId(p.oda),loc,score=Infinity
 const end=paths[0]?.g.at(-1),terminal=D.g[end]?.koseler[0]||u
 const aim=lamp.length?Math.max(240,...lamp.map(q=>(q[perp]-p[perp])*sign+145)):205
 const center=lamp.length?(p[ax]+lamp[0][ax])/2:p[ax]+(j?1:-1)*sign*(m?20:23)
 for(let d=55;d<=450;d+=5)for(let l=-260;l<=260;l+=10){
 let point=[0,0,160];point[j]=center+l;point[1-j]=p[perp]+d*sign
 let cost=Math.abs(aim-d)+Math.abs(l)*1.6
 if(ceiling){
 point=[p.x+l,p.y+d-250,150]
 let dx=point[0]-p.x,dy=point[1]-p.y
 cost=Math.abs(Math.hypot(dx,dy)-235)+.32*Math.abs(Math.abs(dx)-Math.abs(dy))-.26*dx+.15*dy
 let q=Math.hypot(terminal[0]-p.x,terminal[1]-p.y)
 if(q>60)cost+=((terminal[0]-p.x)*dx+(terminal[1]-p.y)*dy)/q
 }else if(island){
 point=[p.x+d*sign,p.y+l,160]
 cost=Math.abs(d-(p.z?145:220))+Math.abs(l)*1.3
 }
 if(cost>=score||Q.zone(point[0],point[1])!==z)continue
 if(P.walls.some(w=>{let t=w.axis==='x'?0:1;return point[t]>w.r0-5&&point[t]<w.r1+5&&point[1-t]>=w.a0-5&&point[1-t]<=w.a1+5}))continue
 if(Q.blocks.some(([a,b,c,d])=>point[0]>a-10&&point[0]<b+10&&point[1]>c-10&&point[1]<d+10))continue
 loc=point;score=cost
 }
 loc??=[...B.rooms[p.oda].slice(0,2),ceiling?150:160];camXYZ=loc
 const depth=Math.max(55,Math.abs(loc[1-j]-p[perp])),target=[...u];target[j]=loc[j];target[2]=160
 if(!w){target[j]=u[j];target[2]=p.z}
 cam.position.copy(V(loc));cam.lookAt(V(target));cam.aspect=W/H;cam.clearViewOffset()
 cam.fov=2*Math.atan((lamp.length?Math.max(240,depth*.95):Math.max(m?155:128,(160-p.z)/.91))/depth)*180/Math.PI
 if(w&&!lamp.length&&p.z<100)cam.setViewOffset(W,H,0,H*Math.max(0,(160-p.z)/(2*depth*Math.tan(cam.fov*Math.PI/360))-.315),W,H)
 if(lamp.length&&w)cam.setViewOffset(W,H,0,-H*(m?.18:.115),W,H)
 if(angled){
 let yaw=Math.atan2(p.x-loc[0],p.y-loc[1])
 if(ceiling&&Math.hypot(terminal[0]-p.x,terminal[1]-p.y)>60){
 let delta=Math.atan2(terminal[0]-loc[0],terminal[1]-loc[1])-yaw
 yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*.5
 }
 cam.rotation.set((ceiling?29:-35)*Math.PI/180,yaw,0,'YXZ')
 cam.fov=m?86:78
 cam.setViewOffset(W,H,m?0:165,0,W,H)
 if(ceiling){
 // Düşey kaçışı önleyen kaydırmalı objektif. Görüntü merkezindeki ışın yukarı bakar.
 cam.rotation.set(0,yaw,0,'YXZ')
 let slope=Math.tan(26*Math.PI/180)
 cam.fov=m?93:86
 cam.setViewOffset(W,H,m?0:165,-H*slope/(2*Math.tan(cam.fov*Math.PI/360)),W,H)
 }
 }
 if(angled){
 // Noktanın bağlı olduğu kesintisiz tavan veya zemin kolunu kartın yanına sığdır.
 cam.updateMatrixWorld()
 let span=m?W:$('aside').getBoundingClientRect().left
 let bounds=[u]
 for(let path of paths)for(let i of [...path.g].reverse()){
 let g=D.g[i]
 if(!(island?/zemin|mobilya/:/korniş|tavan|armatür/).test(g.ortam)&&local.size)break
 if(g.koseler.some(v=>V(v).applyMatrix4(cam.matrixWorldInverse).z>=-12))break
 local.add(i);bounds.push(...g.koseler)
 }
 let ndc=bounds.map(v=>V(v).project(cam))
 let xx=ndc.map(q=>W*(1+q.x)/2),lo=Math.min(...xx),hi=Math.max(...xx)
 let factor=Math.max(1,(hi-lo)/(span-78))
 if(factor<2.1){
 let old=cam.view.offsetX
 let shift=Math.max(hi+old-(span-38-W/2)*factor-W/2,Math.min(lo+old-(38-W/2)*factor-W/2,old))
 cam.fov=Math.atan(factor*Math.tan(cam.fov*Math.PI/360))*360/Math.PI
 cam.setViewOffset(W,H,shift/factor,cam.view.offsetY/factor,W,H)
 }
 }
 let orientation=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ')
 roll=orientation.z*180/Math.PI;pitch=ceiling?Math.atan(-2*cam.view.offsetY/H*Math.tan(cam.fov*Math.PI/360))*180/Math.PI:orientation.x*180/Math.PI
 cam.near=.8;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 let eye=cam.clone();eye.updateMatrixWorld()
 project=v=>{let q=V(v).project(eye);return [(q.x+1)*W/2,(1-q.y)*H/2,q.z]}
 scale=H/(2*depth*Math.tan(cam.fov*Math.PI/360))
 zone(z);uniform.day.value=0;update(p.oda,Object.fromEntries(groups.map(g=>[g,1])),names,zoneId)
 if(!groups.length)return daylight()
 capture(.35)
 for(let n of [0,1]){
 light(.65,n)
 let c=document.createElement('canvas');c.width=cv.width;c.height=cv.height
 c.getContext('2d').drawImage(r.domElement,0,0,c.width,c.height);images.push(c)
 }
 }finally{
 restore();Object.assign(Q.turnView,turn);cam.copy(old);cam.updateMatrixWorld();Q.scene.background=bg;r.toneMappingExposure=ex;uniform.day.value=day;zone(zoneId(B.room()));update(B.room(),B.state,names,zoneId)
 }}
 let animation,zoom=1,dx=0,dy=0,track=[]
 function exit(){animation?.cancel();box.remove()}
 $('.back').onclick=exit
 // Gece geçişlerinde boş duvarların yansımasını bastır, eşyalı karede malzeme farkını koru.
 function night(){
 let cs=images.map(c=>c.getContext('2d')),frames=cs.map(c=>c.getImageData(0,0,cv.width,cv.height))
 let projected=project(u)
 let windows=(w?.ops||[]).filter(o=>o.tip==='pencere').map(o=>{
 let v=[...u];v[1-j]=w[side];v[j]=o.r0;v[2]=o.sill;let a=project(v);v[j]=o.r1;v[2]=o.head;let b=project(v)
 return [Math.min(a[0],b[0])*R,Math.max(a[0],b[0])*R,b[1]*R,a[1]*R]
 })
 let [bare,full]=frames.map(f=>f.data)
 for(let i=0;i<bare.length;i+=4){
 let l=full[i]*.24+full[i+1]*.66+full[i+2]*.1
 if(groups.length){
 for(let n=0;n<3;n++){bare[i+n]*=[.18,.21,.28][n];full[i+n]=full[i+n]*[.56,.58,.64][n]-19}
 continue
 }
 let pixel=i/4,changed=empty[pixel]-front[pixel]>1.5
 let outside=windows.some(([x0,x1,y0,y1])=>pixel%cv.width>=x0&&pixel%cv.width<=x1&&pixel/cv.width>=y0&&pixel/cv.width<=y1)
 let exterior=!changed&&outside,gain=exterior?.22:changed?2.02-.83*Math.max(0,Math.min(1,(l-127)/68)):1.19
 let focus=projected,dx=(pixel%cv.width/R-focus[0])/W,dy=(pixel/cv.width/R-focus[1])/H
 let work=Math.exp(-4*(dx*dx+dy*dy*.48))
 let exposure=exterior?2.5:(m?.554+.192*work+.2*Math.max(0,dy):.30+.446*work-.094*Math.max(0,1-l/70)-.055*Math.exp(-24*dy*dy-30*(dx+.225)**2))
 let base=.24*bare[i]+.66*bare[i+1]+.1*bare[i+2]
 for(let n=0;n<3;n++){
 bare[i+n]=outside?base*[.115,.155,.205][n]:bare[i+n]*[.115,.175,.265][n]
 bare[i+n]*=exposure
 full[i+n]=Math.min(255,l*gain+(full[i+n]-l)*(exterior?.132:1.9)-9)*exposure
 }
 }
 // Otomatik pozlama, çıplak ve eşyalı geçişlere aynı kazanç.
 let sum=0,N=0
 for(let i=0;i<bare.length;i+=64){sum+=.65*(bare[i]*.2126+bare[i+1]*.7152+bare[i+2]*.0722)+.35*(full[i]*.2126+full[i+1]*.7152+full[i+2]*.0722);N++}
 let factor=(m?64:53)/Math.max(1,sum/N)
 for(let i=0;i<bare.length;i+=4)for(let n=0;n<3;n++){bare[i+n]=Math.min(211,bare[i+n]*factor);full[i+n]=Math.min(225,full[i+n]*factor)}
 front=empty=null
 cs.forEach((c,i)=>c.putImageData(frames[i],0,0))
 }
 try{room();night()}catch(e){exit();throw e}
 const [x,y]=project(u),clamp=(t,min,max)=>Math.max(min,Math.min(max,t)),gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 box.dataset.pose=JSON.stringify({camXYZ,groups,scale,x,y,roll,pitch,angled})
 function line(a,b,c,t=1){
 ctx.beginPath();ctx.moveTo(...a.slice(0,2));ctx.lineTo(...b.slice(0,2));ctx.strokeStyle=c;ctx.lineWidth=t;ctx.stroke()
 }
 function halo(x,y,r,c){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
 let labels=[],tags=[]
 const clash=(a,b)=>a[0]<b[0]+b[2]+2&&b[0]<a[0]+a[2]+2&&a[1]<b[1]+b[3]+2&&b[1]<a[1]+a[3]+2
 const reserved=[$('nav'),$('aside')].map(e=>{let b=e.getBoundingClientRect();return [b.left,b.top,b.width,b.height]})
 const busy=b=>reserved.some(a=>clash(a,b))||labels.some(a=>clash(a,b))||tags.some(([i,j,n])=>clash([i,j,n,18],b))
 function text(s,x,y,c='white',size=14){
 const width=s.length*size*.61+6
 x=clamp(x,4+width/2,W-4-width/2);y=clamp(y,size+5,H-6)
 let b=[x-width/2,y-size-2,width,size+6]
 let move=[0,21,-21,42,-42,63,-63].find(d=>b[1]+d>0&&b[1]+b[3]+d<H+2&&!busy([b[0],b[1]+d,width,b[3]]))
 if(move===undefined)return false
 b[1]+=move;y+=move;labels.push(b)
 if(c==='white')c='#e0f3f5'
 ctx.save();ctx.fillStyle=c;ctx.font=size+'px Plex';ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='#0b1b23dd';ctx.lineWidth=4;ctx.strokeText(s,x,y);ctx.fillText(s,x,y);ctx.restore();return true
 }
 function glow(x,y,rx,ry,col,alpha){
 ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);ctx.globalCompositeOperation='screen'
 let g=ctx.createRadialGradient(0,0,0,0,0,1)
 for(let [r,v] of [[0,1],[.22,.72],[.55,.24],[.8,.05],[1,0]])g.addColorStop(r,'rgba('+col+','+v*alpha+')')
 ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 function pipe(A,B,cut,warm){
 let len=gap(A,B);if(len<.4)return
 ctx.save();ctx.translate(...A.slice(0,2));ctx.rotate(Math.atan2(B[1]-A[1],B[0]-A[0]))
 let s=clamp(2*scale,3,10),h=s*2.65
 if(cut){
 let lip=(l,side)=>side*(h+.55*Math.sin(l*.69)+.65*Math.sin(l*2.4+side)+.42*Math.cos(l*.17))
 ctx.save();ctx.beginPath()
 for(let l=0;l<len;l+=1.5)ctx.lineTo(l,lip(l,1))
 for(let l=len;l>=0;l-=1.5)ctx.lineTo(l,lip(l,-1))
 ctx.closePath();ctx.strokeStyle='#c6ae95';ctx.lineWidth=1.2;ctx.stroke();ctx.clip()
 ctx.fillStyle='#483633';ctx.fillRect(0,-h-4,len,2*h+8)
 for(let l=0,i=0;l<len;i++){
 let n=s*(3.5+.5*Math.cos(i*9))
 ctx.fillStyle=['#a66d53','#80503e','#975946','#935744'][i%4];ctx.fillRect(l,-h-3,n-1,2*h+6);l+=n
 }
 for(let side of [-1,1])for(let l=1;l<len;l++)line([l-1,lip(l-1,side)],[l,lip(l,side)],l%4?'#b89b83':'#74503f',1.7)
 let g=ctx.createLinearGradient(0,-h,0,h)
 ;['#000a','#0000','#0000','#0009'].forEach((v,i)=>g.addColorStop(i/3,v))
 ctx.fillStyle=g;ctx.fillRect(0,-h,len,h*2);ctx.restore()
 }
 let color=p.tur==='termostat'?'#43ffbf':warm?'#ffbe63':'#39ecff'
 ctx.shadowColor=color;ctx.shadowBlur=16*R;line([0,0],[len,0],color,s)
 ctx.shadowBlur=5*R
 let g=ctx.createLinearGradient(0,-s/2,0,s/2)
 ;(p.tur==='termostat'?['#067558','#45ffb3','#a0ffe3','#129264']:warm?['#a85f22','#ffce79','#fff1ba','#b96b31']:['#1b7f92','#4fc8dc','#68eaff','#126c82']).forEach((v,i)=>g.addColorStop(i/3,v))
 line([0,0],[len,0],g,s);line([0,-s*.15],[len,-s*.15],'#ffffff',2.35)
 ctx.shadowBlur=0
 if(cut)for(let l=s*4;l<len-s*2;l+=s*23){
 let g=ctx.createLinearGradient(0,-s*1.6,0,s*1.6)
 ;['#142430','#5e7e89','#d5f2f7','#213746','#152831'].forEach((v,i)=>g.addColorStop(i/4,v))
 ctx.fillStyle=g;ctx.fillRect(l,-1.6*s,s,3.2*s)
 for(let b of [-1,1]){ctx.fillStyle='#d2e0df';ctx.beginPath();ctx.arc(l+s/2,b*s*1.24,s*.21,0,7);ctx.fill()}
 }
 ctx.restore()
 }
 function draw(){
 labels=[];track=[];let opacity=+$('input').value/100;$('output').textContent=Math.round(opacity*100)+'%'
 ctx.drawImage(images[0],0,0,W,H);ctx.globalAlpha=opacity;ctx.drawImage(images[1],0,0,W,H);ctx.globalAlpha=1
 let vg=ctx.createRadialGradient(x,y,0,x,y,W*.77);vg.addColorStop(0,'#ffe6c213');vg.addColorStop(.5,'#111c2700');vg.addColorStop(1,'#070f213a');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H)
 if(!id)return
 let route=[...paths,...lamp.flatMap(q=>q.yollar)],sel=new Set(route.flatMap(o=>o.g))
 ctx.save();ctx.globalAlpha=.32;ctx.shadowBlur=2*R
 for(let i of new Set(nodes.flatMap(q=>q.yollar.flatMap(y=>y.g)))){
 let g=D.g[i];if(sel.has(i)||!g.koseler.every(v=>Math.abs(v[1-j]-u[1-j])<6))continue
 ctx.shadowColor=hue(g.devreler[0]);line(...g.koseler.map(project),ctx.shadowColor,1)
 }
 for(let q of nodes){
 let [a,b]=project(xyz(q));ctx.fillStyle=ctx.shadowColor=hue(q.yollar[0]?.d);ctx.beginPath();ctx.arc(a,b,2.3,0,7);ctx.fill()
 }
 ctx.restore()
 let unit=Math.max(1.5,scale)
 if(/tezgâh/i.test(faceName))glow(x-32*unit,y,94*unit,40*unit,'219,114,38',.16)
 glow(x,y+20*unit,unit*31,unit*6,'65,219,255',.25)
 glow(x,y-32*unit,unit*26,unit*9,'55,223,246',.23)
 for(let q of lamp){
 let [a,b,z]=project(xyz(q));if(z>1||z< -1)continue
 glow(a,b,100,75,'255,184,88',.58);glow(a,b+H*.32,100,H*.25,'255,167,78',.19)
 }
 for(let col of P.cols.filter(c=>[...sel].some(i=>D.g[i].kolon===c.id))){
 let {x0:l,x1:r,y0:b,y1:t}=col
 let top=[[l,b],[r,b],[r,t],[l,t]]
 for(let i=0;i<4;i++){
 let a=top[i],b=top[(i+1)%4],pts=[[...a,0],[...b,0],[...b,P.H],[...a,P.H]].map(project)
 if(pts.some(q=>Math.abs(q[2])>1))continue
 ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle='#aec9d209';ctx.fill();ctx.strokeStyle='#bcd6dc68';ctx.lineWidth=1;ctx.stroke()
 }}
 if(heat){
 ctx.save();ctx.shadowBlur=8*R
 let pipes=[...D.heat.pipes]
 for(let [z,t] of [[60,'g'],[39,'d']]){
 pipes.push([[151,t==='g'?805:808,z],[229,t==='g'?805:808,z],t])
 D.heat.circuits.forEach(c=>{let pt=t==='g'?c.start[0]:c.end.at(-1);pipes.push([[...pt,z],[...pt,2],t])})}
 for(let [u,v,t] of pipes){
 let a=project(u),b=project(v);if([a,b].some(q=>Math.abs(q[2])>1))continue
 ctx.shadowColor=t==='g'?'#ff5935':'#ffad93';line(a,b,ctx.shadowColor,4);line(a,b,t==='g'?'#ffb772':'#ffded0',1.5);track.push([a,b])
 }
 ctx.restore()
 if(collector){text('Kolektör · su',x,y-65,'#ffdeb0');return}
 }
 let notes=new Map()
 for(let path of route){
 let prev
 for(let [index,i] of path.g.entries()){
 let g=D.g[i]
 if(angled&&!local.has(i))continue
 let [a,b]=g.koseler.map(v=>{
 let q=project(v)
 if(w&&g.ortam==='korniş içi'&&Math.abs(v[1-j]-w[side])<=14){
 let foot=[...v];foot[1-j]=w[side]
 q[0]=project(foot)[0]
 }
 return q
 })
 if(w&&g.koseler.some(v=>(v[1-j]-w[side])*sign< -4))continue
 if([a,b].some(q=>q[2]>1||q[2]<-1)||Math.min(a[0],b[0])>W||Math.max(a[0],b[0])<0||Math.min(a[1],b[1])>H||Math.max(a[1],b[1])<0)continue
 let next=D.g[path.g[index+1]]
 if(next?next.koseler.some(v=>String(v)===String(g.koseler[0])):prev&&gap(prev,b)<gap(prev,a))[a,b]=[b,a]
 let cut=w&&g.koseler[0][2]!==g.koseler[1][2]&&g.ortam.startsWith('duvar içi')&&g.koseler.every(v=>Math.abs(v[1-j]-u[1-j])<4)
 if(g.ortam==='korniş içi'&&!angled){
 line(a,b,'#0d232da0',unit*6+6);line(a,b,'#95b1b757',unit*6+3)
 line([a[0],a[1]+unit*3],[b[0],b[1]+unit*3],'#c9dedc73',1)
 }
 if((!angled||m||(a[0]+b[0])/2<reserved[1][0]-40)&&/korniş|asma tavan|tavan sıva|zemin borusu|mobilya/.test(g.ortam)){
 let label=g.tasiyici==='kolon önü'?'kolonun önünden · '+g.kolon:g.tasiyici==='kiriş önü'?g.ortam+' · kiriş önünden':g.ortam.startsWith('tavan sıva')?'tavan sıva altı · öneri':g.ortam
 if(g.ortam==='asma tavan içi'){
 let [[x0,y0],[x1,y1]]=g.koseler
 let area=(y0+y1)/2>=545?'Hol':(x0+x1)/2<366?'Mutfak':'Salon'
 if(area!==p.oda)label=area+' · '+label
 }
 let key=label
 if((a[0]+b[0])/2>=0&&(a[0]+b[0])/2<=W&&(!notes.has(key)||gap(a,b)>notes.get(key).length))notes.set(key,{label,length:gap(a,b),a,b,warm:!paths.includes(path)})
 }
 if(angled){
 // Ekran dışına uzanan güzergâhı kullanılabilir görüntü alanına kırp.
 let t0=0,t1=1
 for(let [k,lo,hi] of [[0,6,m?W-6:reserved[1][0]-12],[1,6,H-8]]){
 let d=b[k]-a[k]
 if(!d){if(a[k]<lo||a[k]>hi)t1=-1;continue}
 let l=(lo-a[k])/d,h=(hi-a[k])/d
 t0=Math.max(t0,Math.min(l,h));t1=Math.min(t1,Math.max(l,h))
 }
 if(t1<=t0)continue
 let at=t=>a.map((v,k)=>v+(b[k]-v)*t)
 ;[a,b]=[at(t0),at(t1)]
 }
 if(angled&&g.ortam==='korniş içi'){
 line(a,b,'#0d232da0',unit*6+6);line(a,b,'#95b1b757',unit*6+3)
 }
 if(gap(a,b)>1){
 let steps=Math.min(64,Math.ceil(gap(a,b)/(unit*5)))
 for(let n=0;n<steps;n++)glow(a[0]+(b[0]-a[0])*n/steps,a[1]+(b[1]-a[1])*n/steps,unit*20,unit*20,paths.includes(path)?'19,204,249':'255,168,65',.084)
 }
 pipe(a,b,cut,!paths.includes(path));track.push([a,b]);prev=b
 }}
 let taken=[]
 for(let {label,a,b,warm} of [...notes.values()].sort((a,b)=>b.length-a.length)){
 let h=(a[1]+b[1])/2,t=(a[0]+b[0])/2,half=label.length*3.1
 if(t<0||t>W||h<0||h>H||gap(a,b)<2)continue
 let vertical=Math.abs(b[1]-a[1])>Math.abs(b[0]-a[0])*2
 let cx=clamp(t+(vertical?(t>W/2?-1:1)*(half+12):0),half+4,W-half-4)
 for(let dy of [-14,21,-30,37,53,-46,70,-63,87,-80,102]){
 let cy=h+dy
 if(Math.hypot(Math.max(0,Math.abs(cx-x)-half),Math.max(0,Math.abs(cy-y)-13))<80)continue
 if(cy<16||cy>H-10||cy<70&&cx-half<320||taken.some(([u,v,n])=>Math.abs(cx-u)<half+n+4&&Math.abs(cy-v)<15))continue
 if(track.some(([u,v])=>{
 let dx=v[0]-u[0],dy=v[1]-u[1]
 if(Math.min(u[0],v[0])>cx+half+3||Math.max(u[0],v[0])<cx-half-3)return false
 let y1=u[1]+dy*clamp((cx-half-3-u[0])/(dx||.001),0,1),y2=u[1]+dy*clamp((cx+half+3-u[0])/(dx||.001),0,1)
 return Math.min(y1,y2)<cy+5&&Math.max(y1,y2)>cy-13
 }))continue
 text(label,cx,cy,warm?'#ffdc98':'#94efff',10);taken.push([cx,cy,half]);break
 }}
 for(let q of lamp){let [a,b,c]=project(xyz(q));if(c<1&&c>-1){halo(a,b,55,'#ffdc91b0');text(q.id+' · '+q.ad,a,b+28,'#ffdf96',12)}}
 if(junction){
 let [bx,by,bz]=project(junction.xyz),max=m?W:reserved[1][0],off=Math.abs(bz)>1||bx<10||by<54||bx>max-10||by>H-12
 let dir=bz>1?-1:1,arrow=Math.abs(bx-W/2)>Math.abs(by-H/2)?((bx-W/2)*dir>0?'→':'←'):((by-H/2)*dir>0?'↓':'↑')
 let msg=off?arrow+' Buat '+junction.label+' · '+junction.yer+' · '+cm(branch.metre)+' m':'□ Buat '+junction.label
 let cx=clamp(off&&arrow==='←'?0:off&&arrow==='→'?max:bx,msg.length*3.5+8,max-msg.length*3.5-8)
 if(!off){ctx.strokeStyle='#ffe2a6';ctx.lineWidth=2;ctx.strokeRect(bx-5,by-5,10,10)}
 cv.title=hint
 for(let yy of [off?(arrow==='↑'?72:arrow==='↓'?H-14:clamp(by,Math.min(124,H*.35),H*.46)):by-12,76,H-16,116])if(text(msg,cx,yy,'#ffdfa4',11)){box.dataset.buat=msg;break}
 }
 let size=Math.max(6,8.6*scale)
 glow(x,y,unit*19,unit*19,'35,224,255',.37)
 // Kanalı modülün gerçek görüntüsünün arkasında sonlandır.
 if(Q.devicesB.items[id]){
 ctx.save();ctx.beginPath();ctx.roundRect(x-size/2,y-size/2,size,size,1.5);ctx.clip()
 ctx.drawImage(images[0],0,0,W,H);ctx.globalAlpha=opacity;ctx.drawImage(images[1],0,0,W,H);ctx.globalAlpha=1;ctx.fillStyle='#91bed334';ctx.fillRect(x-size/2,y-size/2,size,size);ctx.restore()
 ctx.strokeStyle='#87edfd';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-size/2,y-size/2,size,size,1.5);ctx.stroke()
 }
 if(angled){
 halo(x,y,18,'#7deaff80')
 text(cm(p.z)+' cm · '+(ceiling?'tavan':p.z?'ada':'zemin'),x,y+35,'white',13)
 return
 }
 const e=[...u];e[j]=edge
 let ex=project(e)[0],sgn=ex>x?1:-1,vx=x-sgn*(m?40:63),bottom=Math.min(H-23,project([p.x,p.y,0])[1]),hy=p.yuz.startsWith("ada")?y-46:Math.min(y+50,bottom-24)
 function dim(a,b){line(a,b,'#ecffff');for(let [i,j] of [a,b])line([i-4,j+4],[i+4,j-4],'#bcd9df')}
 line([x-sgn*size/2,y],[vx,y],'#cff9fe');dim([vx,y],[vx,bottom])
 text(cm(p.z),vx+(lamp.length?-sgn:sgn)*20,(bottom+y)/2);text('zemin ↓',vx,bottom+17,'white',12)
 line([x,y+Math.sign(hy-y)*size/2],[x,hy],'#e5fbff');line([ex,y],[ex,hy],'#e5fbff');dim([x,hy],[ex,hy]);text(cm(dist),Math.abs(x-ex)<38?ex+sgn*24:(x+ex)/2,hy-8)
 }
 box.regions=()=>({labels,track});try{draw()}catch(e){exit();throw e}
 $('input').oninput=draw
 if(id)$('.play').onclick=()=>{
 let el=$('.pulse');animation?.cancel();el.hidden=false
 let total=track.reduce((s,[a,b])=>s+gap(a,b),0),len=0
 if(!total){el.hidden=true;return}
 animation=el.animate(track.flatMap(([a,b])=>[a,b].map((q,i)=>({transform:'translate('+q[0]+'px,'+q[1]+'px)',offset:Math.min(1,(len+=i*gap(a,b))/total)}))),{duration:3600})
 animation.onfinish=()=>el.hidden=true
 }
 function exSign(){return (edge-p[ax])*(j?1:-1)*sign>0?1:-1}
 if(all&&id){
 let choices=document.createElement('details')
 choices.innerHTML='<summary>Duvar noktaları · '+(nodes.length+1)+'</summary>'
 for(let q of [p,...nodes]){
 let b=document.createElement('button'),near=Math.min(...edges.map(([v])=>+Math.abs(v-q[ax]).toFixed(5)))
 b.textContent=q.id+' · '+q.ad+' · '+cm(q.z)+' cm · kenar '+cm(near)+' cm'
 b.onclick=()=>{exit();show({...opts,id:q.id,dev:null})};choices.append(b)
 }
 $('aside').insertBefore(choices,$('footer'))
 }
 for(let q of nodes){
 if(heat)continue
 if(m&&/tezgâh/i.test(faceName)&&q.z<90)continue
 let [a,b,c]=project(xyz(q));if(c>1||c< -1||a<0||a>W||b<0||b>H||!all&&gap([x,y],[a,b])<10)continue
 let el=document.createElement('button');el.className='tag';el.textContent=q.id+(all?' · '+cm(q.z)+' cm':'')
 if(gap([x,y],[a,b])<80)continue
 let width=all?104:Math.max(21,q.id.length*6+7),color=hue(q.yollar[0]?.d)
 let place
 for(let d of [5,14,24,34]){
 for(let [l,t] of [[a-width/2,b-17-d],[a-width/2,b+d],[a-width-d,b-9],[a+d,b-9],[a-d-width,b-17-d],[a+d,b-17-d]]){
 if(busy([l,t,width,18])||Math.hypot(clamp(x,l,l+width)-x,clamp(y,t,t+18)-y)<80)continue
 if(l<2||l+width>W||t<54||t+17>H||tags.some(([i,j,n])=>l<i+n+2&&l+width+2>i&&Math.abs(j-t)<19))continue
 if(l<x+18&&l+width>x-18&&Math.abs(t+8-y)<22)continue
 if(t>y-12&&Math.abs(l+width/2-(x+exSign()*(m?40:63)))<width/2+8)continue
 place=[l,t];break
 }
 if(place)break
 }
 if(!place)continue
 let [left,top]=place
 let tip=[clamp(a,left,left+width),clamp(b,top,top+17)],lead=document.createElement('i')
 lead.className='leader';lead.style.cssText='left:'+a+'px;top:'+b+'px;width:'+gap([a,b],tip)+'px;transform:rotate('+Math.atan2(tip[1]-b,tip[0]-a)+'rad);background:'+color
 film.append(lead);el.style.color=color;el.style.width=width+"px";el.style.opacity=.62;el.style.whiteSpace="nowrap"
 tags.push([left,top,width]);el.style.left=left+'px';el.style.top=top+'px';film.append(el);el.onclick=()=>{exit();show({...opts,id:q.id,dev:null})}
 }
 function move(z,x,y,a=0,b=0){
 z=clamp(z,1,4);dx=clamp(x-(x-dx)*z/zoom+a,W*(1-z),0);dy=clamp(y-(y-dy)*z/zoom+b,H*(1-z),0);zoom=z
 film.style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')'
 }
 $('.center').onclick=()=>move(1,0,0)
 cv.onwheel=e=>{e.preventDefault();move(zoom*(e.deltaY<0?1.12:1/1.12),e.clientX,e.clientY)}
 let pts=new Map(),span=()=>gap(...pts.values())
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY])}
 cv.onpointermove=e=>{let old=pts.get(e.pointerId);if(!old)return;let l=pts.size===2?span():0;if(zoom===1&&!l&&Math.hypot(e.clientX-old[0],e.clientY-old[1])>1)move(1.12,W/2,H/2);pts.set(e.pointerId,[e.clientX,e.clientY]);move(l?zoom*span()/l:zoom,e.clientX,e.clientY,e.clientX-old[0],e.clientY-old[1])}
 cv.onpointerup=cv.onpointercancel=e=>pts.delete(e.pointerId)
}
