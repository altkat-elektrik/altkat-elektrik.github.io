(()=>{var _=()=>new Promise(x=>requestAnimationFrame(x));async function De(){let x=window;for(;!x.qa?.state.ready;)await _();let m=x.qa,u=m.cam,s=m.renderer,y=m.scene,r=m.threeB,q=parent.datasetB,j=q.noktalar.filter(e=>e.durum!=="kalkt\u0131"&&e.tur==="I\u015F\u0131k");for(let e of j.filter(t=>["HG","CG"].includes(t.grup))){let t=new r.Group;t.position.set(-e.x+(e.grup==="CG"?1.55:0),e.z,-e.y),t.rotation.y=Math.PI/2;for(let[a,n,o,i,p]of e.grup==="HG"?[[12,8,1,.5,3158840],[9,2,.2,1.1,16773072]]:[[8,8,.76,.38,3158840],[5.6,2,.22,.84,16773072]]){let c=new r.Mesh(new r.BoxGeometry(a,n,o),new r.MeshStandardMaterial({color:p}));c.position.set(0,n===2?-.9:0,i),t.add(c)}t.userData.surface=!0,m.nights??={},m.nights[e.id]={b:t.children[0],f:{nodes:[e],x:e.x,y:e.y,z:e.z,dx:-1,dy:0,units:1}},m.nightTrimB.add(t)}let k=[],E=[],R=[],Te=[],A=[],ue=Object.values(q.spotSirasi).flat();for(let e of j){let t=e.son||/Üst dolap altı|Kemer LED/.test(e.ad),a=new r.Vector4(-e.x,e.z,-e.y,e.son?3:ue.includes(e.id)?1:t?2:0),n=new r.Vector3(a.x,a.y,a.z);if(e.grup==="CG"&&(a.x+=4,n.x+=4),e.son)n.set(-e.son[0],e.son[2],-e.son[1]);else if(t){let o=e.yuz.startsWith("D3")?"x":"z";a[o]+=35,n[o]-=35}k.push(a),E.push(n),R.push(new r.Vector4(1,.87,.734,0))}for(;k.length<64;)k.push(new r.Vector4),E.push(new r.Vector3),R.push(new r.Vector4);let J=j.map((e,t)=>({n:e,v:k[t].clone(),e:E[t].clone()})).filter(({n:e})=>e.id!=="40");k.length=R.length=E.length=64;let X=plan.zones.find(e=>e.id==="mutfak"),Z=plan.zones.find(e=>e.id==="salon"),I=X.poly.filter(([e,t])=>Z.poly.some(([a,n])=>a===e&&n===t)),B=Array.from({length:Math.max(...plan.zones.map(e=>e.poly.length))},()=>new r.Vector2);for(let e of plan.walls)for(let t of e.ops)!t.tip&&!t.sill&&A.push(new r.Vector4(e.axis==="x"?1:0,(e.a0+e.a1)/2,t.r0,t.r1));let S;function G(e){S=plan.zones.find(a=>a.id===e),B.forEach((a,n)=>a.set(...S.poly[n]||S.poly[0]));let t=x.plan.walls;for(let a of B)for(let n of t){let o=n.axis==="x"?"y":"x",i=o==="x"?"y":"x";a[i]<n.r0-1||a[i]>n.r1+1||Math.min(Math.abs(a[o]-n.a0),Math.abs(a[o]-n.a1))<.01&&(a[o]=(n.a0+n.a1)/2)}}G("ebeveyn"),s.setPixelRatio(1),s.setSize(innerWidth,innerHeight);let v=s.domElement.width,h=s.domElement.height,me=new r.MeshNormalMaterial({side:r.DoubleSide}),g=s.getContext(),b=(e,t)=>new r.WebGLRenderTarget(e,t,{minFilter:r.NearestFilter,magFilter:r.NearestFilter}),w=[0,1].map(()=>{let e=b(v*2,h*2);return e.depthTexture=new r.DepthTexture(v*2,h*2,r.UnsignedIntType),{g:e,n:b(v*2,h*2),o:new r.WebGLRenderTarget(v*2,h*2)}});for(let{g:e,n:t,o:a}of w)for(let n of[e,t,a])try{if(s.setRenderTarget(n),g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error("Hedef kurulamad\u0131")}finally{s.setRenderTarget(null)}let F=new r.Scene,W=new r.OrthographicCamera(-1,1,1,-1,0,2),z=new r.Mesh(new r.PlaneGeometry(2,2));F.add(z);let H="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",f=Object.fromEntries(Object.entries({nis:0,moon:1,spotOnly:0,openPlan:0,seam:new r.Vector3(I[0][0],I[0][1],I[1][1]),fill:0,doors:A,day:0,ao:null,mode:0,contact:1,proj:new r.Matrix4,g:null,d:null,n:null,inv:new r.Matrix4,world:u.matrixWorld,src:k,endp:E,power:R,poly:B,count:j.length,intensity:1,mask:0,ceil:x.plan.H||269}).map(([e,t])=>[e,{value:t}])),ee=`
 varying vec2 coord;uniform sampler2D g,d,n,ao;uniform mat4 inv,world,proj;
 uniform vec4 src[64],power[64];uniform vec3 endp[64];uniform int count,mask,mode,contact;
 uniform vec3 seam;uniform float nis,moon,spotOnly,openPlan;uniform vec4 doors[${A.length}];uniform float fill,day;uniform float intensity,ceil;uniform vec2 poly[${B.length}];
 vec3 point(vec2 uv){vec4 v=inv*vec4(uv*2.-1.,texture2D(d,uv).r*2.-1.,1.);return v.xyz/v.w;}
 vec3 norm(vec2 uv){return normalize(mat3(world)*(texture2D(n,uv).xyz*2.-1.));}
 float edgeDistance;
 float boundary(vec2 p){
 bool yes=false;float dist=1e5;
 for(int i=1;i<${B.length};++i){vec2 a=poly[i-1],b=poly[i],v=b-a;
 dist=min(dist,length(p-a-v*clamp(dot(p-a,v)/max(.0001,dot(v,v)),0.,1.)));
 if((a.y>p.y)!=(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)yes=!yes;}
 edgeDistance=yes?dist:-dist;return smoothstep(-3.,3.,edgeDistance);}
 `,te=b(v,h),ye=new r.ShaderMaterial({uniforms:f,vertexShader:H,fragmentShader:ee+`
 void main(){vec3 p=point(coord),N=norm(coord);float result=0.;
 vec2 radius=vec2(1.,float(textureSize(d,0).x)/float(textureSize(d,0).y))*35.*.38/max(10.,length(p-world[3].xyz));
 for(int i=0;i<8;i++){float rot=mod(gl_FragCoord.x,3.)+3.*mod(gl_FragCoord.y,3.);
 float t=float(i)*2.4+rot*2.0943951+rot*.077;
 vec3 delta=point(coord+radius*vec2(cos(t),sin(t))*(.09+.11*float(i)+.009*rot))-p;
 float l=length(delta);result+=max(0.,dot(delta,N)-.22)/max(l,.1)*(1.-smoothstep(10.,35.,l));}
 gl_FragColor=vec4(vec3(1.-.6*min(1.,result*.37)),1.);}`}),M=new r.ShaderMaterial({uniforms:f,vertexShader:H,fragmentShader:ee+`
 void main(){
 vec3 p=point(coord),N=norm(coord),G=pow(max(vec3(0.),texture2D(g,coord).rgb),vec3(.45455));
 vec3 sum=vec3(0.),shine=vec3(0.);
 float valid=0.;float spill=0.;edgeDistance=0.;if(count>0||mask!=0){valid=boundary(-(p+4.*N).xz)*smoothstep(-4.,2.,p.y+4.*N.y)*smoothstep(-4.,2.,ceil-p.y-4.*N.y);
 // Ortak hacimde \u0131\u015F\u0131k duvar varm\u0131\u015F gibi kesilmesin.
 if(openPlan>0.){
 vec2 xy=-p.xz;
 float t=min(xy.y-seam.y,seam.z-xy.y);
 float bridge=smoothstep(-1.,18.,t)*(1.-smoothstep(12.,140.,abs(xy.x-seam.x)));
 valid=max(valid,bridge*smoothstep(-4.,2.,p.y+4.*N.y)*smoothstep(-4.,2.,ceil-p.y-4.*N.y));
 edgeDistance=max(edgeDistance,bridge*50.);
 }
 if(p.y<208.&&edgeDistance<50.)for(int j=0;j<${A.length};j++){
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
 if(type>1.5&&abs(a.x+${plan.walls.find(e=>e.id==="D6").a1+2.5})<.01){
 vec2 q=vec2(p.z+1076.,p.y-164.);
 vec2 edge=q.y>0.?normalize(q)*36.:vec2(sign(q.x)*36.,max(q.y,-54.));
 a=vec3(-${plan.walls.find(e=>e.id==="D6").a1+4.85},164.+edge.y,-1076.+edge.x);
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
 // Koni s\u0131n\u0131rlar\u0131 38 ve 22 derece. Duvar\u0131n tepe b\xF6l\xFCm\xFCnde \u0131\u015F\u0131k s\u0131k\u0131\u015Fmas\u0131n.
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
 }`}),P=new r.ShaderMaterial({vertexShader:H,uniforms:{e:{value:w[1].o.texture},z:{value:w[0].o.texture},k:{value:1}},fragmentShader:"varying vec2 coord;uniform sampler2D e,z;uniform float k;void main(){gl_FragColor=mix(texture2D(z,coord),texture2D(e,coord),k);}"}),$=[];y.traverse(e=>{e.material===m.screenMat&&$.push(e)});let ve=m.furn.visible,U=[];y.traverse(e=>{(e.isDirectionalLight||e.isHemisphereLight)&&U.push(e)});let oe=new r.Frustum,ke=new r.Box3,K=[],ae=[];y.updateMatrixWorld(!0),y.traverse(e=>{if(!e.isMesh||!e.frustumCulled||e.isSkinnedMesh||e.isInstancedMesh||e.morphTargetInfluences)return;let t=e.geometry;t.boundingBox||t.computeBoundingBox(),ae.push({o:e,geo:t,matrix:e.matrixWorld.clone(),bb:t.boundingBox.clone().applyMatrix4(e.matrixWorld)})});let V=Object.values(m.nights),C=V.length+Object.keys(m.devicesB.items).length+3,ie=Array.from({length:C}).map(()=>new r.Vector3),ne=b(C,1),re=new Uint8Array(C*4),se=new r.ShaderMaterial({uniforms:{dep:{value:null},pts:{value:ie}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D dep;uniform vec3 pts[${C}];
 void main(){vec3 v=pts[int(gl_FragCoord.x)];float z=texture2D(dep,v.xy).r;
 gl_FragColor=vec4(step(v.z,z),0.,0.,1.);}`});function he(e){V.splice(3,1/0,...Object.values(m.devicesB.items)),V.forEach(({b:a},n)=>{let o=ie[n].setFromMatrixPosition(a.matrixWorld).applyMatrix4(u.matrixWorldInverse);o.multiplyScalar(1-1.55/Math.max(2,-o.z)).applyMatrix4(u.projectionMatrix).multiplyScalar(.5).addScalar(.5)});let t=z.material;z.material=se,se.uniforms.dep.value=e.depthTexture,s.setRenderTarget(ne),s.render(F,W),s.readRenderTargetPixels(ne,0,0,C,1,re),z.material=t,V.forEach((a,n)=>a.seen=!!re[4*n])}function O(e=1){let t=q.noktalar.find(o=>o.id==="311").x+u.position.x,a=1039+u.position.z;m.bathReturn.visible=!(t>0&&a>0&&Math.hypot(t,a)<85&&a*28>t*3&&u.getWorldDirection(new r.Vector3).x<-.32);let n=U.map(o=>[o.intensity,o.color.clone(),o.groundColor?.clone()]);if(!f.day.value)for(let o of U)o.isDirectionalLight?o.intensity=0:(o.color.set(16777215),o.groundColor.set(16777215));try{u.updateMatrixWorld(),f.proj.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),f.inv.value.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse);for(let o of e===1?[1]:e===0?[0]:[0,1]){let{g:i,n:p}=w[o];m.furn.visible=!!o,y.updateMatrixWorld();let c=y.matrixWorldAutoUpdate;y.matrixWorldAutoUpdate=!1,oe.setFromProjectionMatrix(f.proj.value);for(let l of ae){let d=l.o;!d.visible||d.children.length||l.geo!==d.geometry||(l.matrix.equals(d.matrixWorld)||(l.matrix.copy(d.matrixWorld),l.bb.copy(d.geometry.boundingBox).applyMatrix4(d.matrixWorld)),oe.intersectsBox(l.bb)||(d.visible=!1,K.push(d)))}try{s.setRenderTarget(i),s.render(y,u),(o===0||e===1)&&he(i),$.forEach(d=>d.visible=!1);let l=y.matrixWorldAutoUpdate;y.matrixWorldAutoUpdate=!1;try{y.overrideMaterial=me,s.setRenderTarget(p),s.render(y,u)}finally{y.matrixWorldAutoUpdate=l}}finally{y.matrixWorldAutoUpdate=c;for(let l of K)l.visible=!0;K.length=0,$.forEach(l=>l.visible=!0),y.overrideMaterial=null,s.setRenderTarget(null),m.furn.visible=ve}}}finally{U.forEach((o,i)=>{let[p,c,l]=n[i];o.intensity=p,o.color.copy(c),l&&o.groundColor.copy(l)})}}function N(e,t=1,a=0){f.intensity.value=e,f.mask.value=a,z.material=M;for(let n of t===1?[1]:t===0?[0]:[0,1]){let{g:o,n:i,o:p}=w[n];f.g.value=o.texture,f.n.value=i.texture,f.d.value=o.depthTexture,z.material=ye,s.setRenderTarget(te),s.render(F,W),f.ao.value=te.texture,z.material=M,s.setRenderTarget(p);let c=S.id,l=s.autoClear;try{if(!Q.length)s.render(F,W);else for(let[d,T,ze]of Q)G(d),le(T,ze),M.blending=r.CustomBlending,M.blendEquation=r.MaxEquation,M.blendSrc=r.OneFactor,M.blendDst=r.OneFactor,M.depthTest=!1,M.depthWrite=!1,s.render(F,W),s.autoClear=!1}finally{s.autoClear=l,G(c),M.blending=r.NoBlending}}z.material=P,P.uniforms.k.value=t,s.setRenderTarget(null),s.render(F,W)}function Y(e,t=0){N(e,1,t);let a=new Uint8Array(v*h*4);return g.readPixels(0,0,v,h,g.RGBA,g.UNSIGNED_BYTE,a),a}function ge(){let e=Y(0),t=Y(1),a=Y(0,1),n=0,o=0,i=0,p=0;for(let c=0;c<e.length;c+=4){let l=Math.max(...[0,1,2].map(d=>Math.abs(e[c+d]-t[c+d])));a[c]?(l>2&&o++,p=Math.max(l,p)):(i=Math.max(i,l),n++)}return N(1),{out:n,lit:o,m:i,max:p}}async function Se(e,t,a,n){m.jump(e,t,a,n),await _(),await _(),O(),N(1)}async function xe(){let e=[],t=[],a=u.rotation.y,n=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));for(let i=0;i<46;i++){await _();let p=performance.now();u.rotation.y=a+.12*Math.sin(i*.15),O(),n();let c=performance.now();N(.8),n(),i>=6&&(e.push(performance.now()-p),t.push(performance.now()-c))}u.rotation.y=a,O(),N(1);let o=i=>[...i].sort((p,c)=>p-c)[Math.ceil(.95*i.length)-1];return{times:e,pass:t,p95:o(e),light95:o(t),W:v,H:h}}x.document.body.style.cssText="margin:0";for(let e of x.document.body.children)e.contains(s.domElement)||(e.style.display="none");let Q=[];function we(e,t,a,n){let o=new Set(J.filter(({n:i})=>t[i.grup]>0).map(({n:i})=>i.oda));(o.has("Mutfak")||o.has("Salon"))&&(o.add("Mutfak"),o.add("Salon")),Q=[...o].map(i=>[n(i),i,t]),le(e,t)}function le(e,t){f.nis.value=e==="Banyo"&&t.L4||0,f.moon.value=e==="Hol"?.77:e==="Banyo"?.81:.89;let a=0,n=S===X||S===Z;f.openPlan.value=+n;let o=J.filter(({n:i})=>(i.oda===e||n&&["Mutfak","Salon"].includes(i.oda))&&t[i.grup]>0);f.spotOnly.value=+(o.length>0&&o.every(i=>i.v.w===1)),f.count.value=o.length,o.forEach(({n:i,v:p,e:c},l)=>{k[l].copy(p),E[l].copy(c);let d=t[i.grup],T=p.w;R[l].w=(i.grup==="CG"?.26:1)*d*(T===1?1.65:T===3?.62:T===2?.56:i.z>260?S.id==="hol"?.59:1.07:.78),i.grup!=="TVL"&&(a+=/^(KLED|ALT)$/.test(i.grup)?.009*d:d*(T===3?.052:i.grup==="HG"?.042:/^(AP1|AP2|HLED)$/.test(i.grup)?.34:T===1?.037:T===2?.16:i.z>260?.329:/Aplik/.test(i.ad)?.22:i.z<50?.155:.24))}),f.fill.value=.5*(1-Math.exp(-2*a))}let ce=w,be=[0,1].map(()=>{let e=b(v,h);return e.depthTexture=new r.DepthTexture(v,h,r.UnsignedIntType),{g:e,n:b(v,h),o:b(v,h)}}),D=null,L={dur:Math.min(2,devicePixelRatio),gez:1};function Me(e,t){if(e===3&&!D){let a=v*3,n=h*3;D=[0,1].map(()=>{let i=b(a,n);return i.depthTexture=new r.DepthTexture(a,n,r.UnsignedIntType),{g:i,n:b(a,n),o:new r.WebGLRenderTarget(a,n,{depthBuffer:!1})}});let o=!0;for(let{g:i,n:p,o:c}of D)for(let l of[i,p,c])s.setRenderTarget(l),o=o&&g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;s.setRenderTarget(null),(!o||g.isContextLost())&&(pe(),e=2)}e!==3&&D&&pe(),L.dur=e,L.gez=t}function pe(){w===D&&(w=ce);for(let e of D)e.g.depthTexture.dispose(),e.g.dispose(),e.n.dispose(),e.o.dispose();D=null}function de(e){let t=e?L.gez:L.dur;w=e&&t===1?be:t===3?D:ce,P.uniforms.e.value=w[1].o.texture,P.uniforms.z.value=w[0].o.texture,s.getPixelRatio()!==t&&s.setPixelRatio(t)}de(!1);let fe={quality:de,level:L,setLevel:Me,leak:ge,Q:m,cam:u,r:s,u:f,light:N,zone:G,update:we,items:j,bench:xe,capture:O,scene:y,project(e,t,a){let n=new r.Vector3(-e,a,-t).project(u);return[(1+n.x)*v/2,(1-n.y)*h/2,n.z]}};x.engine=fe,parent.runB&&parent.runB(fe)}De().catch(x=>{console.error(x),parent.failB(x)});})();
