(()=>{var U=()=>new Promise(x=>requestAnimationFrame(x));async function we(){let x=window;for(;!x.qa?.state.ready;)await U();let u=x.qa,d=u.cam,s=u.renderer,v=u.scene,n=u.threeB,K=parent.datasetB,E=K.noktalar.filter(e=>e.durum!=="kalkt\u0131"&&e.tur==="I\u015F\u0131k");for(let e of E.filter(t=>["HG","CG"].includes(t.grup))){let t=new n.Group;t.position.set(-e.x+(e.grup==="CG"?1.55:0),e.z,-e.y),t.rotation.y=Math.PI/2;for(let[a,r,o,i,m]of e.grup==="HG"?[[12,8,1,.5,3158840],[9,2,.2,1.1,16773072]]:[[8,8,.76,.38,3158840],[5.6,2,.22,.84,16773072]]){let c=new n.Mesh(new n.BoxGeometry(a,r,o),new n.MeshStandardMaterial({color:m}));c.position.set(0,r===2?-.9:0,i),t.add(c)}t.userData.surface=!0,u.nights??={},u.nights[e.id]={b:t.children[0],f:{nodes:[e],x:e.x,y:e.y,z:e.z,dx:-1,dy:0,units:1}},u.nightTrimB.add(t)}let D=[],T=[],F=[],be=[],R=[],ce=Object.values(K.spotSirasi).flat();for(let e of E){let t=e.son||/Üst dolap altı|Kemer LED/.test(e.ad),a=new n.Vector4(-e.x,e.z,-e.y,e.son?3:ce.includes(e.id)?1:t?2:0),r=new n.Vector3(a.x,a.y,a.z);if(e.grup==="CG"&&(a.x+=4,r.x+=4),e.son)r.set(-e.son[0],e.son[2],-e.son[1]);else if(t){let o=e.yuz.startsWith("D3")?"x":"z";a[o]+=35,r[o]-=35}D.push(a),T.push(r),F.push(new n.Vector4(1,.87,.734,0))}for(;D.length<64;)D.push(new n.Vector4),T.push(new n.Vector3),F.push(new n.Vector4);let Y=E.map((e,t)=>({n:e,v:D[t].clone(),e:T[t].clone()}));D.length=F.length=T.length=64;let Q=plan.zones.find(e=>e.id==="mutfak"),J=plan.zones.find(e=>e.id==="salon"),O=Q.poly.filter(([e,t])=>J.poly.some(([a,r])=>a===e&&r===t)),W=Array.from({length:Math.max(...plan.zones.map(e=>e.poly.length))},()=>new n.Vector2);for(let e of plan.walls)for(let t of e.ops)!t.tip&&!t.sill&&R.push(new n.Vector4(e.axis==="x"?1:0,(e.a0+e.a1)/2,t.r0,t.r1));let k;function G(e){k=plan.zones.find(a=>a.id===e),W.forEach((a,r)=>a.set(...k.poly[r]||k.poly[0]));let t=x.plan.walls;for(let a of W)for(let r of t){let o=r.axis==="x"?"y":"x",i=o==="x"?"y":"x";a[i]<r.r0-1||a[i]>r.r1+1||Math.min(Math.abs(a[o]-r.a0),Math.abs(a[o]-r.a1))<.01&&(a[o]=(r.a0+r.a1)/2)}}G("ebeveyn"),s.setPixelRatio(1),s.setSize(innerWidth,innerHeight);let y=s.domElement.width,h=s.domElement.height,pe=new n.MeshNormalMaterial({side:n.DoubleSide}),g=s.getContext(),S=(e,t)=>new n.WebGLRenderTarget(e,t,{minFilter:n.NearestFilter,magFilter:n.NearestFilter}),w=[0,1].map(()=>{let e=S(y*2,h*2);return e.depthTexture=new n.DepthTexture(y*2,h*2,n.UnsignedIntType),{g:e,n:S(y*2,h*2),o:new n.WebGLRenderTarget(y*2,h*2)}});for(let{g:e,n:t,o:a}of w)for(let r of[e,t,a])try{if(s.setRenderTarget(r),g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error("Hedef kurulamad\u0131")}finally{s.setRenderTarget(null)}let j=new n.Scene,B=new n.OrthographicCamera(-1,1,1,-1,0,2),M=new n.Mesh(new n.PlaneGeometry(2,2));j.add(M);let _="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",f=Object.fromEntries(Object.entries({moon:1,spotOnly:0,openPlan:0,seam:new n.Vector3(O[0][0],O[0][1],O[1][1]),fill:0,doors:R,day:0,ao:null,mode:0,contact:1,proj:new n.Matrix4,g:null,d:null,n:null,inv:new n.Matrix4,world:d.matrixWorld,src:D,endp:T,power:F,poly:W,count:E.length,intensity:1,mask:0,ceil:x.plan.H||269}).map(([e,t])=>[e,{value:t}])),X=`
 varying vec2 coord;uniform sampler2D g,d,n,ao;uniform mat4 inv,world,proj;
 uniform vec4 src[64],power[64];uniform vec3 endp[64];uniform int count,mask,mode,contact;
 uniform vec3 seam;uniform float moon,spotOnly,openPlan;uniform vec4 doors[${R.length}];uniform float fill,day;uniform float intensity,ceil;uniform vec2 poly[${W.length}];
 vec3 point(vec2 uv){vec4 v=inv*vec4(uv*2.-1.,texture2D(d,uv).r*2.-1.,1.);return v.xyz/v.w;}
 vec3 norm(vec2 uv){return normalize(mat3(world)*(texture2D(n,uv).xyz*2.-1.));}
 float edgeDistance;
 float boundary(vec2 p){
 bool yes=false;float dist=1e5;
 for(int i=1;i<${W.length};++i){vec2 a=poly[i-1],b=poly[i],v=b-a;
 dist=min(dist,length(p-a-v*clamp(dot(p-a,v)/max(.0001,dot(v,v)),0.,1.)));
 if((a.y>p.y)!=(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)yes=!yes;}
 edgeDistance=yes?dist:-dist;return smoothstep(-3.,3.,edgeDistance);}
 `,Z=S(y,h),de=new n.ShaderMaterial({uniforms:f,vertexShader:_,fragmentShader:X+`
 void main(){vec3 p=point(coord),N=norm(coord);float result=0.;
 vec2 radius=vec2(1.,float(textureSize(d,0).x)/float(textureSize(d,0).y))*35.*.38/max(10.,length(p-world[3].xyz));
 for(int i=0;i<8;i++){float rot=mod(gl_FragCoord.x,3.)+3.*mod(gl_FragCoord.y,3.);
 float t=float(i)*2.4+rot*2.0943951+rot*.077;
 vec3 delta=point(coord+radius*vec2(cos(t),sin(t))*(.09+.11*float(i)+.009*rot))-p;
 float l=length(delta);result+=max(0.,dot(delta,N)-.22)/max(l,.1)*(1.-smoothstep(10.,35.,l));}
 gl_FragColor=vec4(vec3(1.-.6*min(1.,result*.37)),1.);}`}),b=new n.ShaderMaterial({uniforms:f,vertexShader:_,fragmentShader:X+`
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
 if(p.y<208.&&edgeDistance<50.)for(int j=0;j<${R.length};j++){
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
 if(type>1.5&&abs(a.x+516.)<.01){
 vec2 q=vec2(p.z+1076.,p.y-164.);
 vec2 edge=q.y>0.?normalize(q)*36.:vec2(sign(q.x)*36.,max(q.y,-54.));
 a=vec3(-518.35,164.+edge.y,-1076.+edge.x);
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
 vec3 night=1.-exp(-1.4*light);night+=vec3(.077,.085,.102)*(1.-smoothstep(.0,.54,night.g));gl_FragColor=vec4(mix(min(vec3(.95),night),G+intensity*cover*sum*.13,day),1.);
 }`}),A=new n.ShaderMaterial({vertexShader:_,uniforms:{e:{value:w[1].o.texture},z:{value:w[0].o.texture},k:{value:1}},fragmentShader:"varying vec2 coord;uniform sampler2D e,z;uniform float k;void main(){gl_FragColor=mix(texture2D(z,coord),texture2D(e,coord),k);}"}),q=[];v.traverse(e=>{e.material===u.screenMat&&q.push(e)});let fe=u.furn.visible,P=[];v.traverse(e=>{(e.isDirectionalLight||e.isHemisphereLight)&&P.push(e)});let ee=new n.Frustum,Me=new n.Box3,I=[],te=[];v.updateMatrixWorld(!0),v.traverse(e=>{if(!e.isMesh||!e.frustumCulled||e.isSkinnedMesh||e.isInstancedMesh||e.morphTargetInfluences)return;let t=e.geometry;t.boundingBox||t.computeBoundingBox(),te.push({o:e,geo:t,matrix:e.matrixWorld.clone(),bb:t.boundingBox.clone().applyMatrix4(e.matrixWorld)})});let L=Object.values(u.nights),C=L.length+Object.keys(u.devicesB.items).length+3,oe=Array.from({length:C}).map(()=>new n.Vector3),ae=S(C,1),ie=new Uint8Array(C*4),re=new n.ShaderMaterial({uniforms:{dep:{value:null},pts:{value:oe}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D dep;uniform vec3 pts[${C}];
 void main(){vec3 v=pts[int(gl_FragCoord.x)];float z=texture2D(dep,v.xy).r;
 gl_FragColor=vec4(step(v.z,z),0.,0.,1.);}`});function me(e){L.splice(3,1/0,...Object.values(u.devicesB.items)),L.forEach(({b:a},r)=>{let o=oe[r].setFromMatrixPosition(a.matrixWorld).applyMatrix4(d.matrixWorldInverse);o.multiplyScalar(1-1.55/Math.max(2,-o.z)).applyMatrix4(d.projectionMatrix).multiplyScalar(.5).addScalar(.5)});let t=M.material;M.material=re,re.uniforms.dep.value=e.depthTexture,s.setRenderTarget(ae),s.render(j,B),s.readRenderTargetPixels(ae,0,0,C,1,ie),M.material=t,L.forEach((a,r)=>a.seen=!!ie[4*r])}function V(e=1){let t=498+d.position.x,a=1039+d.position.z;u.bathReturn.visible=!(t>0&&a>0&&Math.hypot(t,a)<85&&a*28>t*3&&d.getWorldDirection(new n.Vector3).x<-.32);let r=P.map(o=>[o.intensity,o.color.clone(),o.groundColor?.clone()]);if(!f.day.value)for(let o of P)o.isDirectionalLight?o.intensity=0:(o.color.set(16777215),o.groundColor.set(16777215));try{d.updateMatrixWorld(),f.proj.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),f.inv.value.multiplyMatrices(d.matrixWorld,d.projectionMatrixInverse);for(let o of e===1?[1]:e===0?[0]:[0,1]){let{g:i,n:m}=w[o];u.furn.visible=!!o,v.updateMatrixWorld();let c=v.matrixWorldAutoUpdate;v.matrixWorldAutoUpdate=!1,ee.setFromProjectionMatrix(f.proj.value);for(let l of te){let p=l.o;!p.visible||p.children.length||l.geo!==p.geometry||(l.matrix.equals(p.matrixWorld)||(l.matrix.copy(p.matrixWorld),l.bb.copy(p.geometry.boundingBox).applyMatrix4(p.matrixWorld)),ee.intersectsBox(l.bb)||(p.visible=!1,I.push(p)))}try{s.setRenderTarget(i),s.render(v,d),(o===0||e===1)&&me(i),q.forEach(p=>p.visible=!1);let l=v.matrixWorldAutoUpdate;v.matrixWorldAutoUpdate=!1;try{v.overrideMaterial=pe,s.setRenderTarget(m),s.render(v,d)}finally{v.matrixWorldAutoUpdate=l}}finally{v.matrixWorldAutoUpdate=c;for(let l of I)l.visible=!0;I.length=0,q.forEach(l=>l.visible=!0),v.overrideMaterial=null,s.setRenderTarget(null),u.furn.visible=fe}}}finally{P.forEach((o,i)=>{let[m,c,l]=r[i];o.intensity=m,o.color.copy(c),l&&o.groundColor.copy(l)})}}function N(e,t=1,a=0){f.intensity.value=e,f.mask.value=a,M.material=b;for(let r of t===1?[1]:t===0?[0]:[0,1]){let{g:o,n:i,o:m}=w[r];f.g.value=o.texture,f.n.value=i.texture,f.d.value=o.depthTexture,M.material=de,s.setRenderTarget(Z),s.render(j,B),f.ao.value=Z.texture,M.material=b,s.setRenderTarget(m);let c=k.id,l=s.autoClear;try{if(!$.length)s.render(j,B);else for(let[p,z,ge]of $)G(p),ne(z,ge),b.blending=n.CustomBlending,b.blendEquation=n.MaxEquation,b.blendSrc=n.OneFactor,b.blendDst=n.OneFactor,b.depthTest=!1,b.depthWrite=!1,s.render(j,B),s.autoClear=!1}finally{s.autoClear=l,G(c),b.blending=n.NoBlending}}M.material=A,A.uniforms.k.value=t,s.setRenderTarget(null),s.render(j,B)}function H(e,t=0){N(e,1,t);let a=new Uint8Array(y*h*4);return g.readPixels(0,0,y,h,g.RGBA,g.UNSIGNED_BYTE,a),a}function ue(){let e=H(0),t=H(1),a=H(0,1),r=0,o=0,i=0,m=0;for(let c=0;c<e.length;c+=4){let l=Math.max(...[0,1,2].map(p=>Math.abs(e[c+p]-t[c+p])));a[c]?(l>2&&o++,m=Math.max(l,m)):(i=Math.max(i,l),r++)}return N(1),{out:r,lit:o,m:i,max:m}}async function ze(e,t,a,r){u.jump(e,t,a,r),await U(),await U(),V(),N(1)}async function ve(){let e=[],t=[],a=d.rotation.y,r=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));for(let i=0;i<46;i++){await U();let m=performance.now();d.rotation.y=a+.12*Math.sin(i*.15),V(),r();let c=performance.now();N(.8),r(),i>=6&&(e.push(performance.now()-m),t.push(performance.now()-c))}d.rotation.y=a,V(),N(1);let o=i=>[...i].sort((m,c)=>m-c)[Math.ceil(.95*i.length)-1];return{times:e,pass:t,p95:o(e),light95:o(t),W:y,H:h}}x.document.body.style.cssText="margin:0";for(let e of x.document.body.children)e.contains(s.domElement)||(e.style.display="none");let $=[];function ye(e,t,a,r){let o=new Set(Y.filter(({n:i})=>t[i.grup]>0).map(({n:i})=>i.oda));(o.has("Mutfak")||o.has("Salon"))&&(o.add("Mutfak"),o.add("Salon")),$=[...o].map(i=>[r(i),i,t]),ne(e,t)}function ne(e,t){f.moon.value=e==="Hol"?.77:e==="Banyo"?.81:.89;let a=0,r=k===Q||k===J;f.openPlan.value=+r;let o=Y.filter(({n:i})=>(i.oda===e||r&&["Mutfak","Salon"].includes(i.oda))&&t[i.grup]>0);f.spotOnly.value=+(o.length>0&&o.every(i=>i.v.w===1)),f.count.value=o.length,o.forEach(({n:i,v:m,e:c},l)=>{D[l].copy(m),T[l].copy(c);let p=t[i.grup],z=m.w;F[l].w=(i.grup==="CG"?.26:1)*p*(z===1?1.65:z===3?.62:z===2?.56:i.z>260?k.id==="hol"?.59:1.07:.78),i.grup!=="TVL"&&(a+=/^(KLED|ALT)$/.test(i.grup)?.009*p:p*(z===3?.052:i.grup==="HG"?.042:/^(AP1|AP2|HLED)$/.test(i.grup)?.34:z===1?.037:z===2?.16:i.z>260?.329:/Aplik/.test(i.ad)?.22:i.z<50?.155:.24))}),f.fill.value=.5*(1-Math.exp(-2*a))}let he=w,xe=[0,1].map(()=>{let e=S(y,h);return e.depthTexture=new n.DepthTexture(y,h,n.UnsignedIntType),{g:e,n:S(y,h),o:S(y,h)}});let NT=null;const LV={dur:Math.min(2,devicePixelRatio),gez:1};function DN(){if(w===NT)w=he;for(const a of NT){a.g.depthTexture.dispose();a.g.dispose();a.n.dispose();a.o.dispose()}NT=null}function SL(dur,gez){if(dur===3&&!NT){const a=y*3,b=h*3,gl=s.getContext();NT=[0,1].map(()=>{let g=S(a,b);return g.depthTexture=new n.DepthTexture(a,b,n.UnsignedIntType),{g,n:S(a,b),o:new n.WebGLRenderTarget(a,b,{depthBuffer:!1})}});let ok=!0;for(const q of NT)for(const t of [q.g,q.n,q.o]){s.setRenderTarget(t);ok=ok&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE}s.setRenderTarget(null);if(!ok||gl.isContextLost()){DN();dur=2}}if(dur!==3&&NT)DN();LV.dur=dur;LV.gez=gez}function se(e){let t=e?LV.gez:LV.dur;w=e&&t===1?xe:t===3?NT:he,A.uniforms.e.value=w[1].o.texture,A.uniforms.z.value=w[0].o.texture;s.getPixelRatio()!==t&&s.setPixelRatio(t)}se(!1);let le={quality:se,level:LV,setLevel:SL,leak:ue,Q:u,cam:d,r:s,u:f,light:N,zone:G,update:ye,items:E,bench:ve,capture:V,scene:v,project(e,t,a){let r=new n.Vector3(-e,a,-t).project(d);return[(1+r.x)*y/2,(1-r.y)*h/2,r.z]}};x.engine=le,parent.runB&&parent.runB(le)}we().catch(x=>{console.error(x),parent.failB(x)});})();
