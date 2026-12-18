
const frame=()=>new Promise(r=>requestAnimationFrame(r))
async function init(){
 const win=window
 while(!win.qa?.state.ready)await frame()
 let Q=win.qa,cam=Q.cam,r=Q.renderer,scene=Q.scene
 const T=Q.threeB,S=parent.datasetB
 const items=S.noktalar.filter(n=>n.durum!=='kalktı'&&n.tur==='Işık')
 // Alçak gece lambaları, duvar yüzüne oturan holde sıva üstü difüzör.
 for(const n of items.filter(i=>['HG','CG'].includes(i.grup))){
 const body=new T.Group()
 body.position.set(-n.x+(n.grup==="CG"?1.55:0),n.z,-n.y);body.rotation.y=Math.PI/2
 for(const [w,h,d,offset,color] of n.grup==="HG"?[[12,8,1,.5,0x303338],[9,2,.2,1.1,0xffefd0]]:[[8,8,.76,.38,0x303338],[5.6,2,.22,.84,0xffefd0]]){
 let part=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
 part.position.set(0,h===2?-.9:0,offset);body.add(part)}
 body.userData.surface=true
 Q.nights??={};Q.nights[n.id]={b:body.children[0],f:{nodes:[n],x:n.x,y:n.y,z:n.z,dx:-1,dy:0,units:1}}
 Q.nightTrimB.add(body)
 }
 const source=[],ends=[],power=[],slots=[],doors=[]
 const spot=Object.values(S.spotSirasi).flat()
 for(let n of items){
 let line=n.son||/Üst dolap altı|Kemer LED/.test(n.ad),v=new T.Vector4(-n.x,n.z,-n.y,n.son?3:spot.includes(n.id)?1:line?2:0),e=new T.Vector3(v.x,v.y,v.z)
 if(n.grup==="CG"){v.x+=4;e.x+=4}
 if(n.son)e.set(-n.son[0],n.son[2],-n.son[1])
 else if(line){let axis=n.yuz.startsWith('D3')?'x':'z';v[axis]+=35;e[axis]-=35}
 source.push(v);ends.push(e);power.push(new T.Vector4(1,.87,.734,0))
 }
 while(source.length<64){source.push(new T.Vector4());ends.push(new T.Vector3());power.push(new T.Vector4())}
 const lamps=items.map((n,i)=>({n,v:source[i].clone(),e:ends[i].clone()})).filter(({n})=>n.id!=='40')
 source.length=power.length=ends.length=64
 // Açık planın paylaşılan kenarını iki oda poligonundan al.
 const kitchen=plan.zones.find(z=>z.id==='mutfak'),lounge=plan.zones.find(z=>z.id==='salon')
 const seam=kitchen.poly.filter(([x,y])=>lounge.poly.some(([a,b])=>a===x&&b===y))
 const poly=Array.from({length:Math.max(...plan.zones.map(z=>z.poly.length))},()=>new T.Vector2())
 for(let w of plan.walls)for(let o of w.ops)if(!o.tip&&!o.sill)doors.push(new T.Vector4(w.axis==='x'?1:0,(w.a0+w.a1)/2,o.r0,o.r1))
 let room
 function zone(id){
 room=plan.zones.find(z=>z.id===id)
 poly.forEach((p,i)=>p.set(...(room.poly[i]||room.poly[0])))
  const walls=win.plan.walls
 for(let pt of poly)for(let w of walls){
 let axis=w.axis==='x'?'y':'x',other=axis==='x'?'y':'x'
 if(pt[other]<w.r0-1||pt[other]>w.r1+1)continue
 if(Math.min(Math.abs(pt[axis]-w.a0),Math.abs(pt[axis]-w.a1))<.01)pt[axis]=(w.a0+w.a1)/2
 }
 }
 zone("ebeveyn")
 r.setPixelRatio(1);r.setSize(innerWidth,innerHeight);const W=r.domElement.width,H=r.domElement.height,normal=new T.MeshNormalMaterial({side:T.DoubleSide}),gl=r.getContext()
 const target=(w,h)=>new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 let layers=[0,1].map(()=>{let g=target(W*2,H*2);g.depthTexture=new T.DepthTexture(W*2,H*2,T.UnsignedIntType);return {g,n:target(W*2,H*2),o:new T.WebGLRenderTarget(W*2,H*2)}})
 for(const {g,n,o} of layers)for(const t of [g,n,o]){
 try{r.setRenderTarget(t)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error("Hedef kurulamadı")
 }finally{r.setRenderTarget(null)}
 }
 const scene2=new T.Scene(),quad=new T.OrthographicCamera(-1,1,1,-1,0,2),mesh=new T.Mesh(new T.PlaneGeometry(2,2));scene2.add(mesh)
 const vertexShader='varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const u=Object.fromEntries(Object.entries({nis:0,moon:1,spotOnly:0,openPlan:0,seam:new T.Vector3(seam[0][0],seam[0][1],seam[1][1]),fill:0,doors,day:0,ao:null,mode:0,contact:1,proj:new T.Matrix4(),g:null,d:null,n:null,inv:new T.Matrix4(),world:cam.matrixWorld,src:source,endp:ends,power,poly,count:items.length,intensity:1,mask:0,ceil:win.plan.H||269}).map(([k,value])=>[k,{value}]))
 const common=`
 varying vec2 coord;uniform sampler2D g,d,n,ao;uniform mat4 inv,world,proj;
 uniform vec4 src[64],power[64];uniform vec3 endp[64];uniform int count,mask,mode,contact;
 uniform vec3 seam;uniform float nis,moon,spotOnly,openPlan;uniform vec4 doors[${doors.length}];uniform float fill,day;uniform float intensity,ceil;uniform vec2 poly[${poly.length}];
 vec3 point(vec2 uv){vec4 v=inv*vec4(uv*2.-1.,texture2D(d,uv).r*2.-1.,1.);return v.xyz/v.w;}
 vec3 norm(vec2 uv){return normalize(mat3(world)*(texture2D(n,uv).xyz*2.-1.));}
 float edgeDistance;
 float boundary(vec2 p){
 bool yes=false;float dist=1e5;
 for(int i=1;i<${poly.length};++i){vec2 a=poly[i-1],b=poly[i],v=b-a;
 dist=min(dist,length(p-a-v*clamp(dot(p-a,v)/max(.0001,dot(v,v)),0.,1.)));
 if((a.y>p.y)!=(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)yes=!yes;}
 edgeDistance=yes?dist:-dist;return smoothstep(-3.,3.,edgeDistance);}
 `
 const occ=target(W,H)
 const ambient=new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:common+`
 void main(){vec3 p=point(coord),N=norm(coord);float result=0.;
 vec2 radius=vec2(1.,float(textureSize(d,0).x)/float(textureSize(d,0).y))*35.*.38/max(10.,length(p-world[3].xyz));
 for(int i=0;i<8;i++){float rot=mod(gl_FragCoord.x,3.)+3.*mod(gl_FragCoord.y,3.);
 float t=float(i)*2.4+rot*2.0943951+rot*.077;
 vec3 delta=point(coord+radius*vec2(cos(t),sin(t))*(.09+.11*float(i)+.009*rot))-p;
 float l=length(delta);result+=max(0.,dot(delta,N)-.22)/max(l,.1)*(1.-smoothstep(10.,35.,l));}
 gl_FragColor=vec4(vec3(1.-.6*min(1.,result*.37)),1.);}`})
 const shade=new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:common+`
 void main(){
 vec3 p=point(coord),N=norm(coord),G=pow(max(vec3(0.),texture2D(g,coord).rgb),vec3(.45455));
 vec3 sum=vec3(0.),shine=vec3(0.);
 float valid=0.;float spill=0.;edgeDistance=0.;if(count>0||mask!=0){valid=boundary(-(p+4.*N).xz)*smoothstep(-4.,2.,p.y+4.*N.y)*smoothstep(-4.,2.,ceil-p.y-4.*N.y);
 // Ortak hacimde ışık duvar varmış gibi kesilmesin.
 if(openPlan>0.){
 vec2 xy=-p.xz;
 float t=min(xy.y-seam.y,seam.z-xy.y);
 float bridge=smoothstep(-1.,18.,t)*(1.-smoothstep(12.,140.,abs(xy.x-seam.x)));
 valid=max(valid,bridge*smoothstep(-4.,2.,p.y+4.*N.y)*smoothstep(-4.,2.,ceil-p.y-4.*N.y));
 edgeDistance=max(edgeDistance,bridge*50.);
 }
 if(p.y<208.&&edgeDistance<50.)for(int j=0;j<${doors.length};j++){
 vec4 a=doors[j];vec2 xy=a.x>.5?-p.xz:-p.zx;
 float lateral=max(a.z-xy.x,xy.x-a.w);
 if(abs(xy.y-a.y)<abs(edgeDistance)+15.&&abs(edgeDistance)<95.)spill=max(spill,(1.-smoothstep(-17.,0.,lateral))*(1.-smoothstep(0.,90.,abs(xy.y-a.y)))*(1.-smoothstep(165.,208.,p.y)));
 }
 if(texture2D(d,coord).r>=1.)spill=0.;} if(mask==2){gl_FragColor=vec4(p.y<4.&&N.y>.9?vec3(1.,0.,0.):p.y>250.&&N.y<-.9?vec3(0.,0.,1.):abs(N.y)<.1?vec3(0.,1.,0.):p.y>88.&&p.y<94.&&N.y>.9&&-p.x<185.?vec3(.55,0.,0.):vec3(0.),1.);return;} if(mask==1){gl_FragColor=vec4(valid,0.,0.,1.);return;}
 float occSum=0.,weights=0.;
 for(int j=-2;j<=2;j++)for(int k=-2;k<=2;k++){
 vec2 uv=coord+vec2(j,k)/vec2(textureSize(ao,0));float w=exp(-.13*length(point(uv)-p));
 occSum+=texture2D(ao,uv).x*w;weights+=w;}
 float aoVal=mix(1.,weights>.001?occSum/weights:1.,smoothstep(3.,16.,weights));
 if((valid+spill)>0.&&intensity>0.){
 for(int i=0;i<64;i++){
 if(i>=count)break;
 if(power[i].w<=0.)continue;vec3 a=src[i].xyz,v=endp[i]-a;float type=src[i].w;
 if((mode==1&&a.y<260.)||(mode==2&&(a.y>260.||type>1.5)))continue;
 if(type>1.5&&abs(a.x+${plan.walls.find(w=>w.id==="D6").a1+2.5})<.01){
 vec2 q=vec2(p.z+1076.,p.y-164.);
 vec2 edge=q.y>0.?normalize(q)*36.:vec2(sign(q.x)*36.,max(q.y,-54.));
 a=vec3(-${plan.walls.find(w=>w.id==="D6").a1+4.85},164.+edge.y,-1076.+edge.x);
 }else if(type>1.5)a+=v*clamp(dot(p-a,v)/max(.01,dot(v,v)),0.,1.);
 bool tv=abs(a.z+526.)<.1&&abs(a.x+660.)<.1;
 if(tv){
 vec2 delta=max(abs(vec2(p.x+660.,p.y-121.5))-vec2(72.,41.),vec2(0.));
 float wall=(1.-smoothstep(1.,3.,abs(p.z+528.)))*smoothstep(.85,.99,N.z);
 sum+=power[i].rgb*power[i].w*.48*wall*exp(-dot(delta,delta)/390.);
 continue;
 }
 vec3 diff=a-p;float dist=length(diff);vec3 L=diff/max(.001,dist);
 bool mainLight=a.y>260.;
 float range=mainLight?495.:type==1.?360.:260.;
 float f=max(0.,dot(N,L))* (1.-smoothstep(.65*range,range,dist))/(1.+dist*dist/(mainLight?44000.:27000.));
 if(type>.5&&type<1.5){
 // Koni sınırları 38 ve 22 derece. Duvarın tepe bölümünde ışık sıkışmasın.
 if(p.y<4.&&N.y>.9)f*=max(spill,smoothstep(-3.,45.,edgeDistance));
 float cone=smoothstep(.788,.927,L.y);
 f*=cone*cone/(1.+2.6*(1.-smoothstep(32.,195.,dist)));
 }
 if(mainLight&&contact==1&&f>0.&&p.y<263.){
 for(int j=1;j<=12;j++){
 vec3 test=p+N*.9+L*(float(j)*min(5.,dist/12.));
 vec4 clip=proj*vec4(test,1.);vec2 tc=clip.xy/clip.w*.5+.5;
 if(any(lessThan(tc,vec2(0.)))||any(greaterThan(tc,vec2(1.))))break;
 float gap=length(test-world[3].xyz)-length(point(tc)-world[3].xyz);
 f*=1.-.125*smoothstep(.8,3.,gap)*(1.-smoothstep(5.,12.,gap))*(1.-float(j)/13.);
 }}
 if(type>2.5){
 float bounce=smoothstep(262.,268.,p.y)*max(0.,-N.y)*exp(-dist*dist/2596.);
 sum+=pow(vec3(255.,214.,170.)/255.,vec3(2.2))*power[i].w*1.65*bounce;continue;
 }
 if(a.y<50.){
 f*=max(.045,smoothstep(.65,.98,N.y))*1.7;
 vec3 v=abs(diff);
 float along=abs(a.x)>400.?v.z:v.x;
 float aperture=(1.-smoothstep(2.45,2.9,along))*(1.-smoothstep(.76,1.09,abs(diff.y-.9)))*(1.-smoothstep(1.1,1.8,min(v.x,v.z)));
 shine+=power[i].rgb*power[i].w*(aperture*3.1+.025*exp(-dist*dist/36.));
 }
 if(tv)f*=smoothstep(522.,525.,-p.z)*2.5;
 if(type>1.5)f=max(f,.84*(1.-smoothstep(0.,95.,dist)));if(a.x>-180.&&a.y>130.&&a.y<185.)f*=1.-smoothstep(35.,88.,dist);sum+=power[i].rgb*power[i].w*f;
 if(a.y>80.&&!tv)shine+=(a.y>220.?1.:.36)*power[i].rgb*min(1.6,power[i].w*3.)*exp(-dist*dist/(type>1.5?5.:42.));
 }}
 float cover=max(valid,spill*.46);if(p.y<4.&&N.y>.9&&spill>0.)cover=mix(cover,.5+.5*smoothstep(-3.,30.,edgeDistance),spill*smoothstep(-10.,0.,edgeDistance));
 vec3 base=moon*vec3(.33,.334,.346);
 aoVal=mix(aoVal,1.,.1);
 
 float pale=smoothstep(.48,.72,G.r)*(1.-smoothstep(.05,.15,abs(G.g-G.r)))*(1.-abs(N.y));
 sum=sum/(1.+.38*sum);
 float ceiling=smoothstep(235.,255.,p.y)*max(smoothstep(.65,.98,-N.y),smoothstep(253.,260.,p.y));
 vec3 light=G*(1.+.24*pale)*(base+intensity*cover*(sum+fill*(1.-.88*ceiling)*vec3(1.,.86,.71)))*aoVal+intensity*valid*shine;
 float wash=0.;
 if(p.x<-311.2&&p.x>-496.1&&p.z<-1234.99&&p.z>-1245.2&&p.y>99.9&&p.y<130.1){
 float h=max(0.,130.-p.y);
 wash=nis*intensity*(abs(N.y)>.7?(h>15.?.11+.031*(-p.z-1235.):.05):1.45*exp(-.12*h)+.12);
 }
 vec3 glow=wash*vec3(1.,.62,.29);
 light+=glow;
 vec3 night=1.-exp(-1.4*light);night+=vec3(.077,.085,.102)*(1.-smoothstep(.0,.54,night.g));gl_FragColor=vec4(mix(min(vec3(.95),night),G+intensity*cover*sum*.13+glow*.32,day),1.);
 }`})
  const combine=new T.ShaderMaterial({vertexShader,uniforms:{e:{value:layers[1].o.texture},z:{value:layers[0].o.texture},k:{value:1}},fragmentShader:'varying vec2 coord;uniform sampler2D e,z;uniform float k;void main(){gl_FragColor=mix(texture2D(z,coord),texture2D(e,coord),k);}'})
 const glass=[];scene.traverse(m=>{if(m.material===Q.screenMat)glass.push(m)})
 const old=Q.furn.visible
 const lights=[];scene.traverse(o=>{if(o.isDirectionalLight||o.isHemisphereLight)lights.push(o)})
 const frustum=new T.Frustum(),bounds=new T.Box3(),culled=[],staticMeshes=[]
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
 if(!o.isMesh||!o.frustumCulled||o.isSkinnedMesh||o.isInstancedMesh||o.morphTargetInfluences)return
 const geo=o.geometry
 if(!geo.boundingBox)geo.computeBoundingBox()
 staticMeshes.push({o,geo,matrix:o.matrixWorld.clone(),bb:geo.boundingBox.clone().applyMatrix4(o.matrixWorld)})
 })
 // Tek geçişte görünür cihaz merkezlerini gerçek sahne derinliğiyle karşılaştır.
 const entries=Object.values(Q.nights),num=entries.length+Object.keys(Q.devicesB.items).length+3
 const samples=Array.from({length:num}).map(()=>new T.Vector3()),mask=target(num,1),bytes=new Uint8Array(num*4)
 const test=new T.ShaderMaterial({uniforms:{dep:{value:null},pts:{value:samples}},
 vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D dep;uniform vec3 pts[${num}];
 void main(){vec3 v=pts[int(gl_FragCoord.x)];float z=texture2D(dep,v.xy).r;
 gl_FragColor=vec4(step(v.z,z),0.,0.,1.);}`})
 function visibility(g){
  entries.splice(3,Infinity,...Object.values(Q.devicesB.items))
  entries.forEach(({b},i)=>{
   let v=samples[i].setFromMatrixPosition(b.matrixWorld).applyMatrix4(cam.matrixWorldInverse)
   v.multiplyScalar(1-1.55/Math.max(2,-v.z)).applyMatrix4(cam.projectionMatrix).multiplyScalar(.5).addScalar(.5)
  })
  const old=mesh.material;mesh.material=test;test.uniforms.dep.value=g.depthTexture
  r.setRenderTarget(mask);r.render(scene2,quad);r.readRenderTargetPixels(mask,0,0,num,1,bytes);mesh.material=old
  entries.forEach((entry,i)=>entry.seen=!!bytes[4*i])
 }
 function capture(k=1){
 // Yakın çapraz bakışta görüşü kapatan B12 dolabını kesitte aç.
 const dx=S.noktalar.find(n=>n.id==="311").x+cam.position.x,dy=1039+cam.position.z
 Q.bathReturn.visible=!(dx>0&&dy>0&&Math.hypot(dx,dy)<85&&dy*28>dx*3&&cam.getWorldDirection(new T.Vector3()).x<-.32)

 const restore=lights.map(o=>[o.intensity,o.color.clone(),o.groundColor?.clone()])
 if(!u.day.value)for(let o of lights)if(o.isDirectionalLight)o.intensity=0;else{o.color.set(0xffffff);o.groundColor.set(0xffffff)}
 try{
 cam.updateMatrixWorld();u.proj.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);u.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse)
 for(let i of k===1?[1]:k===0?[0]:[0,1]){
 let {g,n}=layers[i]
 Q.furn.visible=!!i
 scene.updateMatrixWorld()
 const originalAuto=scene.matrixWorldAutoUpdate
 scene.matrixWorldAutoUpdate=false
 frustum.setFromProjectionMatrix(u.proj.value)
 for(let entry of staticMeshes){
 const o=entry.o
 if(!o.visible||o.children.length||entry.geo!==o.geometry)continue
 if(!entry.matrix.equals(o.matrixWorld)){
 entry.matrix.copy(o.matrixWorld)
 entry.bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
 }
 if(!frustum.intersectsBox(entry.bb)){o.visible=false;culled.push(o)}
 }
 try{
 r.setRenderTarget(g);r.render(scene,cam);if(i===0||k===1)visibility(g)
 // Cam renk geçişine katılır. Normal tamponu arkasındaki gerçek yüzeyi okumalı.
 glass.forEach(m=>m.visible=false)
 const auto=scene.matrixWorldAutoUpdate
 scene.matrixWorldAutoUpdate=false
 try{scene.overrideMaterial=normal;r.setRenderTarget(n);r.render(scene,cam)}finally{scene.matrixWorldAutoUpdate=auto}}
 finally{scene.matrixWorldAutoUpdate=originalAuto;for(let o of culled)o.visible=true;culled.length=0;glass.forEach(m=>m.visible=true);scene.overrideMaterial=null;r.setRenderTarget(null);Q.furn.visible=old}
 }}finally{lights.forEach((o,i)=>{let [power,col,ground]=restore[i];o.intensity=power;o.color.copy(col);if(ground)o.groundColor.copy(ground)})}
 }
 function light(v,k=1,mask=0){
 u.intensity.value=v;u.mask.value=mask;mesh.material=shade
 for(let i of k===1?[1]:k===0?[0]:[0,1]){
 let {g,n,o}=layers[i];u.g.value=g.texture;u.n.value=n.texture;u.d.value=g.depthTexture
 mesh.material=ambient;r.setRenderTarget(occ);r.render(scene2,quad);u.ao.value=occ.texture;mesh.material=shade
 r.setRenderTarget(o)
 // Aynı derinlik ve normal tamponları üzerinde oda maskelerinin aydınlık birleşimi.
 const saved=room.id,clear=r.autoClear
 try{
 if(!passes.length)r.render(scene2,quad)
 else for(const [id,name,state] of passes){
 zone(id);configure(name,state)
 shade.blending=T.CustomBlending;shade.blendEquation=T.MaxEquation
 shade.blendSrc=T.OneFactor;shade.blendDst=T.OneFactor
 shade.depthTest=false;shade.depthWrite=false
 r.render(scene2,quad);r.autoClear=false
 }
 }finally{r.autoClear=clear;zone(saved);shade.blending=T.NoBlending}
 }
 {mesh.material=combine;combine.uniforms.k.value=k;r.setRenderTarget(null);r.render(scene2,quad)}
 }
 function pixels(v,mask=0){light(v,1,mask);let a=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a);return a}
 function leak(){
 let off=pixels(0),on=pixels(1),mask=pixels(0,1),out=0,lit=0,m=0,max=0
 for(let i=0;i<off.length;i+=4){let d=Math.max(...[0,1,2].map(j=>Math.abs(off[i+j]-on[i+j])))
 if(mask[i]){if(d>2)lit++;max=Math.max(d,max)}else{m=Math.max(m,d);out++}}
 light(1);return {out,lit,m,max}
 }
 async function pose(x,y,yaw,pitch){Q.jump(x,y,yaw,pitch);await frame();await frame();capture();light(1)}
 async function bench(){
 let times=[],pass=[],angle=cam.rotation.y
 let flush=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
 for(let i=0;i<46;i++){await frame();let t=performance.now();cam.rotation.y=angle+.12*Math.sin(i*.15);capture();flush();let a=performance.now();light(.8);flush();if(i>=6){times.push(performance.now()-t);pass.push(performance.now()-a)}}
 cam.rotation.y=angle;capture();light(1)
 let p95=a=>[...a].sort((x,y)=>x-y)[Math.ceil(.95*a.length)-1]
 return {times,pass,p95:p95(times),light95:p95(pass),W,H}
 }
 win.document.body.style.cssText='margin:0'
 for(let node of win.document.body.children)if(!node.contains(r.domElement))node.style.display='none'

 let passes=[]
 function update(name,state,names,zoneId){
  const active=new Set(lamps.filter(({n})=>state[n.grup]>0).map(({n})=>n.oda))
  if(active.has('Mutfak')||active.has('Salon')){active.add('Mutfak');active.add('Salon')}
  passes=[...active].map(n=>[zoneId(n),n,state])
  configure(name,state)
 }
 function configure(name,state){
 u.nis.value=name==='Banyo'?(state.L4||0):0
 u.moon.value=name==="Hol"?.77:name==="Banyo"?.81:.89;let fill=0
 const shared=room===kitchen||room===lounge
 u.openPlan.value=+shared
 const active=lamps.filter(({n})=>(n.oda===name||shared&&(['Mutfak','Salon'].includes(n.oda)))&&state[n.grup]>0)
 u.spotOnly.value=+(active.length>0&&active.every(l=>l.v.w===1))
 u.count.value=active.length
 active.forEach(({n,v,e},i)=>{
 source[i].copy(v);ends[i].copy(e)
 let val=state[n.grup],kind=v.w
 power[i].w=(n.grup==="CG"?.26:1)*val*(kind===1?1.65:kind===3?.62:kind===2?.56:n.z>260?(room.id==='hol'?.59:1.07):.78)
 if(n.grup!=="TVL")fill+=/^(KLED|ALT)$/.test(n.grup)?.009*val:val*(kind===3?.052:n.grup==="HG"?.042:(/^(AP1|AP2|HLED)$/.test(n.grup)?.34:kind===1?.037:kind===2?.16:n.z>260?.329:/Aplik/.test(n.ad)?.22:n.z<50?.155:.24))
 })
 u.fill.value= .5*(1-Math.exp(-2*fill))
 }
 const hi=layers,lo=[0,1].map(()=>{let g=target(W,H);g.depthTexture=new T.DepthTexture(W,H,T.UnsignedIntType);return {g,n:target(W,H),o:target(W,H)}})
 let net=null
 // Telefonda netlik: dur ve gez ölçekleri 1, 2 ya da 3. Güçsüz cihazda ilk değerler kalır.
 const level={dur:Math.min(2,devicePixelRatio),gez:1}
 function setLevel(dur,gez){
 if(dur===3&&!net){
 const w=W*3,h=H*3
 net=[0,1].map(()=>{let g=target(w,h);g.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);return {g,n:target(w,h),o:new T.WebGLRenderTarget(w,h,{depthBuffer:false})}})
 let ok=true
 for(const {g,n,o} of net)for(const t of [g,n,o]){r.setRenderTarget(t);ok=ok&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE}
 r.setRenderTarget(null)
 if(!ok||gl.isContextLost()){dropNet();dur=2}
 }
 if(dur!==3&&net)dropNet()
 level.dur=dur;level.gez=gez
 }
 function dropNet(){if(layers===net)layers=hi;for(const a of net){a.g.depthTexture.dispose();a.g.dispose();a.n.dispose();a.o.dispose()}net=null}
 function quality(m){let scale=m?level.gez:level.dur;layers=m&&scale===1?lo:scale===3?net:hi;combine.uniforms.e.value=layers[1].o.texture;combine.uniforms.z.value=layers[0].o.texture;if(r.getPixelRatio()!==scale)r.setPixelRatio(scale)}
 quality(false)
 const api={quality,level,setLevel,leak,Q,cam,r,u,light,zone,update,items,bench,capture,scene,project(x,y,z){let v=new T.Vector3(-x,z,-y).project(cam);return [(1+v.x)*W/2,(1-v.y)*H/2,v.z]}}
 win.engine=api
 if(parent.runB)parent.runB(api)
}
init().catch(e=>{console.error(e);parent.failB(e)})
