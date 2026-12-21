import './prova_hizli.js'
import {hesap} from './tesisat_veri.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {RoundedBoxGeometry} from './prova_kose.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
let qaTag='';const qaParts=new WeakMap(),qaModels=new WeakMap(),qaNames=new WeakMap();
const $=s=>document.querySelector(s), P=window.plan,H=P.H, pi=Math.PI, mobile=innerWidth<700,lite=/kalite=dusuk/.test(location.search),scene=new T.Scene(),roof=new T.Group(),outside=new T.Group(),cam=new T.PerspectiveCamera(68,1,2,9000),dolly=new T.PerspectiveCamera(34,1,2,9000),ortho=new T.OrthographicCamera(),r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
$('#v').append(r.domElement);scene.add(roof,outside);scene.background=new T.Color('#e9f3fc');r.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:1.5));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.00
scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.68
const sun=new T.DirectionalLight(0xffedcf,3),hemi=new T.HemisphereLight(0xffebd6,0xffd5ad,1.25)
sun.target.position.set(-425,0,-590);scene.add(sun,sun.target,hemi);sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile||lite?2048:Math.min(4096,r.capabilities.maxTextureSize));Object.assign(sun.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:20,far:4000});sun.shadow.normalBias= .44;sun.shadow.bias=-.00016;sun.shadow.radius=2.8
sun.shadow.camera.updateProjectionMatrix()
let high=!lite&&!mobile;const rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1),samples:mobile||lite?0:4})
const post=new T.Scene(),quadCam=new T.OrthographicCamera(-1,1,1,-1,0,2)
const shader=new T.ShaderMaterial({uniforms:{dayMix:{value:1},printUV:{value:new T.Vector4(0,0,1,1)},quality:{value:high?1:0},img:{value:rt.texture},dep:{value:rt.depthTexture},sz:{value:new T.Vector2()},focal:{value:1},zoom:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`uniform float dayMix;uniform vec4 printUV;uniform float quality;uniform sampler2D img,dep;uniform vec2 sz;uniform float focal;uniform float zoom;varying vec2 v;
float depth(vec2 p){if(zoom>0.)return 1.+4999.*texture2D(dep,p).r;return 18000./(9000.-texture2D(dep,p).r*8998.);}
vec3 pos(vec2 p){if(zoom>0.)return vec3((p-.5)*sz*zoom,-depth(p));return vec3((printUV.xy+p*printUV.zw-.5)*sz/printUV.zw/focal,-1.)*depth(p);}
void main(){
vec3 c=texture2D(img,v).rgb;
vec2 d=vec2(.58)/sz;
vec3 aa=.25*(texture2D(img,v+d).rgb+texture2D(img,v-d).rgb+texture2D(img,v+vec2(d.x,-d.y)).rgb+texture2D(img,v+vec2(-d.x,d.y)).rgb);
// Tek piksellik geçersiz değerleri komşudan doldur.
if(!(c.r+c.g+c.b>=0.))c=texture2D(img,v+vec2(3.)/sz).rgb;if(!(aa.r+aa.g+aa.b>=0.))aa=c;
c=mix(c,aa,.48);vec3 p=pos(v);vec2 dx=vec2(1./sz.x,0.),dy=vec2(0.,1./sz.y);
vec3 a=pos(v+dx)-p,b=p-pos(v-dx),e=pos(v+dy)-p,f=p-pos(v-dy);
vec3 norm=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(e.z)<abs(f.z)?e:f)+vec3(0.,0.,1.e-8));
float ao=0.;float phi=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
vec2 dir=vec2(cos(phi),sin(phi));float scale=zoom>0.?36./zoom:min(115.,focal*15./max(-p.z,1.));
float samples=quality>.5?24.:10.;for(int i=0;i<24;i++){if(float(i)>=samples)break;
float t=(float(i)+.5)/samples;vec2 u=v+dir*(1.8+scale*t*t)/sz;
vec3 diff=pos(u)-p;float dist=length(diff);
ao+=smoothstep(.35,2.,dist)*max(dot(norm,diff)/max(dist,.15)-.105,0.)*(1.-smoothstep(1.,zoom>0.?45.:15.,dist));
dir=mat2(-.737,-.675,.675,-.737)*dir;}
if(!(ao>=0.&&ao<1.e4)||!(abs(norm.z)<=1.01)){ao=0.;norm=vec3(0.,0.,1.);}
c*=max(.58,exp(-ao*(zoom>0.?6.:mix(3.15,4.5,dayMix))/samples*(zoom>0.?1.:.45+.55*smoothstep(.1,.48,1.-abs(norm.z)))));
// Local light falloff is carried by the fixtures. Avoid displaced bloom copies.
c+=vec3(.003,.002,.001)*max(0.,1.-length(c))*smoothstep(.12,.83,norm.y*.5+.5);c*=vec3(1.018,.992,.945);vec2 frameUV=printUV.xy+v*printUV.zw;c*=1.045-.27*dot(frameUV-.5,frameUV-.5);
if(-p.z>8000.)c*=mix(vec3(1.),vec3(.58,.92,1.58),dayMix*smoothstep(.13,.45,c.g));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})
post.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
let orbit=false,photoScale=0;const view3=()=>orbit?dolly:top?ortho:cam;function render(){shader.uniforms.dayMix.value=1-dusk;shader.uniforms.quality.value=high?1:0;
if(!r.extensions.has('EXT_color_buffer_float'))return r.render(scene,view3())
let wh=r.getDrawingBufferSize(shader.uniforms.sz.value);rt.setSize(wh.x,wh.y);shader.uniforms.focal.value=wh.y*.5*(orbit?dolly:cam).projectionMatrix.elements[5]
shader.uniforms.zoom.value=top&&!orbit?2*ortho.top/(ortho.zoom*(photoScale||wh.y)):0;r.setRenderTarget(rt);r.render(scene,view3());r.setRenderTarget(null);r.render(post,quadCam)}

let seed=40;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const tex=k=>{let t=new T.TextureLoader().load(window.__DOKU[k].map);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=r.capabilities.getMaxAnisotropy();return t}
const mat=(color,map,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,map:map||null,roughness,metalness})
const spotPower={value:1}
const wall=mat(0xefeae0),white=mat(0xfffaf0),sage=mat(0x89a587),dark=mat(0x625e55),oak=mat(0xd7b38b),nickel=mat(0xb1aea5,null,.32,.65),black=mat(0x232221,null,.18,.32),stone=mat(0xe4dfd2),linen=mat(0xf1e2cc),green=mat(0x87956a),glass=mat(0xc6dfdf,null,.12,.3),mirror=mat(0xe3ddcf,null,.13,.85),led=new T.MeshBasicMaterial({color:new T.Color(3.6,1.86,.78),toneMapped:false}),art=mat(0xffffff,tex('tablo_1')),tile=mat(0xe4ded3)
Object.assign(glass,{transparent:true,opacity:.13,depthWrite:false})
function grain(m,key,size,power){const t=tex(key);m.onBeforeCompile=s=>{s.uniforms.spotPower=spotPower;s.uniforms.fabric={value:t};s.vertexShader='varying vec3 posW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nposW=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader='varying vec3 posW;uniform float spotPower;uniform sampler2D fabric;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
vec3 p=posW/${size.toFixed(1)};vec3 n=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));vec2 uvw=n.y>.65?p.xz:n.x>.65?p.zy:p.xy;
diffuseColor.rgb*=1.+${power}*(texture2D(fabric,uvw).r-.55);
${m===wall?`vec2 xy=-posW.xz;
float edge=min(min(abs(xy.x-55.),abs(xy.x-805.)),min(abs(xy.y-208.),abs(xy.y-488.)));
if(xy.x<366.)edge=xy.y>375.?999.:min(abs(xy.x-40.),min(abs(xy.y-40.),abs(xy.x-326.)));else edge=min(abs(xy.x-820.),min(abs(xy.y-193.),abs(xy.y-488.)));
if(xy.y<0.||xy.x>366.&&xy.y<153.)edge=999.;if(xy.y>${(D1.a1+P.siva).toFixed(3)})edge=(xy.x>${(D2.a1+P.siva).toFixed(3)}&&xy.x<500.&&xy.y<${(D5.a0-P.siva).toFixed(3)})?min(min(abs(xy.x-${(D2.a1+42).toFixed(3)}),abs(xy.x-460.)),min(abs(xy.y-${(D1.a1+42).toFixed(3)}),abs(xy.y-${(D5.a0-42).toFixed(3)}))):999.;

diffuseColor.rgb*=.68+.32*smoothstep(0.,45.,posW.y);

if(posW.y>254. && n.y>.85)diffuseColor.rgb*=vec3(1.95,2.19,2.58);
float hLight=245.-posW.y;
if(n.y<.4&&hLight>0.&&edge<90.){
float across=xy.y>${(D1.a1+P.siva).toFixed(3)}?min(abs(xy.x-${(D2.a1+22).toFixed(3)}),abs(xy.x-480.)):min(abs(xy.y-173.),min(abs(xy.y-508.),abs(xy.x-840.)));
float along=xy.y>${(D1.a1+P.siva).toFixed(3)}?xy.y-637.:(abs(xy.x-840.)<36.?xy.y-243.:xy.x-415.);
float coneD=length(vec2(mod(along+51.,102.)-51.,across));
float fall=(1.-smoothstep(.28,.53,coneD/max(hLight,1.)))*exp(-hLight*.011);
diffuseColor.rgb+=(xy.x>366.&&xy.y<530.?spotPower:1.)*vec3(.66,.32,.108)*fall;
}`:''}
`)};m.customProgramCacheKey=()=>key+size+power}
grain(linen,'kumas',43,.5);grain(oak,'ahsap',80,.56);grain(wall,'duvar',135,.19);grain(stone,'tas',90,.17);grain(tile,'seramik',64,.28)
// Üç eksende dünya ölçülü PBR, kaynak GLB'lerin UV ve ölçeklerinden bağımsız.
const surfaceCache=new Map()
function surf(key,channel){
let code=key+channel
if(surfaceCache.has(code))return surfaceCache.get(code)
const uri=!mobile&&!lite&&['oak_veneer_01','rough_linen','marble_01','Marble006'].includes(key)?
 'pbr/y7/'+key+(key==='Marble006'?'_2K-JPG_'+({map:'Color',rough:'Roughness',normal:'NormalGL'})[channel]:'_'+({map:'diff',rough:'rough',normal:'nor_gl'})[channel])+'.jpg':window.__DOKU[key]?.[channel]||'pbr/'+key+(/Marble/.test(key)?'_1K-JPG_'+({map:'Color',rough:'Roughness',normal:'NormalGL'})[channel]:'_'+({map:'Diffuse',rough:'Rough',normal:'nor_gl'})[channel])+'.jpg'
const t=new T.TextureLoader().load(uri,()=>dirty=true);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=r.capabilities.getMaxAnisotropy()
surfaceCache.set(code,t);return t}
function surface(m,key,scale,amount,norm,rough,style='plain'){
m.name=key+"_"+style+"_"+scale;const previous=m.onBeforeCompile
m.roughness=rough
const cache='cila'+[key,scale,amount,norm,rough,style].join('/')
const maps=['map','normal','rough'].map(k=>surf(key,k))
m.onBeforeCompile=function(s,rend){
if(style==='wall')previous.call(m,s,rend)
s.uniforms.paper={value:maps[0]};s.uniforms.relief={value:maps[1]};s.uniforms.polish={value:maps[2]}
s.vertexShader='varying vec3 surfPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nsurfPos=(modelMatrix*vec4(transformed,1.)).xyz;')
s.fragmentShader='varying vec3 surfPos;uniform sampler2D paper,relief,polish;\n'+s.fragmentShader
s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
vec3 sp=surfPos/${scale.toFixed(2)};
vec3 axis=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
vec2 uvP=axis.y>.66?sp.xz:(axis.x>axis.z?sp.zy:sp.xy);
${style==='wood'?'if(axis.y>.66)uvP=uvP.yx;uvP*=vec2(.86,.64);':''}
${style==='island'?`float run=-surfPos.z;
float fold=run<398.?-1.:1.;
float wrapY=axis.z>.65?(run<398.?301.:496.)+fold*(93.-surfPos.y):run;
uvP=vec2(axis.x>.8?(-surfPos.x+93.-surfPos.y):-surfPos.x,wrapY)/206.;`:''}
float alb=dot(texture2D(paper,uvP).rgb,vec3(.28,.55,.17));
float rug=texture2D(polish,uvP).g;
roughnessFactor=clamp(roughnessFactor*(.74+.46*rug),.12,1.);
${style==='marble'||style==='island'?`float streak=texture2D(paper,uvP).r;
if(axis.y>.9 && surfPos.y>85. && surfPos.y<94.){
 float X=-surfPos.x,Y=-surfPos.z;
 float fall=(Y<102.||Y>375.&&Y<558.)?abs(X-26.):(X<195.&&Y>${(617+northDelta).toFixed(2)}?abs(Y-${(652+northDelta).toFixed(2)}):500.);
 diffuseColor.rgb+=vec3(.52,.29,.105)*exp(-fall*fall/430.);
}
if(axis.x>.92 && -surfPos.x<10.){
 float coffee=step(-surfPos.z,102.);float offset=coffee>.5?min(abs(143.-surfPos.y),abs(180.-surfPos.y)):abs(145.-surfPos.y);
 diffuseColor.rgb+=vec3(.56,.26,.065)*exp(-offset*.057);
}
diffuseColor.rgb*=.946+.23*alb;diffuseColor.rgb+=vec3(.38,.36,.30)*smoothstep(.21,.5,streak);diffuseColor.rgb-=.065*vec3(1.,.94,.84)*exp(-abs(streak-.35)*70.);
`:`diffuseColor.rgb*=1.+(alb-${key==='rough_linen'?'.56':'.59'})*${amount.toFixed(3)};`}
`)
s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
vec2 reliefXY=texture2D(relief,uvP).xy*2.-1.;
vec3 tx=axis.x>max(axis.y,axis.z)?vec3(0,0,1):vec3(1,0,0);
vec3 ty=axis.y>.66?vec3(0,0,1):vec3(0,1,0);
normal=normalize(normal+mat3(viewMatrix)*(tx*reliefXY.x+ty*reliefXY.y)*${norm.toFixed(3)});`)
}
m.customProgramCacheKey=()=>cache;m.needsUpdate=true;return m}
surface(wall,'duvar',90,.09,.13,.88,'wall')
surface(sage,'duvar',48,.055,.045,.495)
const frontFinish=surface(mat(0x89a587),'duvar',48,.055,.045,.495)
const frontPaint=frontFinish.onBeforeCompile.bind(frontFinish)
frontFinish.onBeforeCompile=(s,r)=>{
 frontPaint(s,r)
 s.vertexShader='attribute vec3 doorHalf; varying vec4 edgeData;'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nedgeData=vec4(uv,doorHalf.xy);')
 s.fragmentShader='varying vec4 edgeData;'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 pw=max(fwidth(edgeData.xy),vec2(.001));
 vec2 edge=(edgeData.zw-abs(edgeData.xy)-.13)/pw;
 outgoingLight*=1.-.58*clamp(1.05-min(edge.x,edge.y),0.,1.);
 #include <opaque_fragment>`)
}
frontFinish.customProgramCacheKey=()=> 'front-finish'
surface(white,'duvar' ,45,.06,.06,.6)
surface(oak,'oak_veneer_01',86,1.15,.27,.49,'wood')
surface(linen,'rough_linen',38,.72,.47,.9)
surface(stone,'marble_01',115,.12,.03,.36)
surface(tile,'marble_01',124,.38,.16,.46)
const rehearsal=self!==window.parent&&window.parent.datasetB
const innerWall=Object.fromEntries(P.walls.map(w=>[w.id,w])),{D1,D2,D3,D4,D5,D6}=innerWall
const northDelta=D3.a0-682 // Kuzey sırası ve doğu kolunun son modülü
const laundryY=D3.a1+P.siva-697,machineY=D4.a0-P.siva-807,childY=D4.a1+P.siva-823.5,
bathX=D6.a0-P.siva-498.5,bathY=D5.a1+P.siva-963,lavY=(1034+bathY+1149-71)/2-1045,westX=D2.a1+P.siva-308.5,bedX=D6.a1+P.siva-515
if(rehearsal)for(let n of rehearsal.noktalar)parent.bagCoz(n,P)
const lidsB={},keysB={}
function leafB(name,base,x,y,sign){
 let pivot=new T.Group(),part=new T.Group()
 pivot.position.set(-x,0,-y);part.position.set(x,0,y);pivot.add(part);base.add(pivot)
 ;(lidsB[name]??=[]).push({pivot,sign});return part
}
let root=scene
const nightTrimB=new T.Group();scene.add(nightTrimB);nightTrimB.visible=false
const furn=new T.Group(),heat=new T.Group(),air=new T.Group(),split=new T.Group(),plantRoom=new T.Group(),electrics=new T.Group()
scene.add(furn,heat,air,plantRoom,electrics);air.add(split)

let blocks=[],lines=[],shades=[],batch=new Map()
function mesh(geo,m,x,y,z,parent=root,cast=true){if(qaTag)qaParts.set(geo,[[qaTag,0,geo.attributes.position.count]]);let o=new T.Mesh(geo,m);o.position.set(-x,z,-y);o.castShadow=cast&&!m.transparent&&m!==led;o.receiveShadow=true;parent.add(o);return o}
function block(b){if(b[4]<173&&b[5]>12)blocks.push(b);if(b[4]<45&&b[5]>9)shades.push(b)}
const boxTemplates=new Map()
function box(b,m=wall,hit=false,rad=0,parent=root){let [a,c,d,e,f,h]=b,w=c-a,l=e-d,z=h-f;if(Math.min(w,l,z)<=0)return;if(hit)block(b)
if(rehearsal&&m===sage&&rad===.17&&rehearsal.gruplar.some(g=>g.kapak===qaTag)&&z>30){
 parent=leafB(qaTag,parent,a,d,w<l?-1:qaTag.includes('Çamaşır')?-1:1)
}
if(!rad&&Math.min(w,l,z)>1.1&&[sage,oak,linen,stone,white].includes(m))rad=.17
const key=[w,z,l,rad].join('/')
let proto=boxTemplates.get(key)
if(!proto){
 proto=rad?new RoundedBoxGeometry(w,z,l,rad<.35?1:3,rad):new T.BoxGeometry(w,z,l).toNonIndexed()
 boxTemplates.set(key,proto)
}
let geo=new T.BufferGeometry().copy(proto)
if(m===sage&&Math.min(w,l)<=2.1&&Math.max(w,l)>13&&z>10){
 let a=geo.attributes.position,uv=geo.attributes.uv
 for(let i=0;i<a.count;i++)uv.setXY(i,w<l?a.getZ(i):a.getX(i),a.getY(i))
 // Kapak ölçüsünü kenar gölgesi için ayrı öznitelik yerine renk kanalında taşı.
 let dim=new T.BufferAttribute(new Float32Array(a.count*3),3)
 for(let i=0;i<a.count;i++)dim.setXYZ(i,Math.max(w,l)/2,z/2,0)
 geo.setAttribute('doorHalf',dim);m=frontFinish
}
if(m===oak||m===linen){let uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(w,l)/95,uv.getY(i)*Math.max(z,Math.min(w,l))/95)}
if(!m.transparent){qaNames.set(geo,qaTag);let key=parent.id+'_'+m.id;if(!batch.has(key))batch.set(key,[parent,m,[]]);batch.get(key)[2].push(geo.translate(-(a+c)/2,(f+h)/2,-(d+e)/2));return}
return mesh(geo,m,(a+c)/2,(d+e)/2,(f+h)/2,parent)}
function cylinder(x,y,z,r,h,m,parent=root,rt=r){return mesh(new T.CylinderGeometry(rt,r,h,32),m,x,y,z+h/2,parent)}
function sphere(x,y,z,w,l,h,m,parent=root){let o=mesh(new T.SphereGeometry(1,20,12),m,x,y,z,parent);o.scale.set(w,l,h);return o}
const floorMaps=new Map()
function floor(k,x,X,y,Y){if(!floorMaps.has(k)){let c=document.createElement('canvas');c.width=2048;c.height=2048;let a=c.getContext('2d'),w=k?256:512,h=k?256:1024;a.scale(2,2)
for(let i=0;i<1024;i+=w)for(let j=0;j<1024;j+=h){a.fillStyle=k?'#eee8d9':'#d8d0bf';a.fillRect(i,j,w,h);a.strokeStyle=k?'#c7bfb1':'#b6ae9f';a.lineWidth=k?2.56:1.7;a.strokeRect(i,j,w,h)}
if(k)for(let i=0;i<=1024;i+=w)for(let j=0;j<=1024;j+=h){a.save();a.translate(i,j);a.rotate(pi/4);a.fillStyle='#879e80';a.fillRect(-13.58,-13.58,27.16,27.16);a.restore()}
floorMaps.set(k,new T.CanvasTexture(c))}
let t=floorMaps.get(k).clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set((X-x)/(k?80:120),(Y-y)/(k?80:120));t.offset.set(-X/(k?80:120),y/(k?80:120));t.colorSpace=T.SRGBColorSpace;t.anisotropy=r.capabilities.getMaxAnisotropy();let m=mat(0xffffff,t,.56);surface(m,'marble_01',105,.23,.08,.47,'floor');let geo=new T.PlaneGeometry(X-x,Y-y,y===(D3.a0+D3.a1)/2?260:1,y===(D3.a0+D3.a1)/2?73:1)
if(y===(D3.a0+D3.a1)/2){let p=geo.attributes.position;for(let i=0;i<p.count;i++){let wx=(X+x)/2-p.getX(i),wy=(y+Y)/2+p.getY(i),d=Math.hypot(Math.max(0,wx-3),wy<748?748-wy:Math.max(0,wy-789));p.setZ(i,wx<7.1||wy<757.5?Math.min(0,(d-30)*.02):0)}geo.computeVertexNormals()}
mesh(geo,m,(x+X)/2,(y+Y)/2,0,scene,false).rotation.x=-pi/2}
floor(true,-1,376,-1,((D1.a0+D1.a1)/2));floor(true,-1,((D2.a0+D2.a1)/2),((D1.a0+D1.a1)/2),((D3.a0+D3.a1)/2));floor(false,376,879,-52,((D1.a0+D1.a1)/2));floor(false,((D2.a0+D2.a1)/2),519,((D1.a0+D1.a1)/2),((D3.a0+D3.a1)/2));floor(false,0,519,((D3.a0+D3.a1)/2),834);floor(false,0,879,834,1150);floor(false,0,309+westX,1150,1254);floor(false,497.5+bathX,879,1150,1254)
qaTag='S:Merdiven';for(let [a,b,c,d,z] of P.steps)box([a,b,c,d,-65,z],stone);qaTag='';
const frost=Object.assign(mat(0xf3eee0),{transparent:true,opacity:.78});const record={}
// G2 • Salon yüzü. Mevcut süpürgeliğin yalnız ön çıkıntısını geri çek.
const lining=new T.Group(),skirtG2=new T.Group()
scene.add(lining,skirtG2)
// Önce kaplamayı çiz. Arkada kalan sıva piksellerini derinlik testi eler.
lining.renderOrder=-1

function buildLining(probe=false){
 const pitch=110/28, start=383.5-4*pitch, end=493.5+2*pitch
 const parts=[]
 // Aynı taramanın üç kanalı. Yüzeydeki küçük eğimleri ve saten yansımayı
 // doğrudan kesit üzerinde hesapla, dar profillerde sert yansıma üretme.
 const veneer=new T.ShaderMaterial({
  defines:probe?{STATIC_PROBE:1}:{},
  uniforms:{oakMap:{value:surf('oak_veneer_01','map')},relief:{value:surf('oak_veneer_01','normal')},
   polish:{value:surf('oak_veneer_01','rough')},day:shader.uniforms.dayMix,spotPower,
   tint:{value:probe?new T.Vector3(.245,.154,.092):new T.Vector3(.181,.114,.073)}},
  vertexShader:`attribute float shade; varying float gain; varying vec2 grain; varying vec3 pos;
   void main(){gain=shade; grain=uv; pos=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D oakMap,relief,polish;
   uniform float day,spotPower;uniform vec3 tint;
   varying float gain; varying vec2 grain;varying vec3 pos;
   void main(){
    float x=-pos.x,h=256.-pos.y;
    float width=fwidth(x);
    #ifdef STATIC_PROBE
    float ray=min(abs(x-415.4),abs(x-514.2));
    float cone=spotPower*(1.-smoothstep(.18,.57,length(vec2(ray,177.+pos.z))/max(1.,h)))*exp(-h*.008);
    #else
    float y=-pos.z;
    bool side=x<366. && y<153.;
    // Salon rayı (415,4 ve 514,2 / 177), mutfak rayı (346 / 116,5).
    float radius=1./max(1.,h*.42);
    vec2 offset=side?vec2(y-116.5,x-346.):vec2(x-415.4,y-177.);
    float fall=exp(-dot(offset,offset)*radius*radius);
    if(side){
     offset=vec2(y-24.,x-305.);
     fall+=.58*exp(-dot(offset,offset)*radius*radius);
    }else{
     offset.x-=98.8;
     fall+=exp(-dot(offset,offset)*radius*radius);
    }
    float cone=(side?1.:spotPower)*fall*exp(-h*.010);
    #endif
    float fiber=texture2D(oakMap,grain).g;
    vec2 n=texture2D(relief,grain).xy-.5;
    float satin=1.-texture2D(polish,grain).g;
    float profile=mix(gain,.84,smoothstep(.52,1.45,width));
    vec3 wood=tint*clamp(1.+(fiber-.495)*2.65+.56*n.x+.24*n.y,.48,1.58);
    wood*=profile*(.78+.22*smoothstep(0.,35.,pos.y))*(.85+.15*smoothstep(0.,12.,h));
    wood*=mix(vec3(.55,.545,.52),vec3(1.),day);
    wood*=1.+vec3(1.49,1.21,.87)*cone;
    wood+=vec3(.026,.021,.016)*satin*(.3+cone)*profile;
    #ifndef STATIC_PROBE
    if(side) wood*=.94;
    else if(pos.y>186.){
     vec2 gap=max(abs(vec2(x-438.5,pos.y-227.6))-vec2(54.5,16.35),vec2(0.));
     wood*=1.-.49*exp(-length(gap*vec2(.41,.27)));
    }
    if(x>502.8||y<.12) wood*=.38+.62*smoothstep(.21,.30,y<.12?366.-x:y-153.);
    #endif
    gl_FragColor=vec4(wood,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 function add(g,x,z,y,shade,seed=0){
  const p=g.attributes.position,uv=g.attributes.uv,s=[]
  for(let j=0;j<p.count;j++){
   uv.setXY(j,seed+(p.getX(j)+.5*p.getZ(j)-x)/124,(z+p.getY(j))/265+seed*.61)
   s.push(shade*(1-.26*Math.abs(g.attributes.normal.getX(j))))
  }
  g.setAttribute('shade',new T.Float32BufferAttribute(s,1))
  parts.push(g.translate(-x,z,-y))
 }
 function flat(a,b,z,Z,d,k,bevel=0){
  const g=bevel?new RoundedBoxGeometry(b-a,Z-z,d,1,bevel):new T.BoxGeometry(b-a,Z-z,d).toNonIndexed()
  add(g,(a+b)/2,(z+Z)/2,153+d/2,k)
 }
 // Tek parça frezeli yumuşak kesit. Derz tabanı da ahşap.
 function reeds(i,z,Z,offset=0){
  const a=start+i*pitch,seed=((i+offset)*.618034)%1
  const profile=[[0,1.92,.51],[.31,1.92,.54],[.41,2.13,.63],[.47,2.49,.75],[.57,2.68,.93],[.78,2.77,1.08],[1.18,2.8,1.04]]
  const points=profile.concat([...profile].reverse().map(([u,d,k])=>[pitch-u,d,k*.9]))
  const p=[],uv=[],s=[]
  function vertex(j,h){
   const [u,d,k]=points[j]
   p.push(-a-u,h,-153-d);uv.push(seed-u/118,h/268+seed*.67);s.push(k*(1+.022*Math.cos(i*4)))
  }
  for(let j=1;j<points.length;j++){
   vertex(j-1,z);vertex(j,z);vertex(j,Z);vertex(j-1,z);vertex(j,Z);vertex(j-1,Z)
   for(const h of [z,Z]){
    const [u]=points[j-1],[v]=points[j]
    const back=t=>{p.push(-a-t,h,-154.6);uv.push(seed-t/118,h/268+seed*.67);s.push(.58)}
    if(h===z){back(u);back(v);vertex(j,h);back(u);vertex(j,h);vertex(j-1,h)}
    else{back(u);vertex(j,h);back(v);back(u);vertex(j-1,h);vertex(j,h)}
   }
  }
  const g=new T.BufferGeometry()
  for(const [key,data,n] of [['position',p,3],['uv',uv,2],['shade',s,1]])g.setAttribute(key,new T.Float32BufferAttribute(data,n))
  g.computeVertexNormals();parts.push(g)
 }
 flat(366,503,0,5.5,1.62,.61)
 flat(366,503,255.1,256,.88,.36)
 // İki yüzdeki ilk aksa kadar tek parça yuvarlatılmış dış köşe.
 const lip=start-366, corner=lip+2.8
 if(probe)flat(366,start,5.5,255.1,2.8,.67,.15)
 else{
 add(new RoundedBoxGeometry(corner,249.6,corner,2,.19),(363.2+start)/2,130.3,(153-lip+155.8)/2,.88)
 flat(363.2,366,0,5.5,1.62,.61)
 flat(363.2,366,255.1,256,.88,.36)
 }
 flat(end,503,5.5,255.1,2.8,.67,.15)
 const sill=201,l=383.5-pitch,right=493.5+pitch
 if(probe){
 for(let i=0;i<34;i++){
  const x=start+(i+.5)*pitch
  reeds(i,5.5,x<l||x>right?255.1:sill)
 }
 flat(start,end,5.5,sill,1.88,.54)
 flat(start,l,sill,255.1,1.88,.54)
 flat(right,end,sill,255.1,1.88,.54)
 flat(l,right,sill,211,1.92,.92)
 flat(l,right,245.5,255.1,1.92,.92)
 flat(l,383.5,211,245.5,1.92,.92)
 flat(493.5,right,211,245.5,1.92,.92)
 }else{
 // Düz bant yok. Çıtalar klimanın arkasına kadar kesintisiz çıkar, üstünde sürer.
 const low=211.9,high=245.5
 for(let i=0;i<34;i++){
  const x=start+(i+.5)*pitch
  if(x<383.5||x>493.5)reeds(i,5.5,255.1)
  else{reeds(i,5.5,low);reeds(i,high,255.1)}
 }
 flat(start,end,5.5,low,1.88,.54)
 flat(start,383.5,low,255.1,1.88,.54)
 flat(493.5,end,low,255.1,1.88,.54)
 flat(383.5,493.5,high,255.1,1.88,.54)
 }
 // Yan yüzü aynı kesitle ör, eksenini dış köşeye göre döndür.
 if(!probe){
 const first=parts.length, inset=153-lip-38*pitch
 const lo=start-inset,hi=start+38*pitch
 flat(lo,hi,0,5.5,1.62,.61)
 flat(lo,hi,255.1,256,.88,.36)
 flat(lo,start,5.5,255.1,2.8,.67,.15)
 for(let i=0;i<38;i++)reeds(i,5.5,255.1,41)
 flat(start,hi,5.5,255.1,1.88,.54)
 for(const g of parts.slice(first))g.rotateY(-pi/2).translate(-519,0,lo)
 }
 const face=mesh(mergeGeometries(parts),veneer,0,0,0,lining)
 face.userData.detail='L01'
 return face
}
const woodFace=buildLining()
skirtG2.visible=false

box([498.5,500,814.5,839.5,0,H],wall);box([498.46,498.51,814.5,839.5,0,7.5],white)
for(let w of P.walls){
qaTag="W:"+w.id;let {id,axis,r0,r1,a0,a1,ops}=w,inner=/^D\d/.test(id),s=inner?P.siva:0,A=a0-(id==="M_D"?P.siva:s),B=a1+s,end=w.h||H
let b=(i,j,u,v,z,h)=>axis==='x'?[i,j,u,v,z,h]:[u,v,i,j,z,h],put=(i,j,u,v,z,h,m,hit=false)=>{
 const recess={D6:[[1128,1153,499,516,0,H]],K:[[311,496.25,1235,1246,99.8,130.2]],D2:[[1052,1110,300.5+westX,309+westX,0,116]],D4:[[150,230,806+machineY,811.5+machineY,20,80]],M_D:[[714,772,499,507,221.5,257.5]]}
 function cut(a,c,d,e,f,g,k){
  if(c<=a||e<=d||g<=f)return
  let q=recess[id]?.[k]
  if(!q)return box(b(a,c,d,e,f,g),m,hit)
  let [l,r,s,t,p,w]=q
  if(l>=c||r<=a||s>=e||t<=d||p>=g||w<=f)return cut(a,c,d,e,f,g,k+1)
  l=Math.max(l,a);r=Math.min(r,c);s=Math.max(s,d);t=Math.min(t,e);p=Math.max(p,f);w=Math.min(w,g)
  cut(a,l,d,e,f,g,k+1);cut(r,c,d,e,f,g,k+1)
  cut(l,r,d,s,f,g,k+1);cut(l,r,t,e,f,g,k+1)
  cut(l,r,s,t,f,p,k+1);cut(l,r,s,t,w,g,k+1)
 }
 cut(i,j,u,v,z,h,0)
}
record[id]=[r0,r1,a0,a1];let start=r0
if(id==='D4'){const k=P.cols.find(c=>c.id==='K3');if(B>k.y1){put(0,r0,k.y1,B,0,end,wall,true);put(0,r0,B,B+.04,0,7.5,white)}}
// D1'in açık uç yüzünde eksik sıvayı D2 bitmiş yüzüne kadar döndür.
if(id==='D1'){
 const d=P.walls.find(w=>w.id==='D2')
 put(d.a0-P.siva,r0,A,d.r0,0,end,wall)
 put(d.a0-P.siva,r0,A-.025,A,0,7,white)
 put(d.a0-P.siva,r0,A-.04,A,7,7.5,dark)
}
function solid(i,j){if(j<=i)return;put(i,j,A,B,0,end,wall,true);lines.push(b(i,j,A,B,0,end));if(id==='BK'){
 for(const [z,Z,m,d] of [[0,7,white,.025],[7,7.5,dark,.04]]){
  box(b(i,j,A-d,B+d,z,Z),m,false,0,skirtG2)
  box(b(i,0,A-d,B+d,z,Z),m,false,0,lining)
  box(b(0,j,A+.05,B+d,z,Z),m,false,0,lining)
 }
 return
}
if(id==='G2'&&i===391){
 for(let [z,Z,m,d] of [[0,7,white,.025],[7,7.5,dark,.04]]){
  box([366,391,152.9,153+d,z,Z],m,false,0,skirtG2)
  box(b(i,j,A-d,B+d,z,Z),m,false,0,skirtG2)
  box(b(i,j,A-d,B-.05,z,Z),m,false,0,lining)
 }
 return
}put(i,j,A-.025,B+.025,0,7,white);put(i,j,A-.04,B+.04,7,7.5,dark)}
for(let o of ops.sort((a,b)=>a.r0-b.r0)){
let {id:n,r0:i,r1:j,head:h,sill:z}=o,C=(A+B)/2;record[n]=[i,j,z,h];qaTag="W:"+id;solid(start,i);start=j;put(i,j,A,B,h,end,wall);put(i,j,A,B,0,z,wall,true);if(rehearsal&&z>12){box(b(i,j,A-.025,B+.025,0,7),white,false,0,nightTrimB);box(b(i,j,A-.04,B+.04,7,7.5),dark,false,0,nightTrimB)}
qaTag="O:"+id+":"+n;if(inner){
if(id==='D1')for(let u of [i-5,j])put(u,u+5,A-1.2,A,0,h,white)
for(let u of [i,j-2])put(u,u+2,A,B,0,h,white,true)
put(i,j,A,B,h-2,h,white)
let margin=(j-i-o.net)/2
for(let u of [i,j-margin])put(u,u+margin,A+2,B-2,0,h-2,white,true)
if(o.park){let [l,q]=o.park,t=n==='Çocuk'?A-5:B+1;put(l,q,t,t+4,0,h-2,white,true);put(Math.min(l,i),Math.max(q,j),t-1,t+5,208,211,white);let x=l<i?q-8:l+6;put(x,x+3,t-.2,t+4.2,90,104,nickel);put(x+.4,x+2.6,t-.26,t+4.26,90.5,103.5,dark)}
else{box([i+3,i+7,B,B+80,0,h-2],white,true);box([i+2,i+14,B+62,B+74,98,100],nickel,false,.8);box([i+7,i+8,B+70,B+75,96,101],nickel,false,.7)}
continue}
if(n==='DKAPI')for(let u of [i-5,j])put(u,u+5,A-1.2,A,0,h,white)
if(n==='DKAPI'||n==='MDIS'){put(i,j,C-4,C+4,z,h,n==='DKAPI'?white:dark,true);put(i,j,A,B,Math.max(z,0),h,white,true);put(i+2,j-2,A-1,A,z+2,h-2,stone);put(i+7,i+21,A-6,A,98,100,nickel);continue}
let mid=(i+j)/2,bal=n==='P2';if(bal){put(mid,mid+4,C-5,C+5,0,h,dark);put(mid+4,j-4,C-5,C+5,99,102,dark);put(mid+4,j-4,C,C+1,4,h-4,glass,true);i=mid}
for(let u of [i,j-4,...(!bal&&j-i>100?[mid-2]:[])])put(u,u+4,C-4,C+4,z,h,dark)
for(let v of [z,h-4])put(i+4,j-4,C-4,C+4,v,v+4,dark)
if(!bal){put(i,j,C,C+1,z,h,glass);put(i-1,j+1,A-2,B+2,z-2,z,stone);if(rehearsal)box(b(i-1,j+1,A-2,B+2,z-.02,z+.08),stone,false,0,nightTrimB)}
if(n==='P5'){const m=(z+h)/2
 put(i+4,j-4,C-3,C+.4,m-.5,m+3.5,dark)
 for(let u of [i+4,j-7])put(u,u+3,C+1.2,C+4.6,z+4,m+2.5,dark)
 for(let v of [z+4,m-1.5])put(i+4,j-4,C+1.2,C+4.6,v,v+4,dark)
 for(let u of [(i+j)/2-14,(i+j)/2+8])put(u,u+6,C+4.6,C+5.8,z+5.2,z+6.4,nickel)}
if(['P8','YP2'].includes(n))put(i,j,C+1,C+1.1,z,h,frost);if(['P4','P5'].includes(n)){let t=n==='P7'?A-4:B+3;box(b(i,j,t,t+1,h-32,h+9),linen,false,0,furn);box(b(i,j,t-1,t+2,h-33,h-32),white,false,0,furn);box(b(i+2,i+2.3,t+1,t+1.4,h-78,h),white,false,0,furn)}
}
qaTag="W:"+id;solid(start,r1)
if(id.startsWith('PR')){put(r0,r1,A+6,B-6,60,H,glass);for(let x=r0;x<r1;x+=91)put(x,x+3,A+5,B-5,60,H,dark);put(r0,r1,A+5,B-5,60,64,dark);put(r0,r1,A+4,A+5,184,H,linen)}
}
for(let {id,x0,x1,y0,y1} of P.cols){qaTag="C:"+id;record[id]=[x0,x1,y0,y1];box([x0,x1,y0,y1,0,H],wall,true);lines.push([x0,x1,y0,y1])}
qaTag='';box([-19,882,-70,1254,H,H+5],wall,false,0,roof)

const shellBlocks=blocks.slice()
root=furn
function frame(a,b,y,z,h){for(let x of [a,b-2.5])box([x,x+2.5,y,y+1.2,z,h],white);for(let u of [z,h-2.5])box([a,b,y,y+1.2,u,u+2.5],white)}
for(let q of [[571,621],[631,776],[786,835]])frame(...q,833.6,35,211)
const shellShade=mat(0x263328)
function innerB(b,face="s"){
 let [x,X,y,Y,z,Z]=b;block(b)
 if(face==='e'){
  for(let a of [y,Y-1.6])box([x,X,a,a+1.6,z,Z],sage)
  box([X-1,X,y,Y,z,Z],oak)
 }else{
  for(let a of [x,X-1.6])box([a,a+1.6,y,Y,z,Z],sage)
  const back=face==='n'?y:Y-1
  if(qaTag==='Boy dolabı'&&z===146){
   for(let rect of [[x,174,z,Z],[192,X,z,Z],[174,192,z,151],[174,192,169,Z]])box([rect[0],rect[1],back,back+1,rect[2],rect[3]],oak)
  }else box([x,X,back,back+1,z,Z],oak)
 }
 for(let a of [z,z+(Z-z)*.34,z+(Z-z)*.69,Z-1.6])box([x,X,y,Y,a,a+1.6],oak)
 box([x+3,X-3,y+4,y+5,Z-3,Z-2],porcelain)
}
function cabinet(b,n,face='s',m=sage,rows=1){let [x,X,y,Y,z,Z]=b;if(rehearsal&&rehearsal.gruplar.some(g=>g.kapak===qaTag))innerB(b,face);else box(b,shellShade,true)
for(let j=0;j<rows;j++)for(let i=0;i<n;i++){let a=i/n,l=(i+1)/n,t=z+(Z-z)*j/rows+.14,u=z+(Z-z)*(j+1)/rows-.14
box(face==='s'||face==='n'?[x+(X-x)*a+.14,x+(X-x)*l-.14,face==='s'?y-2:Y,face==='s'?y:Y+2,t,u]:[face==='e'?x-2:X,face==='e'?x:X+2,y+(Y-y)*a+.14,y+(Y-y)*l-.14,t,u],m,false,.17)}}
function shelves(x,X,y,Y,z,Z,n){for(let a of [x,X-2])box([a,a+2,y,Y,z,Z],oak,true);for(let j=0;j<=n;j++){let h=z+(Z-z)*j/n;box([x,X,y,Y,h,h+2],oak,true);if(j<n&&j%2===0)for(let i=0;i<6;i++)box([x+5+i*4,x+8.9+i*4,y+3,y+21,h+2,h+18+rand()*10],[white,stone,sage,linen,dark][i%5])}}
function rug(x,X,y,Y){box([x,X,y,Y,.1,1.5],linen,false,.7);for(let a of [x+4,X-5])box([a,a+1,y+3,Y-3,1.5,1.6],stone)}
function light(x,y,z,power,range){let l=new T.PointLight(0xffb56a,power,range,2);l.position.set(-x,z,-y);scene.add(l);return l}
// The Met, Star Ushak, 445364, public domain
const usak=new T.TextureLoader().load('pbr/usak_445364.jpg',()=>dirty=true)
usak.colorSpace=T.SRGBColorSpace;usak.anisotropy=r.capabilities.getMaxAnisotropy()
box([527,776,311,480,.05,.44],mat(0x682825))
mesh(new T.PlaneGeometry(249,169),mat(0xffffff,usak,.98),651.5,395.5,.46,furn,false).rotation.x=-pi/2
rug(578,834,874,1105);rug(47,216,1026,1149)
const tvCover=new T.Group(),tvConduits=new T.Group();furn.add(tvCover);scene.add(tvConduits);tvConduits.visible=false
qaTag='TV sehpası';for(let z of [30,52])box([560,760,490,528,z,z+3],oak,true,0,z===52?tvCover:furn)
for(let x of [560,644,757])box([x,x+3,490,528,33,52],oak)

qaTag='Sehpa';box([600,720,371,431,36,42],oak,true,3);for(let x of [620,700])cylinder(x,401,1,11,35,oak)
qaTag='Komodin';for(let x of [595,811]){qaTag="Komodin "+x;cabinet([x-21,x+21,836,872,0,51],1,'n',oak,2);qaTag="";cylinder(x,838,133,2.5,40,led);sphere(x,838,153,5,5,5,nickel);light(x,848,152,390,82)}
qaTag='';for(let x of [674,730]){box([x-21,x+21,834,837,134,179],oak);box([x-19,x+19,837,838,136,177],white);box([x-15,x+15,838,838.2,141,172],art)}

qaTag='Şifonyer';cabinet([(515+bedX),(558+bedX),1028,1124,0,97],1,'w',sage,5);box([(515+bedX),(560+bedX),1028,1124,97,100],oak)
qaTag='Ayna';for(let [x,m,d] of [[(516+bedX),led,37],[(517+bedX),mirror,36]]){box([x,x+1,1076-d,1076+d,120,164],m);let t=cylinder(x+.5,1076,163.5,d,1,m);t.rotation.z=pi/2}
qaTag='';light((535+bedX),1076,159,480,96)


// Kapalı cephede 3 mm'lik derzin piksel içindeki gerçek kaplama oranı.
const seams=[],panelMat=surface(mat(0x89a587),'duvar',48,.093,.079,.48)
const paint=panelMat.onBeforeCompile.bind(panelMat)
panelMat.onBeforeCompile=(s,r)=>{
 paint(s,r)
 s.vertexShader='varying vec2 faceUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfaceUV=uv;')
 s.fragmentShader='varying vec2 faceUV;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 edgeDist=abs(faceUV);
 vec2 footprint=max(fwidth(faceUV),vec2(.0001));
 vec2 seamCoverage=clamp((.19+.94*footprint-edgeDist)/footprint,vec2(0.),min(vec2(1.),.38/footprint+.44));
 float edge=min(edgeDist.x,edgeDist.y);
 outgoingLight*=1.-.56*max(seamCoverage.x,seamCoverage.y);
 outgoingLight+=vec3(.07,.061,.05)*exp(-abs(edge-.23)*14.);
 #include <opaque_fragment>`)
}
panelMat.customProgramCacheKey=()=> 'lake-3mm'
function finishDoor(side,depth,lo,hi,z,Z,group=root){
 const west=side==='w',b=west?[depth-2,depth,lo+.15,hi-.15,z+.15,Z-.15]:[lo+.15,hi-.15,depth,depth+2,z+.15,Z-.15]
 box(b,sage,false,.14,group)
 seams.push([side,depth,lo+.15,hi-.15,z+.15,Z-.15])
 // Ortadan bölünmüş UV, her kenara uzaklığı santimetre olarak tutar.
 let geo=new T.PlaneGeometry(hi-lo,Z-z,2,2),uv=geo.attributes.uv

 const half=(hi-lo)/2,hh=(Z-z)/2
 for(let i=0;i<uv.count;i++)uv.setXY(i,half-Math.abs(geo.attributes.position.getX(i)),hh-Math.abs(geo.attributes.position.getY(i)))
 if(west)geo.rotateY(-pi/2)
 geo.translate(west?-depth-.06:-(lo+hi)/2,(z+Z)/2,west?-(lo+hi)/2:-depth+.06)
 let skin=mesh(geo,panelMat,0,0,0,group,false)
 skin.raycast=()=>{}
}
function upperCab(b,n,side='s',a=null,c=null){
 const [x,X,y,Y,z,Z]=b,w=side==='w'
 block(b);let shell=b.slice();if(y===(589+northDelta))shell[2]=(587+northDelta);if(rehearsal&&rehearsal.gruplar.some(g=>g.kapak===qaTag))innerB(b);else box(shell,sage)
 const lo=a??(w?y:x),hi=c??(w?Y:X)
 if(rehearsal&&rehearsal.gruplar.some(g=>g.kapak===qaTag)){
 for(let i=0;i<n;i++)finishDoor(side,y-2,lo+(hi-lo)*i/n,lo+(hi-lo)*(i+1)/n,z,Z,leafB(qaTag,root,lo+(hi-lo)*i/n,y-2,1))
 return}
 for(let i=0;i<n;i++)finishDoor(side,w?X+2:(y===(589+northDelta)?(585+northDelta):y-2),lo+(hi-lo)*i/n,lo+(hi-lo)*(i+1)/n,z,Z)
}

qaTag='Üst dolap';upperCab([0,31,493,558,160.3,269],1,'w');upperCab([0,31,558,572.3,160.3,269],1,'w');qaTag="Kuzey üst dolap";upperCab([0,115,649,680+northDelta,146,269],3,'s');qaTag="Buzdolabı üstü";upperCab([195,292,(589+northDelta),(680+northDelta),198,269],2,'s',195,292)
qaTag='Fırın paneli';box([8,66,496,556,69.5,84.3],black);qaTag="Tezgâh altı arkalık";for(let [a,b,c,d] of [[212.2,447,10,87.95],[495,(679+northDelta),10,87.95],[447,495,10,24],[447,495,46,87.95]])box([0,7,a,b,c,d],stone)
qaTag='';
// Kilitli yerleşime bağlı ince parçalar
const v3=([x,y,z])=>new T.Vector3(-x,z,-y)
let northSeat=new T.Group(),usingSeat=false,seatBox,pulled=false
furn.add(northSeat)
function groupGeo(geo,m,parent=root){if(usingSeat)parent=northSeat
if(geo.index)geo=geo.toNonIndexed()
const key=parent.id+'_'+m.id
if(!batch.has(key))batch.set(key,[parent,m,[]])
qaNames.set(geo,qaTag);batch.get(key)[2].push(geo)}
function pipe(points,radius,m,closed=false){
const curve=new T.CatmullRomCurve3(points.map(v3),closed,'centripetal')
groupGeo(new T.TubeGeometry(curve,Math.max(8,points.length*3),radius,8,closed),m)}
function rod(A,B,r1,r2,m){
let a=v3(A),b=v3(B),mid=a.clone().lerp(b,.5),vec=b.clone().sub(a)
let geo=new T.CylinderGeometry(r2,r1,vec.length(),r1>=12?64:14)
geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),vec.normalize()))
groupGeo(geo.translate(...mid.toArray()),m)}
function softened(x,y,z,w,d,h,m,turn=0,tilt=0,edge=.24){
let seam=[]
for(let i=0;i<60;i++){let a=i*pi/30,u=Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.32),v=Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.32)
 let p=new T.Vector3(.5*w*u,.5*h*v,0).applyAxisAngle(new T.Vector3(1,0,0),tilt).applyAxisAngle(new T.Vector3(0,1,0),turn)
 seam.push([x-p.x,y-p.z,z+p.y])}
pipe(seam.map(([a,b,c])=>[x+(a-x)*.967,b,z+(c-z)*.969]),.14,m,true)
let g=new RoundedBoxGeometry(w,h,d,5,Math.min(w,h,d)*edge)
let a=g.attributes.position
for(let i=0;i<a.count;i++){let X=a.getX(i),Y=a.getY(i),Z=a.getZ(i),u=X*2/w,v=Y*2/h,t=Z*2/d
let wav=Math.sin(14*u+1.8*Math.sin(4*v))*Math.sin(11*v+2*u)*.19
let pull=.93*Math.pow(Math.abs(u),4)*Math.sin(19*v+2*u)+.37*Math.pow(Math.abs(v),5)*Math.sin(22*u)
a.setXYZ(i,X*(1+.025*(1-v*v)),Y+.52*(1-u*u)*(1-t*t)+wav,Z+(2.9*(1-u*u)*(1-v*v)+wav+pull+.32*Math.sin(23*u+4*v)*Math.pow(Math.abs(v),3))*t)}
g.computeVertexNormals();g.rotateX(tilt);g.rotateY(turn);g.translate(-x,z,-y);mesh(g,m,0,0,0).userData.detail='Yastik'}
const thread=mat(0xc4af91),oat=surface(mat(0xe1c7a4),'rough_linen',21,1.04,.51,.83),iron=mat(0x493e33,null,.33,.73)
function seat(a,b,t){
const c=Math.cos(t*pi/2),s=Math.sin(t*pi/2)
const q=(u,v,z)=>[a+c*u+s*v,b-s*u+c*v,z]
for(let i of [-1,1])for(let j of [-1,1]){
let A=q(i*16,j*15,.55),B=q(i*12.8,j*11.8,59.8)
rod(A,B,.74,1.14,iron);rod(q(i*16,j*15,0),q(i*15.9,j*14.9,2.4),.85,.84,bronze)}
for(let u of [-1,1]){rod(q(u*14.8,-13.9,21),q(u*14.8,13.9,21),.63,.63,iron)
pipe([q(u*12.8,-11.8,58),q(u*14,-15,63),q(u*14,-16,77)],.95,iron)}
rod(q(-14.8,13.9,21),q(14.8,13.9,21),.94,.94,bronze)
rod(q(-14.8,-13.9,21),q(14.8,-13.9,21),.61,.61,iron)
groupGeo(new T.CylinderGeometry(14.5,14,1.6,40).translate(-a,58.9,-b),iron)
let pad=new RoundedBoxGeometry(38,6.7,36,5,3.2),back=new RoundedBoxGeometry(38,17,4.6,6,2.2)
for(let [g,k] of [[pad,0],[back,1]]){let pos=g.attributes.position
for(let i=0;i<pos.count;i++){let u=pos.getX(i),z=pos.getY(i),v=pos.getZ(i),uu=u/19
let P=k?q(u,Math.max(-19,v-17.2+6.1*uu*uu-.085*z),79+z+1.6*(1-uu*uu)):q(u*(1-.09*(v/18)**2),v*(1-.15*uu*uu),62.6+z-.68*(1-uu*uu)*(1-(v/18)**2))
pos.setXYZ(i,...v3(P).toArray())}
g.computeVertexNormals();groupGeo(g,oat)}
block([a-19,a+19,b-19,b+19,0,64])}
function blanket(a,b,c,d,h){
let g=new T.PlaneGeometry(b-a,d-c,64,44),v=g.attributes.position
for(let i=0;i<v.count;i++){let X=v.getX(i),Y=v.getY(i),u=X*2/(b-a),t=Y*2/(d-c)
let wrinkles=.72*Math.sin(u*13+Math.sin(t*5))+.29*Math.cos(8*t+26*u)+.17*Math.sin(t*15+30*u)
v.setXYZ(i,X,h+wrinkles+1.2*Math.cos(3*u-2*t)-6*Math.pow(u,12)-1.5*Math.pow(t,10),-Y)}
g.computeVertexNormals();g.translate(-(a+b)/2,0,-(c+d)/2);groupGeo(g,weave)}

const assets={},load=id=>assets[id]??=new Promise((ok,no)=>{let script=document.createElement('script');script.src='../veri/kitaplik/'+id+'.js';script.onerror=()=>no(Error(id));script.onload=()=>new GLTFLoader().parse(Uint8Array.from(atob(window.__KIT[id]),c=>c.charCodeAt(0)).buffer,'',g=>ok(g.scene),no);document.head.append(script)})
function woven(c){
let m=new T.MeshPhysicalMaterial({color:c,sheen:.45,sheenColor:0xd4bb91,sheenRoughness:.78})
surface(m,'rough_linen',39,1.52,.66,.91)
const fabricShader=m.onBeforeCompile.bind(m)
m.onBeforeCompile=(s,r)=>{fabricShader(s,r)
s.uniforms.dayCloth=shader.uniforms.dayMix
s.fragmentShader='uniform float dayCloth;'+s.fragmentShader.replace('#include <opaque_fragment>',`
float facingUp=clamp(inverseTransformDirection(normalize(vNormal),viewMatrix).y,0.,1.);
outgoingLight*=mix(1.,.74+.39*facingUp,dayCloth);
#include <opaque_fragment>`)}
m.customProgramCacheKey=()=> 'woven-pile'
return m}
const cloth=woven(0xdccbb3),olive=woven(0x81926e),weave=woven(0xcdbb9e)
async function place(id,b,angle=0,color=null,parent=root,hit=true){
let g=(await load(id)).clone(),[a,c,d,e,f,h]=b
g.rotation.y=angle;let bb=new T.Box3().setFromObject(g),sz=bb.getSize(new T.Vector3()),wrap=new T.Group();if(parent!==outside)qaModels.set(wrap,id);wrap.add(g);wrap.scale.set((c-a)/sz.x,(h-f)/sz.y,(e-d)/sz.z);let center=bb.getCenter(new T.Vector3()).multiply(wrap.scale);wrap.position.set(-(a+c)/2,(f+h)/2,-(d+e)/2).sub(center);parent.add(wrap)
g.traverse(o=>{if(!o.isMesh)return;let m=o.material;if(color&&m.color&&m.metalness<.4&&!m.transparent)o.material=color;else if(/^klima/.test(id))o.material=m.color.getHSL({}).l>.25?white:black;else if(/^yatak/.test(id)&&m.color&&m.metalness<.3){let q=m.color.getHSL({});o.material=/blue pillow|body bed|^body/.test(m.name)?olive:/blanket|shawl/.test(m.name)?weave:cloth}o.castShadow=!m.transparent;o.receiveShadow=true})
if(parent===outside)g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.colorWrite=o.material.depthWrite=true;let m=o.material;m.emissive?.setRGB(0,0,0);m.transparent=false;m.opacity=1;m.alphaTest=.46;m.side=T.DoubleSide;m.userData.treeBase=m.color.clone();o.castShadow=true;if(/fruit/i.test(m.name))o.visible=false}});if(hit)block(b)}
let todo=[]
for(let {m,cb:b,r:a} of P.models){
if(!/^(kanepe|yatak|camasir_bosch|firin|evye|ocak|kettle|kahve_makinesi|robot)/.test(m))continue
let color=null
if(/^(evye|ocak)/.test(m))continue;if(m.startsWith('kanepe')){m='kanepe_wowin';b=[522,750,211.2,305.2,1,96];color=cloth}

if(m.startsWith('yatak_tek'))continue
if(m.startsWith('robot')){if(b[0]<100)continue;b=[241.5,276.5,(699+laundryY),(734+laundryY),0,10]}
if(m==='kahve_makinesi'){b=[15,42,148.1,176.1,91,124];a=pi} if(m==='kettle'){b=[17,39,121.1,141.1,91,117];a=pi}

if(m.startsWith('firin'))b=[12.2,67,496.3,555.7,10,69.5]
if(m.startsWith('camasir'))b=b[4]===0?[7.1,66.9,(748+machineY),(807+machineY),0,84.5]:[7.1,66.9,(745.7+machineY),(807+machineY),95,179.2]
if(m.startsWith('camasir')){
 qaTag=b[4]?"Kurutma makinesi":"Çamaşır makinesi";const [l,r,y,Y,z,Z]=b;block(b)
 box([l,r-1.7,y,Y,z,Z],white,false,1.1)
 const drum=mat(0x465056,null,.22,.32),mid=(y+Y)/2
 for(let [radius,offset,m] of [[23,1.4,nickel],[21.8,1.1,black],[19,.8,drum],[16,.55,nickel],[14,.35,drum]])rod([r-offset,mid,z+39],[r-offset-.45,mid,z+39],radius,radius,m)
 sphere(r-.3,mid,z+39,.3,13,13,Object.assign(mat(0x73929c,null,.08,.69),{transparent:true,opacity:.48}))
 for(let j=0;j<24;j++){let t=j*pi/12
 rod([r-.33,mid+11*Math.cos(t),z+39+11*Math.sin(t)],[r-.39,mid+11*Math.cos(t),z+39+11*Math.sin(t)],.62,.62,nickel)}
 rod([r-.32,mid,z+39],[r-.4,mid,z+39],7,7,nickel)
 box([r-2,r-.15,y+1,Y-1,Z-15,Z-.5],white,false,.55);box([r-.15,r-.01,y+5,y+23,Z-12,Z-4],black);rod([r,mid,Z-8],[r-1,mid,Z-8],4,4,nickel)
qaTag=''; continue
}
todo.push(place(m,b,a+pi/2,color))}

box([-2500,2600,-1700,2750,-75,-57],surface(mat(0xa89469),"grass_path_2",260,1.55,.38,.86),false,0,outside)
for(let q of [[-370,-350,-420,1610],[1190,1210,-420,1610],[-370,1190,-420,-400],[-370,1190,1590,1610]])box([...q,-57,112],surface(mat(0xd2bea2),"plastered_wall",175,1.35,.31,.87),false,0,outside)
for(let j=0;j<3;j++)softened(563+j*70,236,74,62,22,42,cloth,0,.015,.45)
for(let x of [555,706])softened(x,254,72,42,14,40,olive,x===555?.19:-.18,-.26,.43)
qaTag='Başlık';box([615,788,836,848,54,116],olive,false,5)
qaTag='';for(let x of [666,743])softened(x,880,76,42,21,30,olive,.06,-.13,.42)




const garden=new T.TextureLoader().load(mobile?'pbr/citrus4096.jpg':'pbr/citrus8192.jpg',()=>dirty=true)
garden.colorSpace=T.SRGBColorSpace;garden.mapping=T.EquirectangularReflectionMapping
scene.background=garden;scene.backgroundIntensity=1.35
let trees=[[-199,205],[-248,440],[-218,682],[-180,1030],[125,-223],[385,-262],[659,-249],[1093,350],[1053,986],[230,1442],[472,1508]].map(([x,y])=>[x<0?-505:x>860?1345:x,y<0?-555:y>1235?1745:y]);for(let [x,y] of trees){
todo.push(place('bitki_zeytin',[x-109,x+109,y-109,y+109,-62,363],rand()*pi,null,outside,false))
for(let k=0;k<26;k++)rand()} // İç bitkilerin eski tohum sırası
const cuts=new T.Group();scene.add(cuts);cuts.visible=false
for(let [a,b,c,d] of lines)box([a,b,c,d,H+.5,H+1],dark,false,0,cuts)
for(let i=0;i<110+68+11*47560;i++)rand()
for(let x of [79,93,106]){cylinder(x,(649+northDelta),88,6,13,white);cylinder(x,(649+northDelta),101,6,1,oak)}

for(let x of [574,790])box([x,x+40,836,872,51,53],oak)

box([615,715,138,139,4,220],glass)
for(let x of [615,711])box([x,x+4,135,139,0,224],dark);for(let h of [0,220])box([619,711,135,139,h,h+4],dark)

const reflectors=[]
function panel(name,geo,x,y,z,angle,color){
const p=new Reflector(geo,{color,textureWidth:mobile||lite?768:1024,textureHeight:mobile||lite?768:1024,multisample:mobile?0:4,clipBias:.0001})
if(name==='banyo'){
const pass=p.onBeforeRender;p.onBeforeRender=function(renderer,world,camera,...args){if(camera===cam){let v=reflection.visible;reflection.visible=false;pass.call(this,renderer,world,camera,...args);reflection.visible=v}}
p.material.fragmentShader=p.material.fragmentShader.replace('blendOverlay( base.rgb, color )','base.rgb*.88')
}
if(name==='salon')p.material.fragmentShader=p.material.fragmentShader.replace('blendOverlay( base.rgb, color )','vec3(.009,.012,.016)+.062*min(base.rgb,vec3(.78))')
p.position.set(-x,z,-y);p.rotation.y=angle;p.name=name;reflectors.push(p);furn.add(p)}
const arch=new T.Shape();arch.moveTo(-36,0);arch.lineTo(36,0);arch.lineTo(36,43.5);arch.absarc(0,43.5,36,0,pi,false);arch.closePath()
panel('ebeveyn',new T.ShapeGeometry(arch),(518.25+bedX),1076,120,-pi/2,0xbcb6a8)
panel('banyo',new T.PlaneGeometry(65,75),(481.5+bathX),(1080+lavY),148,pi/2,0xaaaaaa)
// D2 sürgüsünde tutamak için kuzey kenarını boş bırak.
const mirrorX=D2.a1+P.siva+5, mirrorY=D2.ops[0].park[0]+41.7
box([mirrorX,mirrorX+.65,mirrorY-41.4,mirrorY+41.4,3.6,206.4],mat(0x856947))
panel('hol',new T.PlaneGeometry(81,201),mirrorX+.72,mirrorY,105,-pi/2,0xb8b5aa)
panel('salon',new T.PlaneGeometry(144,82),660,520.55,110,0,0x464849)
// 13.12 · Y40
const bronze=mat(0x916e43,null,.34,.7),ash=mat(0xa58360),ceramic=mat(0xfffbf4,null,.26),warm=new T.MeshBasicMaterial({color:new T.Color(3.8,2.07,.85),toneMapped:false})
const foliage=[0x566333,0x73814e,0x94a16a].map(c=>{let m=mat(c);m.side=T.DoubleSide;return m})
function plant(x,y,z,size=1){
const shape=[[0,0],[5,0],[5.3,.6],[5.3,1],[6.5,2],[7.1,5],[7.2,9],[6.7,11],[4.7,13],[4.7,14],[4,14],[4,12],[0,12]]
groupGeo(new T.LatheGeometry(shape.map(([a,h])=>new T.Vector2(a*size,h*size)),48).translate(-x,z,-y),ceramic)
const p=(a,r,h)=>[x+size*r*Math.cos(a),y+size*r*Math.sin(a),z+size*h]
for(let i=0;i<20;i++){
let a=i*2.4,r=5+rand()*8,H=34-1.2*r+i%3
rod([x,y,z+size*12],p(a,r*.46,H-2),.19*size,.1*size,foliage[0])
let g=new T.PlaneGeometry(1,1,4,12),v=g.attributes.position
for(let j=0;j<v.count;j++){
let u=v.getX(j)*2,t=v.getY(j)+.5,w=u*(.04+2.5*Math.sin(Math.PI*t)**.76)
let [X,Y,Z]=p(a,r*(.42+.87*t),H-2+4*t-7*t*t*(r/13)+1.7*Math.sin(Math.PI*t)+.36*Math.abs(w))
v.setXYZ(j,-X+w*size*Math.sin(a),Z,-Y-w*size*Math.cos(a))}
g.computeVertexNormals();groupGeo(g,foliage[i%3])}}

function glb(id,b,angle=0,m){todo.push(place(id,b,angle,m))}
const lights={
 L0:['Genel',warm.clone(),[]],SP:['Spot',warm.clone(),[]],TVL:['TV arkası',warm.clone(),[]]}

function lit(k,...a){let l=light(...a);l.userData.nominal=l.intensity;lights[k][2].push(l);return l}

lights.TVL[1].name="TVL";box([605,715,525.7,526.4,138.5,139.5],lights.TVL[1])
for(let a of [628,692])lit('TVL',a,521,143.5,720,98)
lit('SP',813,392,244,1580,245)
const fixturesB=new T.Group();roof.add(fixturesB)
function lamp(x,y,z,radius=17){cylinder(x,y,z-4,radius,4,bronze,fixturesB);cylinder(x,y,z-5,radius-1,1.7,x===658?lights.L0[1]:warm,fixturesB)}
const centers=[[658,345,269],[223,352,269],[405,746,269],[143,(752+(laundryY+machineY)/2),269],[400,1095,269],[146,(1029+childY/2),269],[684,1034,269],[505,41,269],[744,41,269]]
for(let [a,b,c] of centers){if(a===405)continue;lamp(a,b,c,a===143||b===41?10:17);if(a===658)lit("L0",a,b,235,5100,385);else light(a,b,235,3600,330)}
let spots=[]
function rail(x,y,X,Y,side,area){let horiz=y===Y,dx=X-x,dy=Y-y,off=side*20
let line=(l,w,z,h,m)=>box(horiz?[Math.min(x,X),Math.max(x,X),y+l-w,y+l+w,z,h]:[x+l-w,x+l+w,Math.min(y,Y),Math.max(y,Y),z,h],m,false,0,roof)
if(area==='H')line(0,20,256,269,wall)

let n=Math.max(1,Math.round((Math.abs(dx)+Math.abs(dy))/106))
for(let i=0;i<n;i++){let t=(i+.5)/n,a=x+dx*t,b=y+dy*t;if(area==='M'&&a===20)b=[72,243,333][i]
 if(area==='M'&&b===20)b=24
 if(area==='S'&&b===173)b=177
 if(area==='S'&&a===840)a=836
 let fit=rehearsal.noktalar.find(n=>n.durum!=='kalktı'&&Object.values(rehearsal.spotSirasi).flat().includes(n.id)&&Math.hypot(n.x-a,n.y-b)<1)
 if(fit){a=fit.x;b=fit.y}
 spots.push([a,b,area]);cylinder(a,b,255.76,4.7,.28,white,fixturesB);cylinder(a,b,255.71,3.8,.12,nickel,fixturesB);cylinder(a,b,255.66,3.25,.12,area==='S'?lights.SP[1]:warm,fixturesB)}}

box([0,40,40,374.2,256,269],wall,false,0,roof)
box([326,366,40,193,256,269],wall,false,0,roof)
box([292,820,488,528,256,269],wall,false,0,roof)
rail(20,40,20,374.2,1,'M');rail(0,20,366,20,1,'M');rail(346,40,346,193,-1,'M')

rail(366,173,860,173,1,'S');rail(840,193,840,488,-1,'S');rail(292,508,860,508,-1,'S')
const hx=D2.a1+2,hy=D1.a1+22,hf=D5.a0-22
rail(hx,hy,500,hy,1,'H');rail(hx,hf,500,hf,-1,'H');for(let a of [hx+20,480])rail(a,hy+20,a,hf-20,a===480?-1:1,'H')

// Ada
const marble=surface(mat(0xdacfbf,null,.235),'Marble006',165,.8,.065,.27,'marble')
const slab=surface(mat(0xdacfbf,null,.225),'Marble006',165,.8,.055,.24,'island')
// Aynı plakanın kıvrılan uçları. Üstü 2,4 cm, altı pah ve geride kalan taşıyıcı.
qaTag='Ada tablası';box([182.5,302.5,293,488,90.6,93],slab,false,.42)
box([187,298,297,484,89,90.6],ash,false,.48)
block([182.5,302.5,293,488,89,93])
qaTag='Ada ayakları';for(let y of [293,484]){
let north=y>400,z=north?458:293
for(let x of [182.5,273.5]){
qaTag="Ada ayağı "+x+","+y;box([x,x+29,y,y+4,0,90.6],slab,false,.45)
block([x,x+29,y,y+4,0,89])
let a=x<200?x+26:x
box([a,a+3,z,z+30,0,90.45],slab,false,.34)}
let r=north?458:320
qaTag="Ada dönüşü "+r;box([211.5,273.5,r,r+3,0,89],slab,false,.48)
}
qaTag='Ada gövdesi';for(let y of [323,413])cabinet([212.5,242.5,y,y+45,8,89],1,'e',sage,2)
cabinet([212.5,242.5,368,413,8,63],1,'e',sage,2);cabinet([212.5,242.5,368,413,77,89],1,'e')
cabinet([242.5,272.5,323,368,8,89],1,'w',sage,2);cabinet([242.5,272.5,413,458,8,89],1,'w',sage,2)
cabinet([242.5,272.5,368,413,8,48],1,'w')
box([242.5,272.5,368,413,48,50],oak);box([242.5,252,368,413,50,89],oak);box([252,270,406,413,50,89],oak)

box([216,269,327,454,0,8],dark);
for(let q of [[191,348,1],[191,432,1],[301,348,-1],[301,432,-1],[242.5,295,0],[242.5,486,2]]){usingSeat=q[2]===2;qaTag="Tabure "+q.slice(0,2);seat(...q);if(usingSeat)seatBox=blocks.at(-1);usingSeat=false}

qaTag='';cylinder(245,400,93,11,4,oak,furn,15);for(let a of [0,2,4])sphere(245+6*Math.cos(a),400+6*Math.sin(a),100,4,4,4,mat(0xda8225))
plant(243,370,93,1.1)
// Mutfak
qaTag='Boy dolabı';box([195,196.5,(620+northDelta),(679+northDelta),8,197.98],sage);box([115,196.5,(625+northDelta),(678+northDelta),0,8],dark)
qaTag='';const steel=mat(0xd7d3ce,null,.26,.76),chrome=new T.MeshPhysicalMaterial({color:0xe2e0dc,roughness:.14,metalness:.92,clearcoat:.36,clearcoatRoughness:.13}),motion=[]
chrome.envMapIntensity=1.35;steel.envMapIntensity=1.15
function slide(id,fn){let g=new T.Group();furn.add(g);g.userData.detail=id;motion.push(v=>fn(g,v));return g}
function part(g,b,m=oak,r=.25){box(b,m,false,r,g)}
function hinge(id,a,b,z,axis,angle){
 let origin=v3([a,b,z]);return slide(id,(g,v)=>{g.rotation[axis]=angle*v;g.position.copy(origin).sub(origin.clone().applyEuler(g.rotation))})}
// Fırçalanmış yüzey ve gömme kulplar. Ölçüler cm.
const inox=new T.MeshPhysicalMaterial({color:0x52565a,metalness:.68,roughness:.34,clearcoat:.14})
const panelGlass=new T.MeshPhysicalMaterial({color:0x14191d,metalness:.42,roughness:.11,clearcoat:1})
function printPanel(txt,w,h,x,y,z,angle=0,color='#f6f1e7'){
 let c=document.createElement('canvas');c.width=512;c.height=96
 let t=c.getContext('2d');t.textAlign='center';t.fillStyle=color;t.font='bold 70px Arial';t.fillText(txt,256,73,492)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 let f=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z,root,false);f.rotation.y=angle
}
inox.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
float brush=.5+.5*sin(gl_FragCoord.y*1.71);
roughnessFactor+=.009*(brush-.5);`)}
qaTag='Buzdolabı';block([198.85,289.65,(585+northDelta),(649.7+northDelta),0,177.5])
box([198.85,289.65,(592+northDelta),(649.7+northDelta),2,177.5],inox,false,.74)
box([199.15,289.35,(590.8+northDelta),(592+northDelta),4,176.7],black)
box([198.85,289.65,(585+northDelta),(646+northDelta),0,4],dark,false,.28)
for(let [x,X] of [[198.85,248.45],[249.05,289.65]]){
 box([x,X,(585.16+northDelta),(591+northDelta),4,177.5],inox,false,.57)
 let a=x<241.75?X-2:x
 box([a,a+2,(585.12+northDelta),(585.5+northDelta),64,127],black,false,.5)
 let q=x<241.75?a:a+1.78
 box([q,q+.22,(585.07+northDelta),(585.2+northDelta),64,127],steel,false,.1)
}
box([248.75,248.95,(585.3+northDelta),(590+northDelta),6,175],black)
printPanel('Haier',10,2.3,210.75,(585.05+northDelta),167)
box([263.75,273.75,(585.09+northDelta),(585.1+northDelta),104,130],panelGlass,false,.45)
printPanel('−18°',8,2,268.75,(585.02+northDelta),125,0,'#bedce7');printPanel('04°',8,2,268.75,(585.02+northDelta),121)
for(let z of [108,111,114])box([267.75,269.75,(584.9+northDelta),(585.1+northDelta),z,z+.13],nickel)
qaTag='Havalandırma';for(let x of [195,291])box([x,x+.98,(586+northDelta),(591+northDelta),178,198],inox,false,.12)
for(let x of [205,243,281])box([x,x+.65,(590+northDelta),(591+northDelta),178,198],black)
box([196,291,(679+northDelta),(680+northDelta),178,198],black)
box([195,196.5,(591+northDelta),(619.99+northDelta),178,198],sage)
// D2 bitişinde kaplama yok.
// Açık hava yolu, koyu renk eloksallı lameller
for(let z of [178,197.4])box([196,291,(585.6+northDelta),(586+northDelta),z,z+.55],inox)
for(let z=179.6;z<197;z+=2.2)box([196,291,(586.3+northDelta),(590+northDelta),z,z+.46],inox,false,.17)

qaTag='';// S03. Ayrı duvar geçişleri, güç grubu ve alçak gerilim terminalleri
const tvFace=new T.Group(),tvService=new T.Group();furn.add(tvFace);scene.add(tvService)
tvFace.attach(reflectors.find(o=>o.name==='salon'))
qaTag='TV';root=tvFace
box([587.455,732.545,520.7,523.27,68.43,151.57],panelGlass,false,.38)
box([654,666,520.6,521,68.04,68.5],black,false,.1)
root=furn
box([634,674,523.27,528,108,110],black)
for(let x of [640,670])box([x-1,x+1,523.3,527,95,108],steel)
qaTag='';for(let i=0;i<2;i++){
 let g=hinge('S03',560,490,33,'x',1.42)
 tvCover.add(g)
let l=560+i*85
 part(g,[l+.2,l+(i?114.8:84.8),488.25,490,33,51.7],oak,.32)
 part(g,[l+41,l+59,488.05,488.28,50.1,50.6],bronze)
 for(let a of [l+9,l+90])rod([a,491,33],[a+4,491,33],.8,.8,nickel)
}
root=tvService
box([649.9,670.1,527.2,528,111.5,126.5],steel,false,.35)
box([651,669,527.05,527.22,112.4,125.6],dark)

for(let z of [31,119]){
 for(let a of [655,660,665,680]){
 rod([a,526.2,z],[a,528,z],a===680?1.85:1.53,a===680?1.85:1.53,black)
 if(a===665)rod([a,526,z],[a,526.2,z],.95,.95,chrome)
 else box([a-1,a+1,526,526.2,z-.52,z+.52],nickel)}
}
for(let [a,c] of [[655,0xab6130],[660,0x276080],[665,0x7e8169],[680,0x343533]]){
 let m=mat(c)
 root=tvConduits
 let rr=a===655?2.5:a===680?1.6:1.25
 rod([a,531,31],[a,531,119],rr,rr,m)
 root=tvService
 pipe([[a,525.9,31],[a,521,34],[a+4,516,37],[685+(a-655)*.75,516,36]],.36,m)
 root=tvFace;pipe([[a,525.9,119],[a,524.8,120],[a+2,524.2,123],[a+5,523.29,123]],.34,m);root=tvService}
root=furn
qaTag='Alıcı';box([682,713,500,516,33,36.9],panelGlass,false,.65)
box([686,687,499.95,500,34.6,35],warm)
qaTag='';
function vessel(a,b,c,d,h,l,w,deep,m,shell){
 for(let q of [[a,l[0],c,d],[l[1],b,c,d],[...l,c,w[0]],[...l,w[1],d]])box([...q,h-2,h],shell,false,.1)
 let [i,j]=l,[u,v]=w
 for(let q of [[i-.5,i,u,v],[j,j+.5,u,v],[i,j,u-.5,u],[i,j,v,v+.5]])box([...q,h-deep,h-2],m)
 box([i,j,u,v,h-deep-1,h-deep],m,false,.45)
 let X=i+(j-i)*.4,Y=(u+v)/2
 cylinder(X,Y,h-deep,4.6,.13,black);cylinder(X,Y,h-deep+.14,4.1,.3,steel)
 for(let t=0;t<12;t++){let f=t*pi/6;cylinder(X+3*Math.cos(f),Y+3*Math.sin(f),h-deep+.45,.31,.08,black)}
 cylinder(X,Y,h-deep+.5,1.1,.34,chrome)
}
// SCH-P34100 · sağ damlalık, arka kumanda şeridi ve tek çalışma haznesi.
const pvd=mat(0x373a3c,null,.33,.58),graphite=mat(0x272726,null,.44,.2)
qaTag='Tezgâh';for(let q of [[7,13,212.2,(619+northDelta)],[61,67,212.2,(619+northDelta)],[13,61,212.2,275.2],[13,61,373.2,(619+northDelta)]])box([...q,86,88],marble)
qaTag='Evye';for(let q of [[12,24,274.2,374.2],[60,62,274.2,374.2],[24,60,274.2,300.2],[24,60,372.2,374.2]])box([...q,87.7,88.32],pvd,false,.18)
for(let q of [[23.55,24,300.2,372.2],[60,60.45,300.2,372.2],[24,60,299.75,300.2],[24,60,372.2,372.65]])box([...q,66,88.32],pvd)
box([23.55,60.45,299.75,372.65,65.4,66],pvd,false,.24)
cylinder(31.7,338.2,66,4.75,.15,steel);cylinder(31.7,338.2,66.15,4.3,.18,inox)
pipe([[31.7,338.2,66],[31.7,338.2,57]],1.8,white)
for(let i=0;i<12;i++)cylinder(31.7+3.4*Math.sin(i*pi/6),338.2+3.4*Math.cos(i*pi/6),66.33,.35,.08,black)
box([14,60,276.2,299,88.32,88.55],graphite,false,.11)
for(let x=18;x<=58;x+=3)for(let y=278.2;y<298.2;y+=3)rod([x,y,88.54],[x,y,88.6],.28,.28,black)
for(let x of [23.9,59.4])box([x,x+.7,300.2,372.2,87.45,88.04],nickel)
let board=slide('M02',(g,v)=>g.position.z=21*v)
part(board,[23.4,60.6,301.2,323.2,88.39,89.56],inox,.54)
part(board,[23.8,60.2,301.6,322.8,89.56,89.73],graphite,.08)
part(board,[25,26.7,307.2,317.2,89.73,89.8],black,.03)
for(let x of [23.35,59.25])box([x,x+1.4,350.2,371.2,88.34,88.74],steel,false,.18)
for(let y of [350.2,370.8])box([24.75,59.25,y,y+.4,80,88.72],inox,false,.19)
for(let x=25;x<59;x+=1.3)rod([x,350.2,80],[x,371.2,80],.36,.36,nickel)
for(let x of [24.75,58.85])box([x,x+.4,350.2,371.2,80,88.72],inox)
for(let i=0;i<3;i++)sphere(32+9*i,358.2+3*(i%2),84.3,4,4,4,i===2?olive:mat(0xb74725))
box([12.1,23.5,300.2,374.1,88.32,91.8],pvd,false,.36)
box([23.48,23.7,310.2,328.2,90,90.6],black)
for(let y of [331.2,334.7,338.2,341.7,345.2])box([18,22.7,y-1.55,y+1.55,91.8,92.45],inox,false,.27)
box([13.3,17.4,319.2,330.2,91.8,91.93],black,false,.06)
for(let y of [307.2,323.2,352.2]){cylinder(16,y,91.8,2.32,2.4,inox);cylinder(16,y,94.2,2.17,.15,nickel)}
cylinder(18,367.8,91.8,4.9,.38,black)
for(let i=0;i<8;i++){let a=i*pi/4;rod([18,367.8,92.5],[18+4.35*Math.sin(a),367.8+4.35*Math.cos(a),93.65],.49,.33,steel)}
cylinder(18,367.8,92.18,1.2,1.6,chrome);cylinder(18,367.8,93.78,.6,.1,black)
qaTag='Su musluğu';pipe([[17,298.2,88.5],[17,298.2,109],[23,298.2,112],[29,298.2,105]],.59,chrome)
cylinder(17,298.2,88.5,1.6,5,pvd)

qaTag='Kuzey tezgâhı';box([7,115,(619+northDelta),(679+northDelta),86,88],marble)
qaTag='Tezgâh arkası';box([0,2,374.25,493,88,146],marble)
box([0,2,493,572.4,88,160.3],marble)
const k2=P.cols.find(c=>c.id==='K2')
box([2,k2.x1+1.2,k2.y0-1.2,k2.y1+1.2,88,157.25],marble)
box([1,2.1,375.85,493,146,186],sage)
qaTag='Üst dolap';box([0,33,374.2,375.8,146,269],sage)

qaTag='Batarya';cylinder(15,338.2,91.8,2.5,1.3,inox);cylinder(15,338.2,93,1.64,16,pvd)
pipe([[15,338.2,107],[15,338.2,119],[18,338.2,127],[24,338.2,129],[33,338.2,126],[35,338.2,120]],1.29,pvd)
let nozzle=slide('M03',(g,v)=>g.position.y=-10*v)
cylinder(35,338.2,108.4,1.87,12,steel,nozzle);cylinder(35,338.2,108.2,1.67,.22,black,nozzle)
let hose=cylinder(35,338.2,120,.78,1,black)
motion.push(v=>{hose.scale.y=1+10*v;hose.position.y=120.5-5*v})
part(nozzle,[36.75,37.28,337.55,338.85,110,115],dark)

qaTag='Baza';for(let b of [[7,65,212.2,(619+northDelta),8,86],[7,115,(619+northDelta),(679+northDelta),8,86]])block(b)
for(let [l,u] of [[212,386],[446,(679+northDelta)]]){qaTag="Baza "+l;box([7,61,l,u,0,10],dark)}qaTag="Köşe bazası";box([61,114,(625+northDelta),(679+northDelta),0,10],dark)
qaTag='Alt dolap';for(let y of [239,276,384.6,446,494.9,556]){qaTag="Alt dolap "+y;box([8,64.8,y,y+1.35,10,85.8],sage)}
for(let y of [494.95,555.78]){qaTag="Alt dolap "+y;box([64.82,66.9,y,y+1.18,10,85.88],sage)}
for(let [a,b] of [[239,386],[446,494.9]]){qaTag="Dolap kaydı "+a;box([64.9,66.94,a,b,83.08,85.94],sage)}
qaTag="Alt dolap 213.8";box([7.15,66.92,212.2,213.76,8,85.96],sage,false,.18)
for(let [a,b] of [[213.8,239],[557.4,(618.9+northDelta)]]){qaTag="Alt dolap "+a;cabinet([9,65,a,b,10,86],1,'w',sage,3)}
for(let [a,b] of [[239,276],[276,386],[446,496]]){
qaTag=a===239?"Çöp çekmecesi":a===276?"Evye dolabı":"Çekmece";box([10,65,a,b,9,10],oak);box([62,65,a,b,82,86],dark)
}
qaTag='Ada gövdesi';let adaKapak=slide('M13',(g,v)=>g.position.x=-13*v)
part(adaKapak,[274.51,276.51,368,413,48.2,63],sage)
part(adaKapak,[274.51,276.51,368,413,77,89],sage)
box([274.51,276.51,368,413,63.15,76.85],oak)
box([210.5,212.5,368.12,412.88,63.15,76.85],oak)
let binTray=slide('M05',(g,v)=>g.position.x=-42*v),innerTray=slide('M08',(g,v)=>g.position.x=-39*v)
for(let [g,a,b,z] of [[binTray,239,276,11],[innerTray,446,496,55]]){
qaTag=g===binTray?"Çöp çekmecesi":"Çekmece";part(g,[65,67,a+.15,b-.15,z,83],sage);part(g,[20,65,a+2,b-1,z,z+2])
for(let y of [a+2,b-3]){part(g,[20,65,y,y+1.4,z,z+10]);part(g,[21,64,y-.2,y+1.6,z+1,z+3],nickel)}
part(g,[63.7,64.85,a+1,b-1,82,83],sage)}
qaTag='Çöp çekmecesi';for(let y of [241.5,258.5]){part(binTray,[25,60,y,y+16,14,44],dark,1.4);part(binTray,[24,61,y-.5,y+16.5,43,45],steel,1);part(binTray,[25,60,y+.7,y+15.3,44.7,45.4],y===241.5?sage:black,.55)}
qaTag='Çekmece';let tray=slide('M08',(g,v)=>g.position.x=-24*v)
part(tray,[18,63,448,494,70,71])
for(let y of [448,457,466,475,483,493])part(tray,[18,62,y,y+.8,71,77])
for(let y of [452,461,470,479]){part(tray,[31,50,y,y+1,71,72],steel);part(tray,[49,55,y-1,y+2,71,72.5],chrome,.74)}
const serviceB=new T.Group();furn.add(serviceB)
part(serviceB,[65,67,446,496,10,54.8],sage)
part(serviceB,[25,65,448,494,11,13],oak)
for(let a of [448,492])part(serviceB,[25,65,a,a+2,13,49],oak)
part(serviceB,[25,27,450,492,13,49],oak)
part(serviceB,[8,9,447,495,24,46],oak)
qaTag='Evye dolabı';let serviceDoor=hinge('M04',66,276,0,'y',1.46)
part(serviceDoor,[65,67,276.2,330.8,10,83],sage)
let rightLeaf=hinge('M04',66,386,0,'y',-1.46)
part(rightLeaf,[65,67,331.2,385.8,10,83],sage)
pipe([[31.7,338.2,57.5],[31.7,338.2,57],[28,338.2,46],[23,338.2,40],[17,338.2,47],[7,338.2,47]],2.5,white)
for(let y of [337,353,365])rod([7,y,52],[17,y,52],1.6,1.5,chrome)
qaTag='Bulaşık makinesi';let dish=hinge('M06',66,386,10,'z',1.18)
// M06 · 55 cm cihaz, 2 cm ayrı mobilya yüzü. Kumanda yalnız üst düzlemde.
part(dish,[65,67,386.15,445.85,10.12,85.78],sage,.17)
part(dish,[61.5,64.98,386.5,445.5,11,85.05],steel)
part(dish,[61.72,64.8,388,444,85.05,85.22],black,.07)
for(let j=0;j<6;j++){
 let y=392+4.7*j
 part(dish,[62.3,64.2,y,y+2.8,85.22,85.33],nickel,.05)
 part(dish,[63.05,63.26,y+.7,y+2.1,85.33,85.37],white,.015)}
part(dish,[62,64.5,424,433,85.22,85.3],panelGlass,.04)
for(let j=0;j<3;j++)part(dish,[63,63.4,426+j*2,426.9+j*2,85.3,85.36],warm,.015)
part(dish,[62.35,64,437,440,85.22,85.33],steel,.05)
box([10,12,386.1,445.9,4,85.5],steel)
box([12,65,386.1,445.9,4,9],dark)
for(let z of [24,51]){
 for(let y=390;y<444;y+=3)rod([15,y,z],[60,y,z],.28,.28,nickel)
 for(let h of [z,z+9])rod([60,389,h],[60,443,h],.38,.38,steel)
 for(let y=390;y<444;y+=6)rod([60,y,z],[60,y,z+9],.25,.25,steel)
 qaTag="";for(let y=398;y<434;y+=5)rod([40,y,z+10],[40,y+1,z+10],10,10,ceramic)}
qaTag='Köşe dolabı';box([7,115,(620+northDelta),(679+northDelta),10,12],oak);box([113,114.95,(621.05+northDelta),(679+northDelta),10,85.92],sage)
let corner=hinge('M07',112,(620+northDelta),0,'y',-1.58)
part(corner,[67,112,(619+northDelta),(621+northDelta),10,85.9],sage);box([112,115,(619+northDelta),(621+northDelta),10,86],sage)
// Ön sepetler çıktıktan sonra arka sepetler yana kayar.
for(let z of [18,52]){
 for(let y of [(626+northDelta),(667+northDelta)])box([11,111,y,y+1.3,z-2,z],steel)
 for(let x of [71,104]){
 let runner=slide('M07',(g,t)=>g.position.z=24*Math.min(1,Math.max(0,(t-.39)/.33)))
 part(runner,[x,x+1.4,(625+northDelta),(668+northDelta),z-1,z],chrome)}
 for(let i of [0,1]){
 let basket=slide('M07',(g,t)=>{let u=Math.min(1,Math.max(0,(t-.39)/.33)),v=Math.max(0,(t-.72)/.28)
 g.position.x=i?0:-52*v;g.position.z=i?48*u:0})
 let a=i?69:17
 qaTag="Köşe dolabı";part(basket,[a,a+39,(625+northDelta),(668+northDelta),z,z+1.7])
 for(let y of [(626+northDelta),(667+northDelta)])part(basket,[a,a+39,y,y+.65,z+2,z+7],steel)
 for(let x of [a+1,a+38])part(basket,[x,x+.6,(626+northDelta),(667+northDelta),z+2,z+7],chrome)
qaTag="";for(let x of [a+10,a+28])for(let y of [(636+northDelta),(655+northDelta)]){
 cylinder(x,y,z+1.7,7,12,i?ceramic:olive,basket);cylinder(x,y,z+13.7,7.2,1.3,ash,basket)}}}

qaTag='Üst dolap';upperCab([0,31,375.85,493,186,269],2,'w')
for(let y of [375.9,434.4,491])box([1,31,y,y+2,146,186],sage)
for(let z of [146,165])box([1,31,375.85,493,z,z+1.6],sage)
for(let y of [375.85,434.4]){
 qaTag='Üst dolap';let upper=hinge('M09',32,y,186,'z',-1.3)
 finishDoor('w',33,y,y===434.4?493:434.4,146,186,upper)
qaTag=""; for(let j=0;j<4;j++)cylinder(21,y+8+j*13,147.6,5,12,ceramic)}
qaTag='Boy dolabı';upperCab([115,195,(621+northDelta),(679+northDelta),8,146],2)
upperCab([115,195,(621+northDelta),(679+northDelta),146,269],2)

qaTag='Ocak';box([11,63,496.9,555.1,84.3,88.8],steel,false,.32)
for(let j=0;j<4;j++){let y=510+j*10.5;cylinder(59,y,88.8,1.82,1.96,black);cylinder(59,y,90.76,1.66,.14,steel);box([58.9,59.1,y,y+1.48,90.9,91],dark)}
for(let y of [511,541])for(let x of [22,45]){
 cylinder(x,y,90.5,5,.38,black)
 for(let i=0;i<15;i++){let t=i*pi*2/15;rod([x+5.2*Math.cos(t),y+5.2*Math.sin(t),90.4],[x+6.4*Math.cos(t),y+6.4*Math.sin(t),90.4],.15,.15,dark)}}
qaTag='Fırın paneli';for(let j=0;j<14;j++)box([66,66.25,499+3.85*j,501+3.85*j,71,72],nickel)
box([66,66.3,519,533,75,80],panelGlass)
printPanel('12:38',9,2.8,66.41,526,77.5,-pi/2,'#ffaa61')
printPanel('BOSCH',8,1.8,67.3,526,65,-pi/2)


qaTag='Ocak';for(let x of [22,45])for(let y of [511,541]){cylinder(x,y,88.8,7,1.7,nickel);cylinder(x,y,90.5,6.4,.6,black);for(let k of [-1,1]){box([x+k*9-1,x+k*9+1,y-11,y+11,89,92],black);box([x-11,x+11,y+k*9-1,y+k*9+1,89,92],black)}}
qaTag='Davlumbaz';let hood=slide('M11',(g,v)=>g.position.x=-20*v)
root=hood;printPanel('BOSCH',7,1.6,34.12,526,158.8,-pi/2,"#343534");root=furn
part(hood,[5.6,33.6,496,556,157.3,160.3],steel)
part(hood,[33.6,34,496,556,157.3,160.3],white)
part(hood,[34,34.05,541,553,157.65,159.85],black)
for(let j=0;j<4;j++)part(hood,[34.05,34.2,542+j*2.7,543+j*2.7,158.3,159.3],nickel)
for(let j of [502,550])cylinder(19,j,157,1.7,.3,warm)
for(let i=0;i<24;i++)part(hood,[10,31,498+2.3*i,499+2.3*i,157,157.3],dark,.08)

box([6,30,496,556,160.3,174.8],black)
qaTag='Kahve kapağı';let hatch=slide('M14',(g,t)=>g.position.y=23*t)

qaTag="";// K1 boyunca arka kesim, ön cephe Y111,1–212,2
box([7.05,51,111.1,112.7,8,88],sage)
box([7.05,32,111.1,112.7,91,183],sage)
for(let [a,b,x] of [[111.1,151.6,7.05],[151.6,212.2,0]]){
qaTag="Kahve köşesi"; box([x,51,a,b,8,10],sage,true);box([x,54,a,b,88,91],marble)
 box([x,47,a,b,0,8],dark);qaTag="Kahve üst dolabı";box([x,32,a,b,183,269],sage)
qaTag="Kahve arkası"; box([x,10,a,b,91,183],marble)}
qaTag='';for(let y of [126,140,154,168]){
 let g=new T.TorusGeometry(2.05,.52,9,24);g.rotateY(pi/2);g.translate(-20,151,-y-5);groupGeo(g,ceramic)}
qaTag='Kahve köşesi';for(let [a,b] of [[111.1,162],[162,201.8],[201.8,212.2]])finishDoor('w',53,a,b,8,88,a===162?leafB('Kahve',root,53,a,-1):root);cylinder(19,182,91,3,.35,steel);cylinder(19,182,91.35,2.45,.08,dark)
qaTag="Kahve üst dolabı";for(let i=0;i<2;i++)finishDoor('w',34,111.1+i*50.55,161.65+i*50.55,183,269)
qaTag='Kahve rafı';for(let z of [143,180]){qaTag="Kahve rafı "+z;box([10,31,111.1,212.2,z,z+3],oak)}
qaTag='';for(let y of [126,140,154,168]){cylinder(20,y,146,4,9,ceramic,furn,5);cylinder(20,y,154.93,4.45,.11,dark)}
cylinder(27,194,91,6,22,black);cylinder(27,194,113,5,8,mirror,furn,7)
plant(18,193,146,.84);light(29,166,138,800,112);light(32,447,143,590,142)

for(let a of [151,298])glb('berjer_vingli',[a-37,a+37,39,116,0,87],pi+(a===151?.22:-.22),a===151?weave:olive)
cylinder(232,78,0,12,46,oak);cylinder(232,78,46,28,3,marble);block([204,260,50,106,0,49]);plant(232,78,49,.76)
// G2 sabit sınırları içinde oval kesitli iç ünite.
const milk=mat(0xf6f4ed,null,.34,.07),edgeAC=mat(0xb4b4aa,null,.44,.27),ventAC=mat(0x50514e,null,.52,.24)
function shellAC(x0,x1,pts,bevel,m){
 const s=new T.Shape()
 pts.forEach(([y,z],i)=>s[i?'lineTo':'moveTo'](-y,z));s.closePath()
 let geo=new T.ExtrudeGeometry(s,{depth:x1-x0-2*bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:6,curveSegments:20})
 // Dış kapak üzerindeki değişken eğriye teğet normal
 if(x0===401){
 let v=geo.attributes.position,n=geo.attributes.normal
 for(let i=0;i<v.count;i++){
 let y=-v.getX(i),h=v.getY(i)
 if(y>176.2&&h>221.8&&h<239.9&&n.getX(i)<-.6){
 let theta=.023*(h-229)+.002*Math.max(0,h-231)**2
 n.setXYZ(i,-Math.cos(theta),Math.sin(theta),0)
 }}}
 geo.rotateY(-pi/2);geo.translate(-x0-bevel,0,0);groupGeo(geo,m)
}
qaTag='Salon kliması';root=split
block([383.5,493.5,153,178.7,212,244.5])
shellAC(400,500,[[154.2,217],[157,214],[164,213.25],[171,214],[175,219],[176,232],[174,239.9],[164,240.8],[154.2,240.8]],1.15,milk)
shellAC(401,499,[[173.3,221.6],[177.9,221.6],[178.35,226],[178.4,231],[178,235.3],[176.8,239.8],[171,241.1],[164,241.3],[166,238],[173,236]],.55,milk)
shellAC(404,496,[[164,214],[169,212.7],[174,214.6],[178,221],[175,221.6],[169,218]],.22,ventAC)
for(let x=407;x<496;x+=4.25)rod([x,174,215],[x,177.99,220.7],.16,.19,edgeAC)
shellAC(404.4,495.6,[[162,214],[168,212.3],[173,213.6],[177.35,216.5],[177.3,217.2],[171,215.9],[165,215.2]],.21,milk)
shellAC(405,495,[[173,216.2],[177.8,217.8],[177.8,218.55],[172,217.5]],.07,edgeAC)
for(let x of [402,497.85])box([x,x+.15,159,174,240.8,241.15],edgeAC)
for(let y=154.6;y<163;y+=1.4)box([406,494,y,y+.67,241.94,242],ventAC)
box([409,412,178.94,179,224.7,225],warm,false,.05)
box([414,415,178.94,179,224.45,225.1],edgeAC,false,.08)

printPanel('MITSUBISHI ELECTRIC',16,1.42,450,179.02,231,pi,'#343733')
qaTag='';root=air
glb('klima_ic_split',[106,186,(824+childY),(849+childY),212,242],pi)
glb('klima_ic_split',[659,740,834,859,212,242],pi)
root=furn
glb('kanepe_melaina_131',[740,820,314.2,458,0,88],pi/2,olive)
root=tvCover;plant(647,400,42,.78);root=furn;plant(79,640+northDelta,89,1);plant((529+bedX),1107,85,.8);plant(586,854,51,.7)
// Gardıroplar
const childCloset=new T.Group();furn.add(childCloset)
const slidesY40=[]
const doorMirror=mat(0xd2cbbd,null,.04,1)
function wardrobe(name,face,start,end,front,depth,z,h,count,base=furn,faces=[]){
 // Kapalı cephelerin arkasındaki rafları ilk harekette bir kez hazırla.
 const inside=new T.Group(),contents=[]
 base.add(inside)
 function reveal(v){
  if(v>0&&contents.length){
   for(const build of contents)build()
   contents.length=0
   for(const [key,[parent,m,geos]] of batch)if(parent===inside){
    mesh(mergeGeometries(geos),m,0,0,0,inside)
    batch.delete(key)
   }
   boxTemplates.clear()
  }
  inside.visible=v>0
 }
 const child=face==='e',wash=face==='n',parent=face==='s',w=end-start
 const thick=wash?1.8:2.2,gap=1.2,d=2*thick+gap+.8,back=depth-.8
 const leaf=(w-.4+2.4*(count-1))/count,pitch=leaf-2.4
 const rect=(l,r,a,b,t,u)=>child?[front+a,front+b,start+l,start+r,t,u]:[start+l,start+r,...(wash?[front-b,front-a]:[front+a,front+b]),t,u]
 function panel(l,r,a,b,t,u,m,g=base,rad=.08){box(rect(l,r,a,b,t,u),m,false,rad,g)}
 // Sürgü aynası: bronz tonlu gerçek yansıma, kapakla birlikte kayar.
 // Elektrikçi sahnesinde ayna sabit parlak yüzey; gerçek yansıma büyük panelde.
 function mirror(g,l,r,a,t,u){panel(l,r,a-.05,a,t,u,doorMirror,g,0)}

 for(const edge of [0,w-.12])panel(edge,edge+.12,0,d,z,h,sage,base,.025)
 block(rect(0,w,0,depth,z,h))
 const low=parent?-48:0
 panel(low,w,back,depth,z,h,oak)
 panel(low,low+1.6,d,back,z,h,sage)
 panel(w-1.6,w,d,back,z,h,sage)
 for(let k of [z,h-1.6])panel(low+1.6,w-1.6,d,back,k,k+1.6,oak)
 // Alt ve üst ray: kapaklar yere değmeden üst raydan asılı kayar.
 for(let k of [z+.24,h-.59])for(let t of [0,thick+gap])panel(.3,w-.3,t+.2,t+thick-.2,k,k+.35,dark)
 if(parent){
  block([515,563,1153,1235,0,255])
  box([515,562.98,1153,front+d,0,255],sage,false,.12,base)
  box([515,563,1153,1235,255,269],sage,false,.12,base)
 }
 for(let i=0;i<count;i++){
  let l=.2+pitch*i,r=l+leaf,t=i%2?0:thick+gap,kind=faces[i]||'lake'
  let pivot=new T.Group();base.add(pivot)
  let axis=child?'z':'x',travel=child?(i===1?pitch:0):(i===0?-(count===3?pitch-2.8:pitch):0)
  const item={name,reveal,pivot,axis,travel,range:rect(l,r,t,t+thick,z+.6,h-.6)}
  slidesY40.push(item)
  ;(lidsB[name]??=[]).push(item)
  // İnce bronz alüminyum çerçeve; yan profiller tam boy tutamak.
  const side=wash?2:2.6,rail=wash?2.4:3.2,lo=z+.6,hi=h-.6
  for(const [x0,x1] of [[l,l+side],[r-side,r]])panel(x0,x1,t-.12,t+thick,lo,hi,bronze,pivot,.25)
  for(const [z0,z1] of [[lo,lo+rail],[hi-rail,hi]])panel(l+side,r-side,t-.06,t+thick,z0,z1,bronze,pivot,.12)
  panel(l+side,r-side,t+.5,t+thick,lo+rail,hi-rail,kind==='ayna'?dark:sage,pivot,.02)
  if(kind==='ayna')mirror(pivot,l+side,r-side,t+.45,lo+rail,hi-rail)
  if(kind==='boy'){
   // Çocuk kapağı: her kıza bir boy aynası, çocuk ve genç boyuna göre +30–200.
   const m0=(l+r)/2-22,m1=m0+44
   for(const [x0,x1] of [[m0-1.6,m0],[m1,m1+1.6]])panel(x0,x1,t-.08,t+.5,30,200,bronze,pivot,.2)
   for(const [z0,z1] of [[28.4,30],[200,201.6]])panel(m0-1.6,m1+1.6,t-.08,t+.5,z0,z1,bronze,pivot,.2)
   mirror(pivot,m0,m1,t+.3,30,200)
  }
  let a=i*w/count+2,b=(i+1)*w/count-2
  if(i)panel(a-2.8,a-1.2,d,back,z+1.6,h-1.6,oak)
  contents.push(()=>{
  function shelf(l,r,a,b,t,u,m,rad=.08){panel(l,r,a,b,t,u,m,inside,rad)}
  const mid=(d+back)/2
  function boardAt(x0,x1,k){shelf(x0,x1,d,back,k,k+1.8,oak)}
  function hang(x0,x1,k,len){
   shelf(x0,x1,mid-.6,mid+.6,k,k+2,nickel,.6)
   for(let x=x0+4;x<x1-3;x+=4.6)shelf(x-1.4,x+1.6,mid-(wash?10:child?19:21),mid+(wash?10:child?19:21),k-len+((x*7)%5),k-2,[linen,cloth,weave,white][Math.round(x)%4],1.1)
  }
  function stacks(x0,x1,k,n=3){for(let x=x0+2;x+28<=x1;x+=31)for(let j=0;j<n;j++)shelf(x,x+28,d+3,Math.min(back-2,d+3+(wash?24:34)),k+1.8+j*5.4,k+6.8+j*5.4,[linen,weave,cloth][j%3],1.3)}
  function drawers(x0,x1,k0,k1,n){
   const step=(k1-k0)/n
   for(let j=0;j<n;j++){const q=k0+j*step;shelf(x0+.4,x1-.4,d+1.2,d+3,q+.4,q+step-.4,sage,.25);shelf((x0+x1)/2-9,(x0+x1)/2+9,d+.6,d+1.2,q+step-5,q+step-4,bronze,.2)}
  }
  function divide(x){shelf(x-.9,x+.9,d,back,z+1.6,h-1.6,oak)}
  if(parent){
   if(i===0){const x0=low+1.6;boardAt(x0,b,212);hang(x0,b,200,118);boardAt(x0,b,14);boardAt(x0,b,32)}
   else if(i===1){boardAt(a,b,212);hang(a,b,200,82);hang(a,b,104,74)}
   else{boardAt(a,b,212);drawers(a,b,z+1.6,86,4);for(const k of [86,118,150,182])boardAt(a,b,k);for(const k of [118,150,182])stacks(a,b,k)}
  }else if(child){
   // Her kıza aynı düzen: yarısı çift askı (çocukken alt askı +100, gençken üst askı +190), yarısı çekmece ve raf.
   const c=(a+b)/2,hangSide=i===0?[a,c-1]:[c+1,b],shelfSide=i===0?[c+1,b]:[a,c-1]
   divide(c);boardAt(a,b,210)
   hang(...hangSide,190,72);hang(...hangSide,100,62)
   drawers(...shelfSide,z+1.6,60,3)
   for(const k of [60,95,130,165])boardAt(...shelfSide,k)
   for(const k of [95,130,165])stacks(...shelfSide,k,2)
  }else if(z){
   for(const k of [128,168])boardAt(a,b,k)
   for(const k of [z+1.6,128,168])stacks(a,b,k)
  }else if(i===0){
   for(const k of [30,60])boardAt(a,b,k)
   for(const k of [z+1.6,30,60])for(let x=a+3;x<b-5;x+=7.5)shelf(x,x+5.5,d+4,d+11,k+1.8,k+(x%3?20:24),[white,linen,sage][Math.round(x)%3],.8)
  }else{
   // Kirli çamaşır için iki çekme sepet.
   for(const [q0,q1] of [[z+3,42],[46,86]]){shelf(a+1,b-1,d+1.2,back-2,q0,q1,weave,1.5);shelf((a+b)/2-7,(a+b)/2+7,d+.6,d+1.2,q1-7,q1-5.5,bronze,.2)}
  }
  })
 }
}
qaTag='Çocuk gardırop';
wardrobe('Çocuk gardırop','e',1034.08,1235,232,60,0,255,2,childCloset,['boy','boy'])
box([232,292,1034.08,1235,255,269],sage)
qaTag='Gardırop';
wardrobe('Gardırop','s',563,854,1160.5,74.5,0,255,3,furn,['lake','ayna','lake'])
box([563,854,1160.5,1235,255,269],sage)
// Balkon
qaTag='Balkon köşe';for(let b of [[715,853,75,133],[801,864,-47,75]]){box([...b,0,31],oak,true,2);box([...b,31,44],cloth,false,5)}
for(let x of [748,817])box([x-33,x+33,113,133,42,86],weave,false,6)
for(let y of [-16,44])box([839,858,y-29,y+29,42,86],weave,false,6)
box([768,839,93,112,44,78],olive,false,8)
qaTag='Balkon masası';cylinder(733,9,0,11,55,bronze);cylinder(733,9,55,32,3,oak);block([701,765,-23,41,0,58])
const apricot=woven(0x97a282),blush=woven(0xe2cfb1)
qaTag='Balkon kanepe';box([393,457,-45,87,0,30],oak,true,2.7)
for(let y of [-12,53]){
 softened(426,y,37,61,64,15,blush)
 softened(402,y,63,17,64,52,apricot,0,0,.32)}
for(let y of [-39,81])box([399,456,y-5,y+5,40,62],blush,false,4)
softened(418,56,59,18,35,35,olive,.16,-.12)
qaTag='Balkon sehpa';cylinder(491,6,0,11,45,oak);cylinder(491,6,45,25,3,marble);qaTag="";plant(491,6,48,.53)
qaTag='';block([466,516,-19,31,0,48])
// Çamaşır odası
qaTag='Makine rafı';box([7,67,(747+machineY),(807+machineY),84.5,95],white)
box([7.2,66.8,(745.15+machineY),(745.7+machineY),95,104],white)
for(let j=0;j<10;j++)box([11,38,(745+machineY),(745.18+machineY),96+j*.7,96.25+j*.7],dark)
qaTag='Kurutma paneli';box([10,64,(745.18+machineY),(745.76+machineY),164,178.6],ceramic,false,.46)
box([13,32,(745+machineY),(745.25+machineY),166,176],panelGlass,false,.26)
printPanel('02:15',13,3.2,22,(744.96+machineY),171,0,'#fac689')
rod([39,(744+machineY),171],[39,(745.22+machineY),171],4.1,4.1,steel)
printPanel('BOSCH',12,2.3,55,(745.02+machineY),172,0,'#33373a')

qaTag='Kombi';root=plantRoom
box([0,27,(701+laundryY),(741+laundryY),116,178.6],ceramic,true,1.7);box([27,27.5,(705+laundryY),(737+laundryY),122,135],dark);box([27.5,28,(716+laundryY),(726+laundryY),125,131],black)
for(let y of [(710+laundryY),(731+laundryY)])sphere(28,y,128,1,2,2,nickel)
for(let y of [(706+laundryY),(714+laundryY),(722+laundryY),(730+laundryY),(737+laundryY)])pipe([[16,y,116],[16,y,95],[13,y,92],[0,y,92]],1,nickel)
root=furn
for(let z of [1,90])for(let i=0;i<42;i+=5)box([32.7,33,(699+laundryY)+i,(702+laundryY)+i,z,z+.32],nickel)
for(let y of [(699+laundryY),(742+laundryY)])for(let i=0;i<88;i+=5)box([32.7,33,y,y+.3,i,i+3],nickel)
qaTag='';for(let i=0;i<6;i++){let x=162+i*20;box([x-1,x+1,(800+machineY),(807+machineY),157,159],bronze);sphere(x,(800+machineY),158,2,2,2,oak)}
qaTag='Çamaşır dolabı';wardrobe('Çamaşır dolabı','n',116,229,732+laundryY,35,0,90,2)
wardrobe('Çamaşır dolabı','n',116,291,732+laundryY,35,90,209,3,furn,['lake','ayna','lake'])
box([291.05,291.95,(697+laundryY),(734+laundryY),0,209],sage,true)


box([231,291,(697+laundryY),(698+laundryY),0,90],oak);box([230,231,(697+laundryY),(734+laundryY),0,90],sage)
qaTag='Dikey süpürge';// V15 · duvar yuvasından taşınan 25 × 26 × 126 cm zarf
const violet=mat(0x59407e,null,.34,.28),copper=mat(0xb78748,null,.28,.62),gun=mat(0x47484c,null,.32,.42)
const can=mat(0xb9d0cc,null,.12,.16);Object.assign(can,{transparent:true,opacity:.36,depthWrite:false})
box([81,94,(697+laundryY),(699.5+laundryY),111,140],gun,false,1.15)
box([81.5,93.5,(699.4+laundryY),(708+laundryY),114,119],gun,false,1)
box([82.7,92.3,(699.4+laundryY),(703+laundryY),128,136],gun,false,1)
pipe([[92,(699+laundryY),118],[96,(699+laundryY),110],[101,(699+laundryY),108],[105,(699+laundryY),117],[108,(699+laundryY),121]],.34,black)
for(let z of [114,137])sphere(87.5,(699.5+laundryY),z,.63,.4,.63,nickel)
qaTag='Termosifon';// yassı 65–80 L, 52 × 85 × 27 cm, süpürge istasyonunun üstünde güney duvarında (20.12). Doğalgaz gelince sökülür.
box([50,102,(697+laundryY),(724+laundryY),157,242],ceramic,true,3)
box([64,88,(723.6+laundryY),(724.4+laundryY),222,232],dark,false,.4)
sphere(76,(724.2+laundryY),178,2.2,1,2.2,nickel)
for(let x of [64,88])rod([x,(704+laundryY),157],[x,(704+laundryY),148],1.1,1.1,nickel)
qaTag='';
const cleaner=new T.Group();furn.add(cleaner);root=cleaner
// Filtre, motor ve hazne yatay taşıyıcıdan öne açılır.
const axle=(y,z,Y,Z,r,R,m)=>rod([87.5,y,z],[87.5,Y,Z],r,R,m)
axle((703+laundryY),137,(710+laundryY),134,5.25,5.65,violet)
for(let i=0;i<14;i++)axle((703+laundryY)+i*.41,137-i*.175,(703.16+laundryY)+i*.41,136.94-i*.175,5.46+i*.024,5.46+i*.024,gun)
axle((709+laundryY),134,(718+laundryY),129,5.8,5.8,gun)
for(let j=0;j<11;j++){let t=j*pi*2/11,X=87.5+5.6*Math.sin(t),Z=5.6*Math.cos(t)
rod([X,(712+laundryY)+Z*.43,133+Z*.9],[X,(718+laundryY)+Z*.43,130+Z*.9],1.72,.92,copper)}
axle((717+laundryY),129,(717.5+laundryY),114,5.5,5.2,can)
axle((717+laundryY),129,(717.5+laundryY),117,3.6,2.3,nickel)
axle((717.5+laundryY),115,(717.5+laundryY),113,5.5,5.5,gun)
axle((707+laundryY),130,(704+laundryY),119,1.85,2.3,gun)
box([83,92,(701+laundryY),(714+laundryY),117,121],gun,false,1.4)
box([86,89,(708+laundryY),(711+laundryY),126,129],mat(0xb83528),false,.6)
axle((717.5+laundryY),113,(716+laundryY),106,2.3,1.68,gun)
axle((716+laundryY),106,(710+laundryY),26,1.49,1.49,copper)
axle((710+laundryY),26,(709+laundryY),21,1.95,2.15,gun)
axle((709+laundryY),21,(714+laundryY),19,2,2.4,gun)
box([75,100,(706+laundryY),(717+laundryY),16.5,21.6],gun,false,2.1)
rod([75.5,(719.7+laundryY),18.4],[99.5,(719.7+laundryY),18.4],2.4,2.4,violet)
for(let x of [75,98])rod([x,(711+laundryY),18.5],[x+2,(711+laundryY),18.5],2.48,2.48,black)
for(let x of [76,81,86,91,96])rod([x,(719.7+laundryY),18.4],[x+.7,(719.7+laundryY),18.4],2.41,2.41,copper)
box([76,99,(715+laundryY),(720+laundryY),20.8,21.7],nickel,false,.38)
root=furn
block([75,100,(697+laundryY),(723+laundryY),16,142])

qaTag='';for(let i=0;i<5;i++){let y=162+i*20;rod([i*20+162,(800+machineY),158],[y,(807+machineY),158],.88,.88,oak);rod([y,(799.6+machineY),158],[y,(800.4+machineY),158],1.62,1.62,bronze)}
qaTag="Kombi";for(let y of [(705+laundryY),(726+laundryY)]){rod([30.6,y,131],[31.4,y,131],.3,.3,white)}
for(let i=0;i<16;i++)box([30.02,30.22,(706+laundryY)+i*1.85,(707+laundryY)+i*1.85,176,180],nickel,false,.09)
box([30.02,30.22,(702+laundryY),(740+laundryY),138,138.25],nickel)
for(let i=0;i<3;i++)sphere(31.1,(713+laundryY)+i*2,120,.28,.27,.27,i===0?warm:gun)
qaTag='';// Yumuşak havlu kenarı

for(let x of [663,700]){let w=x===663?36:30;box([x-w/2,x+w/2,402,423,42,44],x===663?weave:sage,false,.4);box([x-w/2+.1,x+w/2-.1,402.3,422.7,42.28,43.7],white,false,.22)}

root=electrics
qaTag='Pano';box([504,507,714,772,221.5,257.5],stone);box([503,504,716,770,223.5,255.5],dark)
for(let z of [225.5,240.5])for(let j=0;j<12;j++){let y=718+j*4.2;box([501,503,y,y+4,z,z+12],white);box([500,501,y+.55,y+3.45,z+4,z+8],j===0?bronze:black)}
let lid=new T.Group();lid.position.set(-498.8,239.5,-714);electrics.add(lid)
box([0,1,0,58,-18,18],ash,false,0,lid)
box([-1,0,0,58,-18,18],white,false,0,lid)
root=furn
// Banyo · doğu rezervuar, batı lavabo
qaTag='Rezervuar';box([(300.5+westX),(315.5+westX),1052,1110,0,115],tile,true)
box([(314.24+westX),(315.54+westX),1068.7,1093.3,91.8,108.2],steel)
for(let [y,r] of [[1076,3.6],[1087,2.6]]){rod([(315.54+westX),y,100],[(315.61+westX),y,100],r,r,black);rod([(315.61+westX),y,100],[(315.67+westX),y,100],r-.18,r-.18,chrome)}
glb('klozet_asma',[(315.5+westX),(369.5+westX),1062.75,1099.25,8,43],-pi/2)
qaTag='Klozet dolabı';cabinet([(309+westX),(328+westX),1052,1110,148,269],2,'w',sage,2)
box([(300.5+westX),(328+westX),1052,1110,115,118],sage);box([(309+westX),(328+westX),1052,1053.8,118,148],sage);box([(309+westX),(328+westX),1108.2,1110,118,148],sage);box([(310+westX),(310.8+westX),1053.8,1108.2,118,147.4],oak);box([(310.8+westX),(327.2+westX),1053.8,1108.2,118,118.8],oak);box([(310.8+westX),(327.2+westX),1053.8,1054.6,118.8,147.4],oak);box([(310.8+westX),(327.2+westX),1107.4,1108.2,118.8,147.4],oak);box([(310.8+westX),(327.2+westX),1053.8,1108.2,147.4,148],oak)
qaTag='';rod([(315.5+westX),1057,70],[(320.5+westX),1057,70],2.5,1.4,chrome)
cylinder(359,1123,0,9,25,ceramic);cylinder(359,1123,25,9.2,.6,bronze);cylinder(359,1123,25.6,9.2,1.3,ash)
box([366,370,1120,1126,1,2],steel)

qaTag='Lavabo dolabı';cabinet([(453+bathX),(498+bathX),(1046+lavY),(1115+lavY),29,65],1,'e',oak,2);box([(453+bathX),(455+bathX),(1046+lavY),(1115+lavY),65,83],oak);for(let a of [(1046+lavY),(1114+lavY)])box([(455+bathX),(498+bathX),a,a+1,65,83],sage)
qaTag='Lavabo';vessel((448+bathX),(498+bathX),(1045+lavY),(1116+lavY),85,[(457+bathX),(485+bathX)],[(1059+lavY),(1101+lavY)],14,ceramic,ceramic)
box([(488+bathX),(498+bathX),(1045+lavY),(1116+lavY),85,110],tile)
qaTag='Lavabo bataryası';rod([(488+bathX),(1080+lavY),103],[(485+bathX),(1080+lavY),103],3.2,3.2,steel)
pipe([[(486+bathX),(1080+lavY),103],[(477+bathX),(1080+lavY),103],[(473+bathX),(1080+lavY),102.8],[(470.9+bathX),(1080+lavY),101]],1.18,chrome)
rod([(488+bathX),(1091+lavY),103],[(484+bathX),(1091+lavY),103],2.35,2.35,steel);rod([(484+bathX),(1091+lavY),103],[(484+bathX),(1091+lavY),109],.65,.65,chrome)
qaTag='';const reflection=new Reflector(new T.PlaneGeometry(125.3,207.8),{color:0x989998,textureWidth:mobile||lite?512:768,textureHeight:mobile||lite?512:768,multisample:mobile?0:4,clipBias:.0001})
reflection.position.set(-(434.75+bathX),104,-1148.94);reflection.name='banyo';reflection.raycast=()=>{}
Object.assign(reflection.material,{transparent:true,depthWrite:false})
reflection.material.fragmentShader=reflection.material.fragmentShader.replace('color ), 1.0','color ), .115')
const reflectPass=reflection.onBeforeRender
reflection.onBeforeRender=function(renderer,world,camera,...rest){if(camera===cam){const hidden=reflectors.filter(q=>q!==this&&q.visible);hidden.forEach(q=>q.visible=false);reflectPass.call(this,renderer,world,camera,...rest);hidden.forEach(q=>q.visible=true)}}
reflectors.push(reflection);furn.add(reflection)
const screenMat=new T.MeshPhysicalMaterial({color:0xd4e9e6,roughness:.055,metalness:.13,envMapIntensity:1.65,transparent:true,opacity:.09,clearcoat:1,depthWrite:false})
qaTag='Duş camı';box([(372+bathX),(497.5+bathX),1149,1150,0,208],screenMat,true)
let tint=Object.assign(mat(0x739590,null,.1,.65),{transparent:true,opacity:.48})
box([(372+bathX),(372.16+bathX),1149,1150,0,208],tint);box([(372+bathX),(497.5+bathX),1149,1150,207.8,208],tint)
box([(372+bathX),(497.5+bathX),1148.6,1150.4,-1,.04],nickel);box([(497.4+bathX),(497.5+bathX),1148.6,1150.4,0,208],nickel)
qaTag='';function slope(a,b,c,d,z,h,m){
 let geo=new T.PlaneGeometry(b-a,d-c),v=geo.attributes.position
 for(let i=0;i<v.count;i++){let X=v.getX(i),Y=v.getY(i);v.setXYZ(i,X,Y>0?h:z,-Y)}
 geo.computeVertexNormals();mesh(geo,m,(a+b)/2,(d+c)/2,0)}
for(let [a,b] of [[(309+westX),369],[369,429],[429,(497.5+bathX)]])slope(a,b,1150,1218,0,-1.36,tile)
for(let x of [369,429])slope(x,x+.2,1150,1218,.015,-1.345,dark)
slope((309+westX),(497.5+bathX),1218,1235,-1.42,-1.42,tile)
box([(310+westX),(489.5+bathX),1218,1221,-2,-1.4],black);box([(310.3+westX),(489.2+bathX),1218.52,1220.48,-1.4,-1.39],steel)
for(let y of [1218,1220.8])box([(310+westX),(489.5+bathX),y,y+.2,-1.42,-1.36],chrome)
qaTag='Duş';rod([(497.5+bathX),1194,220],[(496.5+bathX),1194,220],3.7,3.7,steel)
rod([(497.5+bathX),1194,220],[(418+bathX),1194,220],1.2,1.2,chrome);cylinder((418+bathX),1194,217,1.6,3,chrome)
cylinder((418+bathX),1194,216,12,1.2,chrome);cylinder((418+bathX),1194,215.9,11.6,.16,steel)
for(let a=0;a<32;a++)for(let r of [5,8,10.6])cylinder((418+bathX)+r*Math.cos(a*pi/16),1194+r*Math.sin(a*pi/16),215.5,.24,.42,dark)
box([(496.5+bathX),(497.5+bathX),1153,1179,105,115],steel,false,1)
for(let y of [1159,1172]){rod([(497.5+bathX),y,110],[(492.5+bathX),y,110],3.25,3.25,chrome);rod([(492.5+bathX),y,110],[(492.5+bathX),y,112.9],.23,.23,black)}
pipe([[(497.5+bathX),1185,90],[(490.5+bathX),1185,86],[(485.5+bathX),1186,52],[(481.5+bathX),1194,39],[(482.5+bathX),1161,58],[(490.5+bathX),1158,135]],.76,steel)
rod([(497.5+bathX),1158,138],[(490.5+bathX),1158,138],2,2,chrome);cylinder((490.5+bathX),1158,134,1.65,21,chrome);rod([(491.5+bathX),1158,155],[(489.5+bathX),1158,155],5,5,steel)

qaTag='Aynalı dolap';box([(482+bathX),(498+bathX),(1045+lavY),(1116+lavY),124,202],oak);box([(481.7+bathX),(482+bathX),(1058+lavY),(1114+lavY),125,200],mirror)
box([(470+bathX),(498+bathX),(1044+lavY),(1117+lavY),202,206],oak);let vanityBulbs=[]
qaTag='';for(let y of [(1061+lavY),(1099+lavY)]){cylinder((476+bathX),y,201,3,1,nickel);vanityBulbs.push(cylinder((476+bathX),y,200.6,2.5,.5,warm))}
const vanityLight=light((461+bathX),(1080+lavY),186,2050,148)
root=heat
qaTag='Havlupan';for(let y of [1130,1146])cylinder((493+bathX),y,89,1,57,nickel)
for(let z=89;z<147;z+=5)box([(491+bathX),(493+bathX),1129,1147,z,z+1.8],nickel,false,.8)
qaTag='';root=furn
root=heat;softened((488+bathX),1138,122,4,13,24,linen)
for(let z of [112,115])box([(485.8+bathX),(486.2+bathX),1132,1144,z,z+.45],oat);root=furn
const bathReturn=new T.Group(),bathParent=root
bathParent.add(bathReturn);root=bathReturn
// Kör köşe. Uzun kol kesintisiz, kısa kol 2 cm sabit dönüşle başlar.
const b12Left=D5.ops[0].r1+5+15.19+1 // 310/92 çerçevesi ve 1 cm serbest pay
block([(b12Left),(498+bathX),(963+bathY),(985+bathY),0,269]);block([(472+bathX),(498+bathX),(985+bathY),(1034+bathY),0,269])
qaTag='Banyo dolabı';box([(b12Left),(498+bathX),(963+bathY),(964.6+bathY),0,269],sage)
for(let x of [(b12Left),(496.4+bathX)])box([x,x+1.6,(964.6+bathY),(983+bathY),0,269],sage)
box([(496.4+bathX),(498+bathX),(983+bathY),(1034+bathY),0,269],sage)
for(let y of [(985+bathY),(1032.4+bathY)])box([(472+bathX),(496.4+bathX),y,y+1.6,0,269],sage)
for(let z of [0,44,89,134,179,224,267]){
 box([(b12Left+1.6),(496.4+bathX),(964.6+bathY),(983+bathY),z,z+1.6],oak)
 box([(472+bathX),(496.4+bathX),(986.6+bathY),(1032.4+bathY),z,z+1.6],oak)}
qaTag='';for(let z of [45.6,90.6,135.6]){
 for(let x of [(441+bathX),(452+bathX)]){cylinder(x,(975+bathY),z,3.5,13,ceramic);cylinder(x,(975+bathY),z+13,3.6,1.3,ash)}
 for(let j=0;j<3;j++)box([(477+bathX),(494+bathX),(994+bathY),(1029+bathY),z+j*5,z+j*5+4.9],j%2?linen:weave,false,1.9)}
qaTag='Banyo dolabı';box([(470+bathX),(498+bathX),(983+bathY),(985+bathY),0,269],sage)
box([(470+bathX),(472+bathX),(985+bathY),(987+bathY),0,269],sage)
for(let [z,h] of [[.15,134.6],[134.9,268.85]]){
 let left=hinge('B12',(b12Left),(985+bathY),0,'y',-1.87),right=hinge('B12',(470+bathX),(1034+bathY),0,'y',1.52)
 bathReturn.add(left,right)
 part(left,[(b12Left+.1),(469.8+bathX),(983+bathY),(985+bathY),z,h],sage)
 part(right,[(470+bathX),(472+bathX),(987.2+bathY),(1033.9+bathY),z,h],sage)
 for(let a of [z+10,z+65,h-10]){
 box([(b12Left+1.6),(b12Left+4),(976+bathY),(983+bathY),a,a+3],nickel);box([(472+bathX),(479+bathX),(1030+bathY),(1032.4+bathY),a,a+3],nickel)}}
qaTag='';
root=bathParent
box([(497.5+bathX),(498.5+bathX),1150,1235,0,H],tile,true)



for(let [a,b,z] of [[(963+bathY),1052,0],[1052,1110,116],[1110,1235,0]])box([(309+westX),(310+westX),a,b,z,269],tile)
for(let y=970;y<1235;y+=60)box([(310+westX),(310.1+westX),y,y+.25,y>=1052&&y<1110?116:0,269],stone)
for(let z=60;z<269;z+=60)for(let [a,b] of z<116?[[(963+bathY),1052],[1110,1235]]:[[(963+bathY),1235]])box([(310+westX),(310.1+westX),a,b,z,z+.24],stone)
const grout=Object.assign(mat(0xcbc4b7),{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
for(let b of [
 [311.25,496,1234.96,1235,0,100],[311.25,496,1234.96,1235,130,180],
 [311.25,391.5,1234.96,1235,180,240],[451.5,496,1234.96,1235,180,240],
 [311.25,496,1234.96,1235,240,269],
 [311.25,496,1245,1246,100,130],[311.25,496,1235,1246,99.8,100],
 [311.25,496,1235,1246,130,130.2],[311,311.25,1235,1246,100,130],[496,496.25,1235,1246,100,130]
])box(b,tile)
for(let z of [60,180,240])box([311.25,496,1234.81,1234.9,z,z+.16],grout)
for(let x of [369,489])for(let [y,Y,z,Z] of [[1234.81,1234.9,0,100],[1234.81,1234.9,130,269],[1235,1245,100,100.035],[1235,1245,129.965,130]])box([x,x+.16,y,Y,z,Z],grout)
for(let z of [60,120,180,240])box([(497.33+bathX),(497.45+bathX),1150,1235,z,z+.2],grout)


for(let i=0;i<5;i++){let j=125+i*19;box([j,j+13,(700+laundryY),(724+laundryY),92,140],stone)}

const voile=surface(mat(0xfff8ea),'rough_linen',28,.43,.38,.98)
Object.assign(voile,{side:T.DoubleSide,transparent:true,opacity:.33,depthWrite:false,forceSinglePass:true})
let drape=surface(mat(0xc6b69c),'rough_linen',27,1.42,.64,.93);drape.side=T.DoubleSide;drape.emissive.setRGB(.14,.119,.093)
const weaveFinish=drape.onBeforeCompile.bind(drape)
drape.onBeforeCompile=(s,r)=>{weaveFinish(s,r);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
float flax=texture2D(paper,uvP*.41).r;
float foldLight=.56+.51*abs(dot(normal,normalize(vViewPosition)));
outgoingLight=(vec3(.084,.056,.031)+.27*min(outgoingLight,vec3(.52,.38,.24))+.032*diffuseColor.rgb)*foldLight*clamp(1.+1.8*(flax-.53),.64,1.45);
#include <opaque_fragment>`)}
drape.customProgramCacheKey=()=> 'linen-finish'
// Duvar aralığı ve açılır kumaş aralığı ayrıdır. Ölçek cm.
// Köşeye kadar uzanan boşlukları ortak L dönüşünde birleştir.
const pockets=[
 // id, doğrultu, bandın iki ucu, duvar, iç yön, boşluğun iki ucu, açıklık, tül parkı, fon parkı, etek kotu
 // Boşluk duvara sıfırdır. Yerden ısıtma esas, bütün kumaşlar yere iner.
 ['P1','y',153,528,860,-1,203,463,233,433,1,-1,2],
 ['P2','x',366,860,153,1,505,757,511,715,1,1,2],
 ['P3','x',0,366,0,1,76,286,106,256,-1,1,2],
 ['P6','y',(823.5+childY),1235,0,1,882,1062,911.8,1031.8,-1,1,2],
 ['P7','x',0,292,1235,-1,76,230,106,226,-1,-1,2],
 ['P9','y',833.5,1235,860,-1,884,1084,914,1054,1,-1,2]
].map(([id,axis,lo,hi,wallAt,dir,from,to,a,b,t,f,hem])=>({id,axis,lo,hi,wallAt,dir,base:0,from,to,a,b,t,f,hem}))
const folds=[],clothParts=[],rails=[],width9=8,band9=40,depth9=12,soffit=H-1-depth9
const profile=mat(0xd1cabb,null,.33,.45),recess=mat(0x726c63)
function rect9(run,a,b,e,h){
 const {axis,wallAt,dir}=run,l=wallAt+dir*e,u=wallAt+dir*h
 return axis==='x'?[a,b,Math.min(l,u),Math.max(l,u)]:[Math.min(l,u),Math.max(l,u),a,b]
}
// Yatak odalarında asma tavan yok: korniş düz tavana açıkta takılır.
const openRail=p=>['P6','P7','P9'].includes(p.id),hidden9=pockets.filter(p=>!openRail(p))
const voidRects=hidden9.map(p=>rect9(p,p.from,p.to,0,width9))
// Tek düzlemli ortak köşeler. Döşeme ve ön bandı açıklıklara göre gerçek boşluklu böl.
function fill9(parts,holes,l,h,material){
 const coords=i=>[...new Set([...parts,...holes].flatMap(r=>r.slice(i,i+2)))].sort((a,b)=>a-b)
 let xs=coords(0),ys=coords(2)
 for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){
 let a=xs[i-1],b=xs[i],c=ys[j-1],d=ys[j]
 let covers=([x,X,y,Y])=>a>=x&&b<=X&&c>=y&&d<=Y
 if(parts.some(covers)&&!holes.some(covers))box([a,b,c,d,l,h],material,false,0,roof)}
}
fill9(voidRects,[],H-1,H,wall)
fill9(hidden9.map(p=>rect9(p,p.lo,p.hi,0,band9)),voidRects,soffit,H,wall)
function install9(run){
 const {id,axis,from,to,dir,wallAt,a,b,t,f,hem}=run
 for(let j=0;j<2;j++){
  const offset=j?5.8:2.4,cross=wallAt+dir*offset
  const start=from+1,end=to-1
  rails.push({id,axis,start,end,cross})
  const bar=(u,v,z,Z,m)=>box([...rect9(run,start,end,offset+u,offset+v),z,Z],m,false,0,roof)
  bar(-.7,.7,267.82,268,recess)
  for(let k of [-1,1]){
   bar(k<0?-.7:.56,k<0?-.56:.7,267.08,267.82,profile)
   bar(k<0?-1.15:.32,k<0?-.32:1.15,266.91,267.08,profile)}
  let sign=j?f:t,span=b-a,pack=sign>0?to-b-3:a-from-3,edge=sign>0?b:a
  let outer=edge+sign*pack
  let cycles=Math.round(span/(j?29:18)),nx=cycles*24,ny=52
  let geo=new T.PlaneGeometry(1,1,nx,ny),p=geo.attributes.position
  let runners=new T.InstancedMesh(new T.BoxGeometry(.52,1.82,.52),profile,cycles+1)
  runners.frustumCulled=false;furn.add(runners)
  const fabric=mesh(geo,j?drape:voile,0,0,0,furn,false)
  fabric.frustumCulled=false;fabric.userData.detail=id==='P2'?'S01':'S02'
  const widths=Array.from({length:cycles},(_,k)=>[.55,1.49,.88,1.24,.60,1.36,.78,1.1][k%8])
  const sum=widths.reduce((a,b)=>a+b,0)
  function pleat(u){let n=Math.min(cycles-1,Math.floor(u*cycles));return (widths.slice(0,n).reduce((a,b)=>a+b,0)+widths[n]*(u*cycles-n))/sum}
  function shape(v){
   const inside=edge-sign*(span+1.4)*v,L=Math.min(inside,outer),R=Math.max(inside,outer)
   for(let k=0;k<=cycles;k++){
    let q=L+(R-L)*pleat(k/cycles)
    runners.setMatrixAt(k,new T.Matrix4().makeTranslation(axis==='x'?-q:-cross,266.25,axis==='x'?-cross:-q))}
   runners.instanceMatrix.needsUpdate=true
   for(let z=0;z<=ny;z++)for(let i=0;i<=nx;i++){
    const u=i/nx,g=z/ny,phase=2*pi*cycles*u+.97*g*Math.sin(u*16+g*2)+.51*g*g+.68*Math.sin(g*6+u*15)*g
    const s=L+(R-L)*pleat(u)+1.55*Math.sin(pi*u)*g*Math.sin(u*10+g*2)+g*g*(1.8*Math.sin(u*6)+.65*Math.sin(17*u))+2.35*Math.sin(pi*g)*Math.cos(u*5)+1.25*g*Math.sin(g*9+u*7)+(u-.5)*6.2*g*g
    const wave=(j?1.02:.8)*(1+.34*Math.sin(u*22+g)+.19*Math.cos(u*41))+g*.2-.12*v
    const r=cross+dir*(wave*Math.sin(phase)+.2*Math.sin(2*phase)+.2*g*Math.cos(u*32+g*8)+.2*Math.sin(g*8+u*5))
    const height=265.55*(1-g)+(hem+1.08*Math.cos(phase)+.51*Math.sin(17*u))*g
    p.setXYZ(z*(nx+1)+i,axis==='x'?-s:-r,height,axis==='x'?-r:-s)}
   p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere()
  }
  shape(0);folds.push(shape);clothParts.push({id,j,geo})
 }
}
for(let run of pockets){install9(run);if(openRail(run))box([...rect9(run,run.from,run.to,.8,7.4),267.1,269],white,false,.3,roof)}
function ekMeasure(){
 const bounds=b=>[-b.max.x,-b.min.x,-b.max.z,-b.min.z,b.min.y,b.max.y].map(v=>+v.toFixed(3))
 return {wall:P.walls.find(w=>w.id==='D2').a0-P.siva,closet:bounds(new T.Box3().setFromObject(childCloset,true)),soffit,voidRects,rails,pockets,
 fabrics:clothParts.map(({id,j,geo})=>[id,j,...bounds(geo.boundingBox)])}
}






















// Çamaşır çizgi süzgeci: doğu duvarına sıfır, makinelerin arkasında, K3 kolonundan önce biter.
box([1.5,4.5,748,789,-1.1,-.5],black);box([1.8,4.2,748.3,788.7,-.52,-.51],steel);for(let x of [1.5,4.3])box([x,x+.2,748,789,-.53,-.48],chrome)
for(let r of [5.9,4.7,3.3])cylinder(15,715,178.6,r,1+(6-r)*.74,r===4.7?black:steel)

// Giydirme yüzleri ve elektrik gizli kapakları
for(let b of [[214,271,368,369,14,84],[521,532,1152,1153,0,260]])box(b,sage)

function localMetal(){
 // Başlangıçtaki yansıma haritasını normal panelin elektrik parçalarıyla kaydet.
 const fittings=devicesB?[...new Set(Object.values(devicesB.items).map(i=>i.b.parent))]:[]
 for(let o of fittings)o.visible=false
 legacyB.visible=false
 try{
 let cube=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 let capture=new T.CubeCamera(3,1600,cube);capture.position.set(-42,122,-345)
 for(let o of reflectors)o.visible=false
 // Metal ve camın açılışta bir kez kaydedilen yansımasında Tur 2 görünümünü koru.
 const probeFace=buildLining(true)
 woodFace.visible=false
 capture.update(r,scene);let maker=new T.PMREMGenerator(r)
 let map=maker.fromCubemap(cube.texture).texture;for(let m of [chrome,steel,inox,panelGlass]){m.envMap=map;m.needsUpdate=true}
 capture.position.set(-400,140,-1110);capture.update(r,scene)
 let bath=maker.fromCubemap(cube.texture).texture
 for(let m of [chrome,steel]){m.envMap=bath;m.envMapIntensity=.54;m.metalness=.98;m.roughness=.105;m.emissive.setScalar(0)}
 woodFace.visible=true;lining.remove(probeFace);probeFace.geometry.dispose();probeFace.material.dispose()
 maker.dispose();cube.dispose()
 }finally{legacyB.visible=false;for(let o of fittings)o.visible=true}
}
import radiators from './isi/hat.json'
const enamel=mat(0xe7e2d9,null,.31,.15),lip=mat(0xbab7ad,null,.42,.22),voids=mat(0x534f46)
const branches=[]
for(const [id,name,a,b,side,w,h,watts,type,risk,route] of radiators){
 root=new T.Group();heat.add(root);branches.push(root)
 let sideX=side==='B'||side==='D',sign=['B','K'].includes(side)?-1:1
 function at(u,v,z){return sideX?[a+sign*v,b+u,z]:[a+u,b+sign*v,z]}
 function slab(u,U,v,V,z,Z,m,r=.1){let A=at(u,v,z),B=at(U,V,Z);box([Math.min(A[0],B[0]),Math.max(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[1],B[1]),z,Z],m,false,r)}
 function tube(u,v,z,U,V,Z,d,m){rod(at(u,v,z),at(U,V,Z),d,d,m)}
 let t=w/2,L=12,H=L+h,d=type==='33'?18:type==='22'?13:9
 // Köşe vana ve rakor. Duvardan alttan besleme.
 function wallTap(u,v,z,top,wall=0){
  tube(u,wall,z,u,wall+.49,z,1.94,enamel)
  tube(u,wall+.47,z,u,wall+.68,z,1.68,nickel)
  tube(u,wall+.6,z,u,v,z,.79,nickel)
  tube(u,v-1.7,z,u,v+.78,z,1.18,steel)
  tube(u,v+.78,z,u,v+1.36,z,.96,enamel)
  tube(u,v,z,u,v,top,.82,nickel)
  tube(u,v,top-1.65,u,v,top-.35,1.28,steel)
 }

 if(id==='B12'){for(let u of [-11,11])wallTap(u,5.5,82,89);continue}

 slab(-t,t,type==="11"?2.8:2.6,d-.9,L,H,lip,.6)
 slab(-t,t,d-1,d,L,H,enamel,.43)
 for(let z=L+11;z<H-4;z+=11)slab(-t+.55,t-.55,d-.03,d+.035,z,z+.11,lip,.025)
 slab(-t+3,-t+7,d,d+.12,L+2,L+3,nickel,.05)
 slab(-t+.9,t-.9,4,d-1.2,H-.22,H+.03,voids)
 for(let i=-t+1;i<t-.5;i+=1.25)slab(i,i+.52,3.6,d-.75,H,H+.14,enamel,.04)
 for(let k of [-1,1]){
 slab(k*(t-10)-1,k*(t-10)+1,0,4,L+6,H-6,lip)
 tube(t*k,6,H-4,(t+1)*k,6,H-4,1.4,nickel)
 tube(t*k,6,L+3,(t+2)*k,6,L+3,1.3,nickel)}
 for(let u of [t-12,t-7])wallTap(u,6,8.75,L,0)
 if(id==='S1')continue
 for(let [i,j,m,r] of [[1,3,steel,1.7],[3,4,voids,2.2],[4,9,enamel,2.35],[9,9.3,nickel,2.2],[9.3,10,enamel,2]])tube(t+i,6,H-4,t+j,6,H-4,r,m)
 for(let v=-1.5;v<=1.5;v+=.6)tube(t+5,6+v,H-4+Math.sqrt(5.55-v*v),t+8,6+v,H-4+Math.sqrt(5.55-v*v),.08,lip)
}
const manifold=new T.Group();heat.add(manifold);root=furn
box([150,230,(810.8+machineY),(811.5+machineY),20,80],dark)
for(let x of [150,229])box([x,x+1,(801.5+machineY),(811+machineY),20,80],enamel)
for(let z of [20,79])box([150,230,(801.5+machineY),(811+machineY),z,z+1],enamel)
box([150,230,(801.5+machineY),(802+machineY),20,80],enamel,false,.15,furn)
box([188,192,(801+machineY),(801.5+machineY),48,52],nickel,false,.1,furn)
root=manifold
for(let z of [39,60]){
 rod([151,(806+machineY),z],[229,(806+machineY),z],2,2,nickel)
 for(let i=0;i<radiators.length;i++){let x=158+8*i
 cylinder(x,(806+machineY),z,1.65,6,z===60?mat(0xa44831):mat(0x326e89));rod([x,(806+machineY),z],[x,(808+machineY),z],.82,.82,white)}}
root=scene

// VARSAYIM • Şematik dağıtım. İki salon ve iki mutfak devresi, kapalı balkon hariç.
const radiant=new T.Group(),flow=mat(0xc9532a),back=mat(0x27799a)
scene.add(radiant);radiant.visible=false;root=radiant
let under=!new URLSearchParams(location.search).has('kalorifer')
// Ortak plan, cm. Köşelere teğet daire yayları yerleştir.
const circuits=(()=>{
 const result=[],R=8
 function bend(pts){
  const out=[pts[0]]
  for(let j=1;j<pts.length-1;j++){
   let [x,y]=pts[j],[a,b]=pts[j-1],[c,d]=pts[j+1]
   let u=Math.sign(a-x),v=Math.sign(b-y),w=Math.sign(c-x),h=Math.sign(d-y)
   if(u*w+v*h<0)continue
   if(Math.abs(u)+Math.abs(v)!==1||Math.abs(w)+Math.abs(h)!==1||u*w+v*h!==0)throw Error('Yön '+[x,y])
   for(let k=0;k<=10;k++){
    let t=k*Math.PI/20,A=R*(1-Math.sin(t)),B=R*(1-Math.cos(t))
    out.push([x+u*A+w*B,y+v*A+h*B])
   }
  }
  out.push(pts.at(-1));return out.filter((p,i)=>!i||Math.hypot(p[0]-out[i-1][0],p[1]-out[i-1][1])>.001)
 }
 const port=i=>154+3.8*i,row=i=>738+laundryY+(i-2)*3.04
 function add(name,region,pts){
  let line=bend(pts)
  // Sıralar arasında yumuşak seviye geçişi, her uçta 8 cm yarım çember.
  if(name==='Banyo'){
   const a=line.slice(0,line.findIndex(([x,y])=>x===452&&y===1011)+1)
   const join=(x,y)=>{
    let [u,v]=a.at(-1)
    for(let k=1;k<=40;k++){
     let t=k/40
     a.push([u+t*(x-u),v+(y-v)*(1-Math.cos(t*Math.PI))/2])
    }
   }
   for(let k=0;k<10;k++){
    let x=k===9?480:k%2?436:350,y=1019+113*k/9
    join(x,y-8)
    for(let h=1;h<=24;h++){
     let t=h*Math.PI/24
     a.push([x+(k%2?8:-8)*Math.sin(t),y-8*Math.cos(t)])
    }
   }
   let end=line.findIndex(([x,y])=>x===329&&y===1140)
   if(end<0)throw Error('Banyo dönüşü')
   line=a.concat(line.slice(end))
  }
  let j=Math.floor(line.length*.82)
  result.push({name,region,path:line.slice(0,j+1),start:[],end:line.slice(j),x:pts[3][0],y:pts[3][1],pts})
 }
 const feed=i=>[[port(i),(798.5+machineY)],[port(i),row(i)]]
 const south=i=>{
  let x=317+4*(i-2),y=553+4*(i-2),door=416+6*(i-2)
  return [...feed(i),[x,row(i)],[x,y],[door,y]]
 }
 function pair(name,i,p,region=1){
  let lead=i<12?south:feed
  add(name,region,[...lead(i),...p,...lead(i+1).reverse()])
 }
 add('ÇM',1,[[154,(798.5+machineY)],[154,(790+laundryY)],[77,(790+laundryY)],[77,(707+laundryY)],[103,(707+laundryY)],[103,(740+laundryY)],[137,(740+laundryY)],[137,(758+laundryY)],[97,(758+laundryY)],[97,(776+laundryY)],[157.8,(776+laundryY)],[157.8,(798.5+machineY)]])
 pair('M2',2,[[416,518],[281,518],[281,538],[184,538],[184,555],[281,555],[281,575],[185,575],[185,608],[78,608],[78,290],[97,290],[97,589],[165,589],[165,555],[117,555],[117,290],[137,290],[137,535],[157,535],[157,290],[174,290],[174,518],[193,518],[193,498],[260,498],[260,514],[422,514]])
 let m=[[428,510],[315,510],[315,270]]
 for(let j=0;j<14;j++){
  let y=270-j*20,x=y>212?78:y>100?65:10,X=y<=50?241:333
  if(j%2===0)m.push([x,y],[x,y-20])
  else if(j<13)m.push([X,y],[X,y-20])
 }
 m.push([261,10],[261,50],[330,50],[330,10],[355,10],[355,270],[335,270],[335,506],[434,506])
 pair('M1',4,m)
 let s=[[440,502],[355,502],[355,290],[375,290]]
 for(let j=0;j<10;j++){
  let x=375+j*160/9,y=j%2?(j===9?490:478):163
  s.push([x,y]);if(j<9)s.push([375+(j+1)*160/9,y])
 }
 s.push([446,490])
 pair('S1',6,s)
 pair('Balkon',8,[[452,495],[555,495],[555,80],[435,80],[435,-41],[814,-41],[814,0],[455,0],[455,20],[814,20],[814,40],[455,40],[455,60],[575,60],[575,499],[458,499]])
 let s2=[[464,503],[595,503]]
 for(let j=0;j<14;j++){
  let x=595+j*19,y=j%2?497:163
  s2.push([x,y]);if(j<13)s2.push([x+19,y])
 }
 s2.push([842,517],[470,517])
 pair('S2',10,s2)
 pair('Hol',12,[[362,row(12)],[362,601],[490,601],[490,621],[382,621],[382,641],[490,641],[490,661],[382,661],[382,681],[490,681],[490,701],[382,701],[382,721],[490,721],[490,741],[382,741],[382,row(13)]])
 let bed=[[486,row(14)],[486,860],[570,860],[570,844]]
 for(let j=0;j<16;j++){
  let y=844+j*20.5,l=y>1020?585:543
  if(j%2===0)bed.push([y===844?824:y>=1090?844:850,y],[y===844?824:y>=1090?844:850,y+20.5])
  else if(j<15)bed.push([j===1?578:l,y],[j===1?578:l,y+20.5])
 }
 bed.push([570,1151.5],[570,1020],[524,1020],[524,901],[561,901],[561,881],[486,881],[486,921],[466,921],[466,(800+laundryY)],[446,(800+laundryY)],[446,936],[426,936],[426,(800+laundryY)],[406,(800+laundryY)],[406,row(15)])
 pair('Yatak',14,bed,2)
 pair('Banyo',16,[[390,row(16)],[390,972],[416,972],[416,995],[460,995],[460,1011],[342,1011],[342,1124],[488,1124],[488,1140],[321,1140],[321,994],[370,994],[370,row(17)]],2)
 let child=[[346,row(18)],[346,918],[282,918],[282,1023],[262,1023],[262,906],[242,906],[242,1023],[222,1023],[222,1225]]
 for(let j=0;j<20;j++){
  let y=1225-j*((1225-D4.a1-P.siva-9)/19),l=y>1100&&y<1190||y<860?17:10
  if(j%2===0)child.push([l,y],[l,1225-(j+1)*((1225-D4.a1-P.siva-9)/19)])
  else if(j<19)child.push([j===15?222:202,y],[j===15?222:202,1225-(j+1)*((1225-D4.a1-P.siva-9)/19)])
 }
 child.push([283,1225-19*((1225-D4.a1-P.siva-9)/19)],[283,865],[222,865],[222,885],[326,885],[326,row(19)])
 pair('Çocuk',18,child,3)
 return result
})()
for(let c of circuits){
 for(let [pts,m] of [[c.path,flow],[c.end,back]]){
  for(let j=1;j<pts.length;j++)rod([...pts[j-1],2],[...pts[j],2],.8,.8,m)
 }
 for(let [x,z,m] of [[c.path[0][0],60,flow],[c.end.at(-1)[0],39,back]]){
  rod([x,z===60?(805+machineY):(808+machineY),z],[x,(798.5+machineY),2],.8,.8,m);cylinder(x,z===60?(805+machineY):(808+machineY),z,1.6,5,m)
 }
}
for(let [y,z,m] of [[(805+machineY),60,flow],[(808+machineY),39,back]]){
 rod([151,y,z],[229,y,z],1.9,1.9,nickel)
 const x=z===60?18:24
 for(let [a,b] of [[[x,(718+laundryY),115],[x,(718+laundryY),z]],[[x,(718+laundryY),z],[x,z===60?(732+laundryY):(728+laundryY),z]],[[x,z===60?(732+laundryY):(728+laundryY),z],[z===60?141:145,z===60?(732+laundryY):(728+laundryY),z]],[[z===60?141:145,z===60?(732+laundryY):(728+laundryY),z],[z===60?141:145,y,z]],[[z===60?141:145,y,z],[151,y,z]]])rod(a,b,1,1,m)
}
import {balkon} from '../balkon.js'
const balkonSabit=new T.Group()
root=balkonSabit
balkon(rod,pipe,box,mat,chrome,steel)
root=scene

function finish(){boxTemplates.clear();
for(let [parent,m,geos] of batch.values()){const merged=mergeGeometries(geos);mesh(merged,m,0,0,0,parent)
 let offset=0,parts=[]
 for(const geo of geos){let n=geo.attributes.position.count,key=qaNames.get(geo);if(key)parts.push([key,offset,n]);offset+=n}
 qaParts.set(merged,parts)}batch.clear()
scene.traverse(o=>{if(!o.isMesh)return
 for(let m of [].concat(o.material))for(let t of [m.map,m.normalMap,m.roughnessMap])if(t?.isTexture&&!t.isRenderTargetTexture){
 t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=r.capabilities.getMaxAnisotropy();t.needsUpdate=true}})
const vc=new T.Box3().setFromObject(cleaner,true),vs=vc.getSize(new T.Vector3())
cleaner.scale.set(25/vs.x,120.5/vs.y,26.6/vs.z)
cleaner.position.copy(new T.Vector3(-75,142,-699.5).sub(vc.max.clone().multiply(cleaner.scale)))
const bb=new T.Box3().setFromObject(split,true),ss=bb.getSize(new T.Vector3())
split.scale.set(110/ss.x,32.5/ss.y,25.7/ss.z)
split.position.copy(new T.Vector3(-383.5,212,-153).sub(new T.Vector3(bb.max.x,bb.min.y,bb.max.z).multiply(split.scale)))
let c=document.createElement('canvas');c.width=1536;c.height=2250;let ctx=c.getContext('2d');ctx.scale(1.6,1.6)
for(let bound of shades){if(bound===seatBox)continue;let [a,b,d,e]=bound;ctx.fillStyle='#42271891';ctx.shadowColor='#351801d2';ctx.shadowBlur=35;ctx.fillRect(910-b,1290-e,b-a,e-d)}
ctx.shadowBlur=0;ctx.shadowColor='transparent'
function contact(x,y,w,d,alpha){
 ctx.save();ctx.translate(910-x,1290-y);ctx.scale(w,d)
 let gradient=ctx.createRadialGradient(0,0,0,0,0,1)
 gradient.addColorStop(0,'rgba(57,34,18,'+alpha+')');gradient.addColorStop(.42,'rgba(68,43,22,'+alpha*.37+')');gradient.addColorStop(1,'rgba(68,43,22,0)')
 ctx.fillStyle=gradient;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
for(let [a,b,t] of [[191,348,1],[191,432,1],[301,348,-1],[301,432,-1],[242.5,295,0]]){
 let c=Math.cos(t*pi/2),s=Math.sin(t*pi/2)
 for(let i of [-16,16])for(let j of [-15,15])contact(a+c*i+s*j,b-s*i+c*j,5,5,.89)}
for(let bound of shades){if(bound===seatBox)continue;let [a,b,d,e]=bound;if(b-a<10||e-d<10)continue
 ctx.shadowBlur=12;ctx.shadowColor='#38200dd1';ctx.fillStyle='#39251054';ctx.fillRect(910-b,1290-e,b-a,e-d)}
let ao=new T.CanvasTexture(c);ao.colorSpace=T.SRGBColorSpace;let shade=mesh(new T.PlaneGeometry(960,1406.25),new T.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false,opacity:.96}),430,586.875,.18,furn,false);shade.rotation.x=-pi/2
}
const labels={salon:'Salon',mutfak:'Mutfak',balkon:'Cam balkon',wc:'Çamaşır odası',cocuk:'Çocuk odası',banyo:'Banyo',ebeveyn:'Ebeveyn odası',hol:'Hol'}
function zone(x,y){return P.zones.find(z=>{let ok=false;for(let j=z.poly.length-1,i=0;i<z.poly.length;j=i++){let [a,b]=z.poly[i],[c,d]=z.poly[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok}return ok})?.id}
let x=446,y=737,yaw=.39,pitch=-.09,top=false,dirty=true,keys={},sx=0,sy=0,ready=false
function free(a,b,radius=15){if(lining.visible&&Math.hypot(Math.max(363.2-a,a-366,0),Math.max(-b,b-155.8,0))<radius)return false;if(lining.visible&&Math.hypot(Math.max(366-a,a-503,0),Math.max(153-b,b-155.8,0))<radius)return false;return !!zone(a,b)&&!(furn.visible?blocks:shellBlocks).some(([l,u,j,k])=>Math.hypot(Math.max(0,l-a,a-u),Math.max(0,j-b,b-k))<radius)}
function jump(a,b,angle=yaw,p=-.1){let z=zone(a,b);if(!z)return false;for(let rad=0;rad<=205;rad+=4)for(let t=0;t<6.28;t+=.12){let l=a+rad*Math.cos(t),j=b+rad*Math.sin(t);if(zone(l,j)===z&&free(l,j)){x=l;y=j;yaw=angle;pitch=p;view(false);return true}}return false}
function view(b){orbit=false;document.body.classList.remove('orbit');if($('#around'))$('#around').textContent='Dıştan bak';top=b;manifold.visible=b&&layers.isi;cuts.visible=b;roof.visible=outside.visible=!b;document.body.classList.toggle('top',b);$('#bird').textContent=b?'Eve dön':'Kuş bakışı';$('#card').hidden=true;r.toneMappingExposure=b?.63-.20*dusk:.91-.13*dusk;scene.background=b?new T.Color(0xb9b3a9):garden;r.shadowMap.needsUpdate=dirty=true}
function size(){let a=innerWidth/innerHeight;r.setSize(innerWidth,innerHeight);cam.aspect=a;cam.fov=a<.8?92:78;dolly.aspect=a;dolly.updateProjectionMatrix();cam.updateProjectionMatrix();let h=Math.max(706,476/a);Object.assign(ortho,{near:1,far:5000,left:-h*a,right:h*a,top:h,bottom:-h});ortho.position.set(-430,2050,-590);ortho.up.set(0,0,-1);ortho.lookAt(-430,0,-590);ortho.updateProjectionMatrix();dirty=true}
let dusk=0;function hour(){let h=+$('#hour').value,t=(h-6)/14*pi;$('#time').textContent=String(h|0).padStart(2,'0')+':'+String(Math.round(h%1*60)).padStart(2,'0');sun.position.set(-425+1570*Math.cos(t)-2010*Math.exp(-((h-11)**2)/3),150+870*Math.sin(t),180);sun.color.set(0xffb065).lerp(new T.Color(0xffd19a),Math.sin(t));sun.intensity=5.1*Math.pow(Math.sin(t),.54);dusk=T.MathUtils.smoothstep(h,16,19);
sun.intensity*=1-.83*dusk;hemi.intensity=.587-.362*dusk;scene.environmentIntensity=.332-.197*dusk;shellShade.emissive.setRGB(.089,.108,.064).multiplyScalar(1-.7*dusk);for(let m of [sage,panelMat,frontFinish])m.emissive.setRGB(.016,.021,.011).multiplyScalar(1-.76*dusk)
scene.backgroundIntensity=1.45-1.37*dusk
outside.traverse(o=>{let m=o.material;if(m?.userData.treeBase)m.color.copy(m.userData.treeBase).multiplyScalar(1-.992*dusk);if(m?.emissive){m.userData.baseLight??=m.emissive.toArray();m.emissive.fromArray(m.userData.baseLight);if(m.name.startsWith("plastered"))m.emissive.setRGB(.26,.23,.17);m.emissive.multiplyScalar(1-.99*dusk)}})
r.toneMappingExposure=top?.63-.20*dusk:.91-.13*dusk
scene.traverse(o=>{if(o.isPointLight&&o.intensity){o.userData.dayBase??=o.intensity;o.intensity=o.userData.dayBase*(.54+1.87*dusk);o.color.set(0xffb56a).lerp(new T.Color(0xffcf95),dusk)}})
for(let m of [warm,lights.SP[1],lights.L0[1]])if(m.isMeshBasicMaterial)m.color.setRGB(2.3+5*dusk,1.53+2*dusk,.72+.42*dusk)
dirty=r.shadowMap.needsUpdate=true}
let map=$('#map'),ctx=map.getContext('2d')
function draw(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,300,434);ctx.setTransform(-.3,0,0,-.3,280,396)
for(let z of P.zones){ctx.beginPath();for(let q of z.poly)ctx.lineTo(...q);ctx.closePath();ctx.fillStyle=zone(x,y)===z.id?'#c9d4b9':'#eee9de';ctx.fill()}
for(let [list,color] of [[blocks,'#b5ad9e'],[lines,'#47473d']]){ctx.fillStyle=color;for(let [a,b,c,d] of list)ctx.fillRect(a,c,b-a,d-c)}
ctx.translate(x,y);ctx.rotate(yaw);ctx.fillStyle='#a34620';ctx.beginPath();ctx.moveTo(-23,19);ctx.lineTo(0,66);ctx.lineTo(23,19);ctx.fill();ctx.beginPath();ctx.arc(0,0,24,0,2*pi);ctx.lineWidth=7;ctx.strokeStyle='white';ctx.stroke();ctx.fill()}
const face={hol:.2,wc:pi/2,salon:0,mutfak:pi/2,cocuk:pi,banyo:0,ebeveyn:pi,balkon:-pi/2}
map.onpointerdown=e=>{let b=map.getBoundingClientRect(),a=(280-300*(e.clientX-b.left)/b.width)/.3,j=(396-434*(e.clientY-b.top)/b.height)/.3;jump(a,j,face[zone(a,j)])}
$('#hour').oninput=hour;$('#bird').onclick=()=>view(!top);onresize=()=>{size();if(activeAC)acFocus()}
let drag
r.domElement.onpointerdown=e=>{if(power||media||orbit)return;if(top){if(serviceOn||onlyHeat)return;let q=new T.Vector3(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight,0).unproject(ortho),z=zone(-q.x,-q.z);$('#card').hidden=!z;if(z){$('#card').textContent=labels[z]+'　·　İçeri gir →';$('#card').onclick=()=>jump(-q.x,-q.z,face[z])}return}
drag=e;r.domElement.setPointerCapture(e.pointerId)}
r.domElement.onpointermove=e=>{if(drag?.pointerId!==e.pointerId)return;yaw+=(e.clientX-drag.clientX)*.004;pitch=Math.max(-1.42,Math.min(1.42,pitch-(e.clientY-drag.clientY)*.004));drag=e;dirty=true}
r.domElement.onlostpointercapture=()=>drag=null
let stick=$('#stick');stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return;let b=stick.getBoundingClientRect(),a=e.clientX-b.x-52,j=e.clientY-b.y-52,f=Math.max(31,Math.hypot(a,j));sx=a/f;sy=-j/f;stick.firstChild.style.transform='translate('+sx*30+'px,'+-sy*30+'px)'}
stick.onlostpointercapture=()=>{sx=sy=0;stick.firstChild.style.transform=''}
onkeydown=e=>{if(document.body.classList.contains('night'))return;if(e.code.startsWith('Arrow'))e.preventDefault();keys[e.code]=1;$('#info').hidden=true}
onkeyup=e=>keys[e.code]=0;onblur=()=>{keys={};sx=sy=0}
// Tek kaynak: sahne işaretleri, devre ilişkileri ve usta çizelgesi
root=electrics
let nextPin=1
const retired=new Set([40,41,42,43,44,45,46,47,48,49,65,66,68,109,114,115,117])
const pins=[],rooms=['Salon','Mutfak','Hol','Çamaşır','Banyo','Çocuk','Ebeveyn','Balkon'],idMap={salon:0,mutfak:1,hol:2,wc:3,banyo:4,cocuk:5,ebeveyn:6,balkon:7}
// Yerel +Z odaya bakar. Geometri aynı malzemeyle topluca çizilir.
const porcelain=mat(0xf6f3ea,null,.31),cup=mat(0xdad6cc,null,.48),joint=mat(0x635e54)
function fitting(a,b,z,face,socket,cover,twin,parent){
 const turn={'x':-pi/2,'-x':pi/2,'y':pi,'-y':0}[face]
 function add(g,m,x,y,d){groupGeo(g.translate(x,y,d).rotateY(turn).translate(-a,z,-b),m,parent)}
 function pad(w,h,t,m,x,y,d,r=.1){add(new RoundedBoxGeometry(w,h,t,2,r),m,x,y,d)}
 function disc(r,m,x,y,d){add(new T.CircleGeometry(r,44),m,x,y,d)}
 pad(7.9,7.9,.13,joint,0,0,.064)
 if(!socket){
  pad(8,8,.72,porcelain,0,0,.45,.32)
  pad(6.04,6.04,.1,joint,0,0,.84)
  for(let i of twin?[-1,1]:[0])add(new RoundedBoxGeometry(twin?2.86:5.85,5.82,.49,3,.14).rotateX(.07),porcelain,i*1.48,0,1.1)
  return
 }
 let s=new T.Shape()
 s.moveTo(-3.4,-3.93);s.lineTo(3.4,-3.93);s.quadraticCurveTo(3.93,-3.93,3.93,-3.4)
 s.lineTo(3.93,3.4);s.quadraticCurveTo(3.93,3.93,3.4,3.93);s.lineTo(-3.4,3.93)
 s.quadraticCurveTo(-3.93,3.93,-3.93,3.4);s.lineTo(-3.93,-3.4);s.quadraticCurveTo(-3.93,-3.93,-3.4,-3.93)
 let hole=new T.Path();hole.absarc(0,0,2.15,0,2*pi,true);s.holes.push(hole)
 add(new T.ExtrudeGeometry(s,{depth:.95,bevelThickness:.07,bevelSize:.07,bevelSegments:3,curveSegments:24}),porcelain,0,0,.17)
 disc(2.155,cup,0,0,.21)
 for(let i of [-1,1]){
  disc(.34,joint,i*.95,0,.23);disc(.26,black,i*.95,0,.245)
  pad(.7,.25,.93,nickel,0,1.94*i,.74)
  pad(.58,.18,.55,steel,0,1.76*i,.87)
 }
 disc(.19,steel,0,0,.235);pad(.27,.046,.03,joint,0,0,.26)
 if(cover){pad(6.46,6.34,.39,porcelain,0,0,1.44,.17);pad(5,.56,.63,cup,0,3.19,1.43);pad(2,.37,.52,cup,0,-3.12,1.58)}
}
spots.splice(2,1)
const legacyB=new T.Group();legacyB.visible=false;scene.add(legacyB)
for(const p of hesap(window.plan)){
 const nodeB=rehearsal?.noktalar.find(n=>n.id===p.id);if(nodeB)Object.assign(p,{a:nodeB.x,b:nodeB.y,z:nodeB.z})
 const {side,net,a,b,z,type}=p,twin=['L0','L1','L2'].includes(net),second=['SP','MSP','HSP'].includes(net)
 
 pins.push(p)
 qaTag="E:"+p.id; if(!rehearsal&&side&&!second)fitting(a,b,z,side,type==='Priz',net==='BA'||net==='BL',twin,rehearsal?legacyB:['KHV','ADA','TEZ','BA','ROB','BUZ','FR','OC','DAV','BM'].includes(net)?furn:electrics);qaTag=''
}
import {build as buildE2} from './prova_e2.js'
for(let n of rehearsal.noktalar.filter(n=>n.son&&n.durum!=='kalktı')){
 const [X,Y]=n.son,l=Math.min(n.x,X),r=Math.max(n.x,X),t=Math.min(n.y,Y),b=Math.max(n.y,Y)
 box([l-2,r+2,t-2,b+2,256,258],wall,false,0,roof)
 box([l-.6,r+.6,t-.6,b+.6,258,262],wall,false,0,roof)
}
const devicesB=rehearsal&&buildE2(T,RoundedBoxGeometry,P,rehearsal,electrics,keysB)
const ui=document.createElement('div');ui.innerHTML=`<style>
#tools{position:fixed;top:22px;left:50%;transform:translateX(-50%);background:#243125ef;display:flex;border-radius:4px;white-space:nowrap}#tools button,#grid button{height:40px;padding:0 14px;font-size:13px}#tools button.active,#grid button.active{background:#e8c88b;color:#302715}#grid{position:fixed;top:79px;left:20px;width:305px;max-height:calc(100dvh - 170px);overflow:auto;touch-action:pan-y;background:#172820f5;padding:13px;color:#faf4e5;border-radius:4px}#grid *{touch-action:pan-y}#grid select{padding:8px;font:inherit;width:100%;background:#fff9ed;color:#233127}#grid button{display:block;text-align:left;width:100%;border:0;border-bottom:1px solid #ffffff26;height:auto;padding:8px 3px}#grid .active small{color:#4b401f}#grid em{float:right;font:12px monospace}#grid p{font-size:12px;line-height:1.45;color:#e1cdab}#wires{position:fixed;inset:0;pointer-events:none;width:100%;height:100%}#wires g{pointer-events:auto;cursor:pointer}body.power header,body.power #info,body.power #stick{display:none}
@media(max-width:800px){#tools{top:155px;left:12px;transform:none;flex-wrap:wrap;max-width:calc(100vw - 24px)}#tools button{font-size:12px;padding:0 9px}body.top #tools,body.power #tools{top:10px}body.top header{display:none}#grid{left:8px;top:auto;bottom:78px;max-height:29vh;width:calc(100vw - 16px)}body.power #map{display:none}body.power #v canvas{transform:translateY(-16vh) scale(.83)}body.power #grid{z-index:3}body.power #wires{z-index:1}body.power #tools{z-index:4}}
</style><div id="tools"><button id="el">Devreler</button><button id="fuse">Panoyu aç</button><button id="sink">Ayna ışığı</button></div><aside id="grid" hidden></aside><svg id="wires"></svg>`;document.body.append(ui)
let power=false,chosen=null,filter=-1,measure=false,opened=false,previous=false
const dimmer=document.createElement('aside');dimmer.id='dimmer';document.body.append(dimmer)
document.head.insertAdjacentHTML('beforeend',`<style>
#dimmer{position:fixed;z-index:5;right:14px;bottom:86px;width:224px;background:#243125f7;padding:12px;font-size:13px;color:white}
#dimmer button{display:flex;justify-content:space-between;width:100%;padding:9px 0;border-bottom:1px solid #ffffff32;text-align:left}
#dimmer span{color:#ffce8d}#dimmer small{display:block;margin-top:8px;line-height:1.35}
#tools{flex-wrap:wrap;justify-content:center}#tools button{flex-shrink:0}
@media(max-width:800px){#dimmer{left:8px;bottom:77px;width:calc(100vw - 16px);padding:9px}#dimmer button{display:inline-flex;width:48%;margin-right:2%;padding:6px 4px;font-size:12px}body.power #dimmer{bottom:calc(29dvh + 81px)}}
</style>`)
function switches(open=true){
 dimmer.hidden=!open
 dimmer.innerHTML='<strong>Salon</strong> · D1 giriş yanı<br>'+Object.entries(lights).map(([k,[n,m,ls]])=>'<button data-light="'+k+'" aria-pressed="'+(ls[0].intensity>0)+'">'+n+'<span>'+((ls[0].intensity>0)?'Açık':'Kapalı')+'</span></button>').join('')+'<small>Genel ve spot +110 cm · TV arkası kumandada</small>'
}
switches(false)
dimmer.onclick=e=>{let k=e.target.closest('[data-light]')?.dataset.light;if(!k)return
 let [,m,ls]=lights[k],on=!(ls[0].intensity>0);ls.forEach(l=>l.intensity=on?l.userData.nominal:0)
 m.color.copy(on?warm.color:new T.Color(0x958d81))
 if(k==='SP')spotPower.value=+on
 if(power)selectPin(pins.find(p=>p.net===k&&['Anahtar','Kumanda'].includes(p.type)).id)
 switches();dirty=true}
function list(){
let g=$('#grid');g.hidden=!power
if(!power)return
g.scrollTop=0;g.innerHTML='<select aria-label="Mekân"><option value="-1">Bütün ev · '+pins.length+' nokta</option>'+rooms.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select><p>'+(chosen?rooms[chosen.room]+' · '+chosen.net+' · '+chosen.name+' · '+chosen.wall+' · +'+chosen.z+' cm<br>Kesik çizgi pano beslemesi, düz çizgi kumanda ilişkisi.':'Bir anahtar seçerek devresini izle. Kotlar bitmiş zeminden cm. Yollar taslaktır.')+'</p>'+pins.filter(p=>filter<0||p.room===filter).sort((a,b)=>(b.type==='Anahtar')-(a.type==='Anahtar')).map(p=>'<button data-id="'+p.id+'" class="'+(p.net===chosen?.net?'active':'')+'"><em>+'+p.z+'</em>'+p.id+'　'+p.name+'<br><small>'+p.type+' · '+p.net+'</small></button>').join('')
g.firstChild.value=filter;g.firstChild.onchange=e=>{filter=+e.target.value;chosen=null;list();dirty=true}}
function selectPin(id){chosen=pins.find(p=>p.id===id);if(chosen)filter=chosen.room;list();dirty=true}
$('#grid').onclick=e=>{let b=e.target.closest('[data-id]');if(b)selectPin(b.dataset.id)}
$('#wires').onclick=e=>{let b=e.target.closest('[data-id]');if(b)selectPin(b.dataset.id)}
function toggle(){power=!power;switches(power);document.body.classList.toggle('power',power);$('#el').classList.toggle('active',power);if(power){previous=top;filter=top?-1:idMap[zone(x,y)];chosen=null;view(true)}else view(previous);list();dirty=true}
$('#el').onclick=toggle
const nicheBtn=document.createElement('button');nicheBtn.textContent='Niş ölçüsü';$('#tools').append(nicheBtn);let nicheMode=false
nicheBtn.onclick=()=>{nicheMode=!nicheMode;nicheBtn.classList.toggle('active',nicheMode);dirty=true}

$('#bird').onclick=()=>{if(power){previous=false;toggle()}else view(orbit||!top)}
$('#bird').addEventListener('click',()=>dirty=true)

$('#fuse').onclick=()=>{if(power)toggle();opened=!opened;lid.rotation.y=opened?-1.62:0;$('#fuse').textContent=opened?'Panoyu kapat':'Panoyu aç';jump(367,743,-pi/2,.44);r.shadowMap.needsUpdate=true}
$('#sink').onclick=()=>{vanityLight.intensity=vanityLight.intensity?0:2050;for(let l of vanityBulbs)l.material=vanityLight.intensity?warm:stone;$('#sink').textContent=vanityLight.intensity?'Ayna ışığı':'Aynayı yak';dirty=true}
function overlay(){legend.hidden=true;
let svg=$('#wires');svg.innerHTML='';nicheBtn.hidden=power||top||zone(x,y)!=='banyo'
if(nicheBtn.hidden){nicheMode=false;nicheBtn.classList.remove('active')}
if(!top&&!power&&!nicheMode)return
let project=(a,b,z=0)=>{let v=new T.Vector3(-a,z,-b).project(top?ortho:cam);let f=power&&innerWidth<=800?.83:1;return [(v.x*f+1)*innerWidth/2,(1-v.y*f)*innerHeight/2-(f<1?.16*innerHeight:0),v.z]}
let str='',used=[]
function label(x,y,t,col='#233930',id='',small=false){let w=t.length*(small?6:7)+12,h=small?17:22;str+='<g data-id="'+id+'" transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="3" fill="'+col+'"/><text text-anchor="middle" fill="white" y="4" font-size="'+(small?10:12)+'">'+t+'</text></g>'}
function line(points,color='#ae5623',dashed=false){str+='<polyline points="'+points.map(a=>a.slice(0,2).join(',')).join(' ')+'" stroke="'+color+'" fill="none" stroke-width="2" '+(dashed?'stroke-dasharray="5 3"':'')+'/>'}
if(nicheMode){
let boxes=[[[[311.25,1235,100],[496,1235,100],[496,1235,130],[311.25,1235,130]],'Niş · 184,75 × 30 × 10 · +100']]
for(let [corners,name] of boxes){let pts=corners.map(c=>project(...c));if(pts.some(q=>q[2]>1||q[2]<-1))continue;line([...pts,pts[0]],'#c3722f',true);label((pts[0][0]+pts[2][0])/2,(pts[0][1]+pts[2][1])/2,name,'#823f1c','',true)}
svg.innerHTML=str;return}
if(!power){if(onlyHeat||Object.keys(layers).some(k=>k!=='mob'&&layers[k]))return;let m=(a,b,c,d,t)=>{let A=project(a,b),B=project(c,d);line([A,B]);for(let [x,y] of [A,B])line([[x-(b===d?0:6),y-(b===d?6:0)],[x+(b===d?0:6),y+(b===d?6:0)]])
label((A[0]+B[0])/2,(A[1]+B[1])/2,t,'#834121','',true)}
if(innerWidth>650){label(...project(234,221).slice(0,2),'Ada · 6 kişilik','#253b30','',true);m(67,405,182.5,405,'115,5');m(182.5,275,302.5,275,'120 cm');m(326,293,326,488,'195 cm');line([project(242.5,630),project(242.5,293)],'#91643f',true);m(242.5,seatBox[3],242.5,585+northDelta,((pulled?50:80)+northDelta).toLocaleString('tr')+' net');m(181,93,181,293,'200 cm')}
else label(...project(242,396).slice(0,2),'120 × 195','#834121','',true)
}else{
let data=pins.filter(p=>chosen?p.net===chosen.net:filter<0||p.room===filter)
if(chosen){let [pa,pb]=project(500,743,239.5);label(pa,pb,'Pano +239,5','#28302b','01',true);used.push([pa,pb,75]);for(let p of data){if(p.type==='Kumanda')continue;line(p.path.map(v=>project(...v)),'#b0511d',true)
if(chosen.type==='Anahtar'&&p.type==='Işık')line([[chosen.a,chosen.b,chosen.z],[chosen.a,chosen.b,265],[p.a,chosen.b,265],[p.a,p.b,265],[p.a,p.b,p.z]].map(v=>project(...v)),'#11795b')}}
for(let p of data){if(p.type==='Kumanda')continue;let [u,v,w]=project(p.a,p.b,p.z);if(w>1||w< -1)continue
let c=p.type==='Anahtar'?'#944721':p.type==='Işık'?'#73531d':'#164b40'
let t=filter<0?p.id:innerWidth<800?p.id+' +'+p.z:p.id+' · '+p.name+' +'+p.z
let width=t.length*6+14,xx=u,yy=v,ok=false
for(let j=0;j<140;j++){let dx=([0,1,-1][j%3])*(width+4),dy=Math.ceil(j/6)*20*(j%6<3?-1:1);xx=u+dx;yy=v+dy
if(xx-width/2<(innerWidth>800?330:4)||xx+width/2>innerWidth-4||yy<65||yy>innerHeight-(innerWidth>800?85:innerHeight*.3+80))continue
if(used.every(([a,b,h])=>Math.abs(yy-b)>18||Math.abs(xx-a)>(width+h)/2)){ok=true;break}}
str+='<circle cx="'+u+'" cy="'+v+'" r="3.5" fill="'+c+'"/>'
if(ok){used.push([xx,yy,width]);str+='<path d="M'+u+' '+v+' L'+xx+' '+yy+'" stroke="'+c+'" stroke-width=".8" fill="none"/>';label(xx,yy,t,c,p.id,true)}}
}
svg.innerHTML=str}
const quality=document.createElement('button');quality.id='quality'
$('#tools').append(quality)
function setQuality(){quality.textContent=high?'Yüksek':'Normal';quality.title='Görüntü kalitesi';quality.setAttribute('aria-label','Görüntü kalitesi '+quality.textContent)
r.setPixelRatio(high?Math.min(devicePixelRatio,mobile?3:2):Math.min(devicePixelRatio,1)*.86)
rt.samples=high?Math.min(4,r.capabilities.maxSamples):0;rt.dispose();size();dirty=true}
quality.onclick=()=>{high=!high;setQuality()}
setQuality()
import detay from './ince/detaylar.json'
import notes from './ince/ek.json'
document.body.insertAdjacentHTML('beforeend',`<style>
#tools{z-index:5;flex-wrap:wrap;max-width:calc(100vw - 315px);justify-content:center;width:max-content}#tools button{padding:0 11px}
#spec,#services{position:fixed;z-index:6;right:18px;top:80px;width:min(335px,92vw);max-height:calc(100dvh - 170px);overflow:auto;background:#faf6ed;color:#24362d;box-shadow:0 12px 50px #1b241d38;padding:20px;box-sizing:border-box;line-height:1.5;border-radius:5px}
#spec *,#services *,#services,#spec{touch-action:pan-y}
#spec select,#services select{width:100%;padding:9px;background:transparent;color:inherit;border:1px solid #bbb9a9;font:inherit}
#spec h2,#services h2{font:32px/1.05 SerifY;margin:15px 0}
#spec p,#services p{font-size:13px;margin:10px 0}#spec b{display:block;border-top:1px solid #d7d1c3;padding-top:8px;font-size:12px}
#spec button,#services button{color:inherit;text-align:left;padding:6px 0;font:inherit}
#spec .close,#services .close{float:right;font-size:22px;line-height:16px;padding:0 0 10px 12px}
#services{left:14px;right:auto}#services label{margin-right:7px}#services input{accent-color:#365040}
#services .row{display:block;width:100%;border-bottom:1px solid #dcd5c7;font-size:12px}#services .sel{color:#994423;font-weight:bold}
#services small{display:block;color:#665e50}#services summary{cursor:pointer}
@media(max-width:970px){#tools{top:154px;left:10px;max-width:calc(100vw - 20px);transform:none}#tools button{font-size:12px;padding:0 8px;height:33px}#spec,#services{top:auto;bottom:10px;right:10px;left:10px;width:auto;max-height:50dvh;padding:14px}body.services #services{max-height:37dvh}body.services #tools{top:8px}body.services header,body.services #map{display:none}}
</style><aside id="spec" hidden></aside><aside id="services" hidden></aside>`)
function tool(id,name,fn){let b=document.createElement('button');b.textContent=name;b.id=id;b.onclick=fn;$('#tools').insertBefore(b,$('#fuse'));return b}
function move(id,name,actions){
 let v=0,token=0,dest=0
 let btn=tool(id,name,()=>{let n=++token,t=performance.now(),begin=v;dest=1-dest;btn.classList.toggle('active',!!dest);btn.setAttribute('aria-pressed',!!dest)
 function step(now){if(n!==token)return;let u=Math.min(1,(now-t)/850);v=begin+(dest-begin)*u*u*(3-2*u);for(let fn of actions)fn(v);dirty=true;if(u<1)requestAnimationFrame(step);else r.shadowMap.needsUpdate=true}
 requestAnimationFrame(step)})
}
tool('salonLights','Salon ışıkları',()=>switches(dimmer.hidden))
let serviceOn=false,previousView=false,selected=null,enabled=[true,true,true],searchRoom=''
window.eskiListe=toggleServices;window.maketMob=furn
const svc=tool('tesisat','Tesisat',()=>{if(serviceOn)return toggleServices();keys={};sx=sy=0;if(window.gece)return gece();let s=document.createElement('script');s.src='gece.js';document.head.append(s)})
if(new URLSearchParams(location.search).has('eskiListe'))setTimeout(toggleServices,500)
move('openers','Dolap içi',motion); 
let curtainMode=0,curtainFrame=0,progress9=[0,0]
const pair9=tool('curtain','Perde',()=>setCloth9(2)),single9=tool('sheer','Tül',()=>setCloth9(1))
pair9.title='Tül ve fonu birlikte çek veya aç'
single9.title='Yalnız tülü çek veya aç'
function setCloth9(mode){
 curtainMode=mode===curtainMode?0:mode
 const target=[Number(curtainMode>0),Number(curtainMode===2)],start=progress9.slice(),t=performance.now()
 for(const [i,b] of [single9,pair9].entries()){
  const active=curtainMode===i+1
  b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}
 cancelAnimationFrame(curtainFrame)
 function step(now){
  let u=Math.max(0,Math.min(1,(now-t)/850))
  for(let j=0;j<2;j++)progress9[j]=start[j]+(target[j]-start[j])*u*u*(3-2*u)
  folds.forEach((fn,k)=>{if(start[k%2]!==target[k%2])fn(progress9[k%2])})
  dirty=true
  if(u<1)curtainFrame=requestAnimationFrame(step)
  else r.shadowMap.needsUpdate=true
 }
 curtainFrame=requestAnimationFrame(step)
}
// Tek kareyi örtüşen parçalarda işle. 4K MSAA hedefi ayırma.
const photo=tool('photo4','4K kare al',async()=>{
 const portrait=innerHeight>innerWidth,W=portrait?Math.round(3840*innerWidth/innerHeight):3840,H=portrait?3840:2160
 const camera=view3(),aspect=camera.aspect,dpr=r.getPixelRatio(),was=high,frustum=[ortho.left,ortho.right,ortho.top,ortho.bottom]
 const output=document.createElement('canvas');output.width=W;output.height=H
 const ctx=output.getContext('2d',{alpha:false}),pad=130,tile=portrait?720:960
 photo.disabled=true;photo.textContent='Çiziliyor…'
 try{
  high=true;photoScale=H;r.setPixelRatio(1);rt.samples=Math.min(4,r.capabilities.maxSamples)
  if(top){let h=Math.max(ortho.top,ortho.right*H/W);ortho.top=h;ortho.bottom=-h;ortho.left=-h*W/H;ortho.right=-ortho.left}
  r.setSize(tile+2*pad,tile+2*pad,false)
  for(let j=0;j<H;j+=tile)for(let i=0;i<W;i+=tile){
   camera.setViewOffset(W,H,i-pad,j-pad,tile+2*pad,tile+2*pad)
   shader.uniforms.printUV.value.set((i-pad)/W,1-(j+tile+pad)/H,(tile+pad*2)/W,(tile+pad*2)/H);render();let w=Math.min(W-i,tile),h=Math.min(H-j,tile)
   ctx.drawImage(r.domElement,pad,pad,w,h,i,j,w,h)
  }
 }finally{
  shader.uniforms.printUV.value.set(0,0,1,1);camera.clearViewOffset();if(camera.isPerspectiveCamera)camera.aspect=aspect;[ortho.left,ortho.right,ortho.top,ortho.bottom]=frustum
  camera.updateProjectionMatrix();photoScale=0;high=was;rt.samples=was?Math.min(4,r.capabilities.maxSamples):0
  r.setPixelRatio(dpr);r.setSize(innerWidth,innerHeight);dirty=true;render()
  photo.disabled=false;photo.textContent='4K kare al'
 }
 output.toBlob(blob=>{if(!blob){photo.textContent='Tekrar dene';return}
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Y40-'+(orbit?'distan':top?'kat':zone(x,y))+'-4K.png';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);output.width=output.height=1},'image/png')
})

let seatBtn=tool('seatOut','Tabureyi çek',()=>{
 pulled=!pulled;let d=pulled?30:0;northSeat.position.z=-d;seatBox[2]=467+d;seatBox[3]=505+d
 seatBtn.textContent=pulled?'Tabureyi it':'Tabureyi çek';seatBtn.classList.toggle('active',pulled);r.shadowMap.needsUpdate=dirty=true})
const spec=$('#spec'),service=$('#services'),phases={K:'Kırım',Ş:'Şap',T:'Kaba tesisat',S:'Sıva',F:'Yalıtım ve fayans',M:'Montaj'}
detay.push({id:'L01',oda:'Salon',baslik:'Lambiri',olcu_cm:'Klima yüzü 137 × 256 cm · Berjer yüzü 153 × 256 cm · Kalınlık 2,8 cm',panelde_bilgi_metni:'Dikey damarlı, füme meşe kaplama tavana kadar uzanır. Klima yerinde kalır.',asama:'M',kim:'Marangoz'})
const liningBtn=tool('lambiri','Lambiri',()=>{
 lining.visible=!lining.visible
 skirtG2.visible=!lining.visible
 liningBtn.classList.toggle('active',lining.visible)
 liningBtn.setAttribute('aria-pressed',String(lining.visible))
 if(!lining.visible&&spec.querySelector('select')?.value==='L01')spec.hidden=true
 dirty=r.shadowMap.needsUpdate=true
})
liningBtn.classList.add('active')
liningBtn.setAttribute('aria-pressed','true')
tool('details','Detaylar',()=>{if(!spec.hidden)spec.hidden=true;else showDetail(detay.find(d=>d.oda===rooms[idMap[zone(x,y)]])?.id||'M02')})
const overrides={M12:'Y293–488 · X242,5 · kuzeyde park 88,5 cm, 30 cm çekince 58,5 cm',M13:'Merkez X242,5 Y390,5 · iki yüz +70 cm',C01:'40 × 27 × 62,6 cm örnek gövde · mevcut baca açık, yeni delik yok',B04:'184,75 × 30 × 10 cm · +100'}
const cards={
 M03:'SCH-P34100 · spiral duş, şelale ve bardak yıkayıcı.',
 M06:'Bosch SMV4IMX62T · 598 × 815 × 550 mm.',
 M10:'Haier HSR5918DNMP · 908 × 1775 × 647 mm.',
 M11:'Bosch HBF514BS1T · 594 × 595 × 548 mm. PCP6A5I90 · 582 × 45 × 520 mm. DFT63CA21T · 600 × 175 × 280 mm.',
 S03:'Samsung Q60D 65″ · 1450,9 × 831,4 × 25,7 mm.',
 C03:'Bosch WGK244Z0TR · 598 × 845 × 590 mm. WTH22200TR · 598 × 842 × 613 mm. Ara kit uyumu kontrol edilmeli.',
 C05:'Robot süpürge · Ø35 cm · hesap yüksekliği 10 cm.',C06:'Dyson V15 Detect · 250 × 1205 × 266 mm.',
 B06:'Geberit Sigma01 · 246 × 164 × 13 mm.',B07:'VitrA Sento · 365 mm en, 540 mm derinlik.'
}
function showDetail(id){
 switches(false);if(serviceOn)toggleServices();if(power)toggle()
 let d=detay.find(i=>i.id===id);if(!d)return
 let txt=(cards[id]?'<strong>Ölçü referansı</strong> · '+cards[id]+'<br><br>':'')+d.panelde_bilgi_metni
 if(id==='M12')txt=txt.replace('301–496','293–488').replace('89 ve tabureyle 72','105,5 ve tabureyle 88,5')
 

 spec.hidden=false;spec.innerHTML='<button class="close" aria-label="Kapat">×</button><small>'+d.oda+'　/　'+id+'</small><h2>'+d.baslik+'</h2><b>Ölçü</b>'+(overrides[id]||d.olcu_cm)+'<p>'+txt+'</p><b>Aşama</b><p>'+d.asama.split(' ').map(k=>phases[k]).join(' → ')+'</p><b>Usta</b><p>'+d.kim+'</p><select aria-label="Detay seç">'+detay.map(o=>'<option value="'+o.id+'">'+o.id+' · '+o.baslik+'</option>').join('')+'</select>'
 spec.querySelector('select').value=id;spec.querySelector('select').onchange=e=>showDetail(e.target.value);spec.querySelector('button').onclick=()=>spec.hidden=true;spec.scrollTop=0
}
let startPick
r.domElement.addEventListener('pointerdown',e=>startPick=[e.clientX,e.clientY])
const targets=[
['C03',70,130,797,808,52,155],['S02',0,8,210,646,176,240],['S02',65,128,0,20,0,256],['S02',0,9,911,1032,179,240],['S02',106,226,1226,1235,177,240],['S06',384,403,525,529,105,115],['G03',155,218,695,732,20,88],['H03',307,510,540,556,1,220],['H03',290,314,635,810,210,220],['B13',310,497.5,1220,1234,0,101],
['M03',12,38,330,347,92,131],['M02',12,62,274,375,65,94],['M01',6,68,212,(620+northDelta),85,88.5],['M05',8,110,239,276,9,84],['M04',8,66,276,386,10,68],['M06',7,69,386,446,9,86],['M08',8,108,446,495,9,85],['M07',7,115,(620+northDelta),(679+northDelta),8,86],['M09',0,34,374,493,146,269],['M10',115,290,(585+northDelta),(679+northDelta),0,269],['M11',7,68,496,557,10,162],['M13',212,275,323,458,0,89],['M12',182,303,293,488,90,94],['M14',0,54,111.1,212.2,0,269],['M15',0,31,383,493,90,146],
['B02',404,497.5,1180,1208,214,223],['B03',309,497.5,1150,1235,-3,1],['B04',311.25,496,1234.9,1245.1,99.9,130.1],['B05',478.5,498.5,1151,1216,32,166],['B06',300.5,316,1052,1111,54,117],['B07',315.5,369.5,1063,1099,8,48],['B06',309,330,1052,1110,118,269],['B10',470,491,1072+lavY,1096+lavY,99,109],['B09',448,498,1045+lavY,1116+lavY,27,88],['B11',471,498,1045+lavY,1116+lavY,124,206],['B12',b12Left,498+bathX,963+bathY,1034+bathY,0,269],['B12',486,499,1128,1148,80,147],
['C01',0,31,701,741,115,190],['C03',7,130,747,807,17,181],['C04',0,8,746,791,-1.2,2],['C05',230,291,697,734,0,91],['C06',75,100,697,723,16,142],['C07',311,315,636,722,0,207],['S04',383.5,493.5,153,180,211,245],['S01',510,766,164,186,1,263],['S02',839,859,214,482.5,0,260],['S03',587,735,515,528,78,165],['S03',560,760,488,528,18,43],['H01',497,507,714,772,221.5,257.5],['E02',515,855,1153,1235,0,269],['E01',559,830,834,912,50,189],['J01',100,190,824,850,211,245],['J01',232,292,1034.08,1235,0,269],['A01',715,860,-47,134,0,96],['B01',372,497.5,1149,1150,0,208]]
r.domElement.addEventListener('pointerup',e=>{
 if(top||power||!startPick||Math.hypot(e.clientX-startPick[0],e.clientY-startPick[1])>5)return
 let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
 let hits=ray.intersectObjects(scene.children.filter(o=>o.visible&&o!==outside&&o!==cuts),true)
 for(let hit of hits){
 let {x:a,y:h,z:b}=hit.point;a=-a;b=-b
 if(hit.object.material===screenMat&&!e.shiftKey)return showDetail('B01')
 for(let o=hit.object;o;o=o.parent)if(o.userData.detail)return showDetail(o.userData.detail)
 if(hit.object.material===voile||hit.object.material===drape)return showDetail(a>800||b<100?'S02':'S01')
 let k=targets.find(([,l,u,c,d,f,g])=>a>=l-.1&&a<=u+.1&&b>=c-.1&&b<=d+.1&&h>=f-.1&&h<=g+.1)
 if(k)return showDetail(k[0])
 if(h<7.6&&h>0)return showDetail('G01')
 if(h>=244)return showDetail(zone(x,y)==='hol'?'H02':'S05')
 if(!hit.object.material.transparent)break
 }
 if(hits[0]?.object.material===screenMat)showDetail('B01');else spec.hidden=true
})
const kinds=['Su','Gider','Elektrik'],colors=['#136986','#92512d','#876612'],tesis=[]
function points(k,i,desc,...arr){for(let [a,b,z] of arr)tesis.push({k,i,desc,a,b,z})}
points(0,19,'Ana vana seçenekleri',[309,1064,55],[309,1020,55],[186,(697+laundryY),55])
points(0,20,'Güneş',[309,1072,175]);points(0,21,'Termosifon rezervi',[64,(697+laundryY),150],[88,(697+laundryY),150])
points(1,21,'Emniyet tahliyesi',[52,(697+laundryY),62])
points(0,22,'Kombi rezervi',[0,721,100]);points(1,22,'Yoğuşma',[0,738,48])
points(0,23,'Makine vanası',[4,718+laundryY,65]);points(1,23,'Yıkama / kurutma',[4,725+laundryY,45])
points(1,24,'Çizgi süzgeç',[3,768.5,-.5]);points(0,24,'Robot • boş yer',[235,(697+laundryY),40]);points(1,24,'Robot • boş yer',[235,(697+laundryY),25])
points(0,25,'Evye / makine / filtre',[7,346,52],[7,330,52],[7,358,52],[7,318,52])
points(1,25,'Evye ve sifon',[7,338,47],[7,358,57]);points(1,26,'PM_D • üst dirseği ölç, Y705 veya 728',[8,728,null])
points(0,27,'Buzdolabı rezervi',[141,(679+northDelta),40])
points(0,28,'Duş',[497.5,1166,110],[497.5,1185,90],[497.5,1194,220])
points(1,29,'Çizgi kanal',[392.5,1219.5,-1.39]);points(1,29,'PM_K • üst dirseği ölç, X484,5 veya 494,5',[484.5,1228,null])
points(1,30,'WC',[315.5,1081,22]);points(0,30,'Rezervuar / taharet',[315.5,1081,105],[315.5,1057,65])
points(0,31,'Lavabo',[488,1080+lavY,103]);points(1,31,'Lavabo',[488,1080+lavY,52])
points(0,33,'Kaçak algısı',[25,333,0],[69,765,0],[184,705,0],[476,1080+lavY,0])
points(0,34,'Balkon • beklemede',[738,134,60])
points(1,38,'Salon klima',[406,153,207]);points(1,39,'Çocuk klima',[106,(824+childY),212],[0,870,208]);points(1,40,'Ebeveyn klima',[740,834,212],[860,867,208])
let idx=[['76'],['73','74'],['75'],['71','72','122'],['58','69','70'],[...Array.from({length:6},(_,i)=>String(i+59)),'78','79'],['77'],['92','93'],['88','89','90','91','07'],[],['85'],['83','84','86','87','121'],['82','50','51','52'],[],['80','81'],['53','54','55','56','118'],['57','95','108'],[],['109','110','111']]
idx[notes.findIndex(note=>note[0].startsWith('J01 · 119'))]=['119','120']
for(let p of pins){if(p.type==='Kumanda')continue;let i=lights[p.net]&&p.type==='Anahtar'?12:idx.findIndex(ids=>ids?.includes(p.id));points(2,i,p.id+' '+p.name+(notes[i]?.[0].includes('ÇAKIŞMA')?' • çakışma':''),[p.a,p.b,p.z])}
for(let [n,i,...q] of [['Ada merkezi',4,[242.5,390.5,0]],['Ayna',8,[(498+bathX),1080+lavY,183]],['Fan',9,[353,1235,218],[410,946,200]],['TS',10,[148,(807+machineY),150]],['Gece',14,[405,880,269]],['Data / güç',15,[660,527,31],[680,527,31],[680,527,119]],['Kaçak',17,[220,697,130]]])points(2,i,n+' • aday',...q)
function toggleServices(){if(media)mediaView()
 if(power)toggle();switches(false);serviceOn=!serviceOn;spec.hidden=true;service.hidden=!serviceOn;svc.classList.toggle('active',serviceOn);document.body.classList.toggle('services',serviceOn)
 if(serviceOn){previousView=top;view(true);selected=null;showList()}else {acReset();view(previousView)}
}
map.addEventListener('pointerdown',()=>{if(serviceOn)toggleServices()},true);$('#el').onclick=()=>{if(serviceOn)toggleServices();spec.hidden=true;toggle()}
$('#bird').addEventListener('click',e=>{if(serviceOn){e.stopImmediatePropagation();toggleServices()}},true)
$('#fuse').addEventListener('click',()=>{if(serviceOn)toggleServices()},true)
function showList(){
 let p=tesis[selected],note=p&&notes[p.i]
 service.innerHTML='<button class="close">×</button><h2>Tesisat</h2>'+kinds.map((k,i)=>'<label><input type="checkbox" '+(enabled[i]?'checked':'')+'>'+k+'</label>').join('')+'<p>XYZ · cm　/　Adaylar saha teyidi bekliyor.</p>'+(p?'<b>'+p.desc+' · '+[p.a,p.b,p.z??'?'].join(' / ')+'</b><p>'+(note?note.join(' · ').replaceAll('**','').replace('270/420','270/412').replace('Y393','Y385').replace('260/420','260/412').replace('Y450 +60','Y442 +60'):'Elektrik menüsünden devreyi izleyin.')+'</p>':'')+'<details><summary>Hava, baca ve gaz notları</summary>'+notes.slice(35).map(a=>'<p>'+a.join(' · ')+'</p>').join('')+'</details>'+tesis.map((p,i)=>enabled[p.k]?'<button class="row '+(i===selected?'sel':'')+'" data-row="'+i+'">'+p.desc+'<small>'+kinds[p.k]+'　'+[p.a,p.b,p.z??'?'].join(' / ')+'</small></button>':'').join('')
 service.querySelector('.close').onclick=toggleServices;service.querySelectorAll('input').forEach((el,i)=>el.onchange=()=>{enabled[i]=el.checked;selected=null;showList()})
 service.querySelectorAll('.row').forEach(b=>b.onclick=()=>{if(activeAC)acReset();selected=+b.dataset.row;showList()});acMenu();let tvBtn=document.createElement("button");tvBtn.textContent="TV · duvar kesiti ve prizler ↗";tvBtn.style="display:block;font-weight:bold;color:#83512d";tvBtn.onclick=mediaView;service.querySelector("h2").after(tvBtn);service.scrollTop=0;dirty=true
}
function drawServices(){
 let svg=$('#wires'),out=''
 for(let [i,p] of tesis.entries()){if(activeAC||!enabled[p.k])continue
 let v=v3([p.a,p.b,p.z||0]).project(ortho),u=(1+v.x)*innerWidth/2,w=(1-v.y)*innerHeight/2
 out+='<g data-pt="'+i+'"><circle cx="'+u+'" cy="'+w+'" r="4.6" stroke="white" fill="'+colors[p.k]+'"><title>'+p.desc+'</title></circle></g>'}
 if(selected!=null){let p=tesis[selected],v=v3([p.a,p.b,0]).project(ortho),u=(1+v.x)*innerWidth/2,w=(1-v.y)*innerHeight/2;out+='<circle cx="'+u+'" cy="'+w+'" r="12" stroke="#ab421a" stroke-width="3" fill="none"/>'}
 svg.innerHTML=(activeAC?'':out)+acSvg()+(!activeAC&&enabled[2]?tvTag():'')
}
$('#wires').addEventListener('click',e=>{let g=e.target.closest('[data-pt]');if(g){selected=+g.dataset.pt;showList()}})
// Dar ekranda katın tamamını kontrol listesinin üstünde tut.
document.head.insertAdjacentHTML('beforeend',`<style>
#services label{white-space:nowrap;display:inline-flex;align-items:center;gap:3px;font-size:13px}#services input{width:16px;height:16px;margin:3px;flex:none}
@media(max-width:970px){
body.services #v canvas,body.services #wires{transform:translateY(-15dvh) scale(.8);transform-origin:center}
body.services #services{max-height:35dvh}body.services #stick,body.services nav,body.services #info{display:none}
}
</style>`)

import hvac from './ince/klima.json'
let activeAC=null,copperOn=true
const cableColors=['#ed7528','#1673c8','#ffda37']
function acFocus(){
 if(!activeAC)return
 const [a,b]=activeAC.route[0],[c,d]=activeAC.stand,ratio=innerWidth/innerHeight
 const half=Math.max(240,192/ratio),shift=innerWidth>970?165*half*2/innerHeight:0
 ortho.zoom=ortho.top/half
 ortho.position.set(-(a+c)/2-shift,2050,-(b+d)/2);ortho.updateMatrixWorld();ortho.updateProjectionMatrix();dirty=true
}
function setAC(a){
 activeAC=a;selected=null;ortho.zoom=1;size();if(a)acFocus()
 showList();dirty=true
}
function acReset(){activeAC=null;ortho.zoom=1;size();dirty=true}
function acMenu(){
 let a=activeAC,c=document.createElement('div');c.className='acMenu'
 c.innerHTML='<div class="acLegend">'+['Bakır','Gider','Elektrik'].map((s,i)=>'<span><i style="background:'+cableColors[i]+'"></i>'+s+'</span>').join('')+'</div><div class="acTabs">'+hvac.map(o=>'<button data-ac="'+o.code+'" class="'+(a===o?'chosen':'')+'">'+o.room+'</button>').join('')+'</div>'
 if(a)c.innerHTML+='<section><button id="allAC">← Tüm kat</button><h3>'+a.code+' · '+a.room+'</h3><small>ÖN TESİSAT　/　ADAY · XYZ cm</small><p><strong>Kırımdan önce klimacıyla</strong> kotları, alıcıyı ve ürün şablonunu doğrulayın.</p><b>İç kutu · '+a.wall+'</b>　'+a.box.join('/')+'<p>Yalıtımlı bakır çifti, sinyal ve gider. İki uç kör tapalı ve '+a.code+' etiketli.</p><b>Bakır · '+a.size+' BTU/h</b><p>'+a.diam+' öneri · '+a.via+'<br>'+a.length+' m çıkışa · yaklaşık '+a.full+' m konsola</p><b>Dış cephe · '+a.out+'</b><p>Çıkış　'+a.exit.join('/')+'<br>Konsol　'+(a.code==='K01'?'G1 ':'')+a.stand.join('/')+'<br>Buat　'+a.junction.join('/')+'</p><b>Yoğuşma · en az %1</b><p>'+a.drain.map(q=>q.join('/')).join(' → ')+'<br>Ayrı iniş, hava aralıklı sifonlu alıcı ve pis su adayı. Kot teyidi ve su testi gerekli.</p><b>'+a.net+' · '+a.pin+' sabit kutu</b><p>'+a.feed.join('/')+' · Ayrı sigorta, priz yok. Besleme yönü modele bağlı.</p><p>'+a.caution+'</p></section>'
 service.querySelector('h2').after(c)
 c.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>setAC(hvac.find(o=>o.code===b.dataset.ac)))
 if(a)c.querySelector('#allAC').onclick=()=>setAC(null)
 let l=document.createElement('label');l.innerHTML='<input id="cuOn" type="checkbox">Bakır'
 let cb=l.firstChild;cb.checked=copperOn;cb.onchange=()=>{copperOn=cb.checked;dirty=true}
 service.querySelector('label:last-of-type').after(l)
}
function acSvg(){
 let str='',focus=!!activeAC
 const pt=([x,y])=>{let p=v3([x,y,0]).project(ortho);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]}
 for(let a of activeAC?[activeAC]:hvac){
 let sign=a.code==='K02'?-1:1,[u,v]=pt(a.stand),[X,Y]=pt(a.exit),[j,k]=pt(a.junction),[h,l]=pt(a.box)
 let south=a.code==='K01',dx=south?0:sign*(focus?40:17),dy=south?(focus?38:14):0,s=focus?1:.72
 let route=a.route.map(pt),powerRoute=[pt(a.feed),...route,[j,k],[j+dx,k+dy],[u+dx,v+dy]]
 let path=(pts,i)=>{let coords=pts.map(p=>p.join(',')).join(' ');return '<polyline points="'+coords+'" stroke="#222e30" stroke-width="6" fill="none"/><polyline points="'+coords+'" stroke="'+cableColors[i]+'" stroke-width="3.7" fill="none"/>'}
 str+='<g data-ac="'+a.code+'" stroke-linejoin="round" stroke-linecap="round"><title>'+a.code+' · '+a.room+'</title>'
 if(!serviceOn||copperOn)str+=path([...route,[u,Y],[u,v],[u+dx,v+dy]],0)
 if(!serviceOn||enabled[1])str+=path(a.drain.map(pt).map(([x,y])=>[x+7,y+7]),1)
 if(!serviceOn||enabled[2])str+=path(powerRoute.map(([x,y])=>[x-6,y-6]),2)+'<rect x="'+(j-12)+'" y="'+(k-12)+'" width="12" height="12" rx="2" fill="#ffda37" stroke="#223830"/>'
 str+='<circle cx="'+X+'" cy="'+Y+'" r="6" fill="white" stroke="#324338" stroke-width="3"/><rect x="'+(h-8)+'" y="'+(l-8)+'" width="16" height="16" rx="2" fill="#263c34" stroke="white" stroke-width="2"/>'
 str+='<g transform="translate('+(u+dx)+' '+(v+dy)+') rotate('+(south?90:0)+') scale('+s+')"><rect x="-15" y="-27" width="30" height="54" rx="4" fill="#fffaf0" stroke="#304638" stroke-width="2"/><circle cy="-8" r="10" fill="#59736e"/><path d="M-6 -8 H6 M0 -14 V-2 M-9 11 H9 M-9 16 H9" stroke="#b8c7bf" stroke-width="2"/></g>'
 function tag(x,y,t){let w=14+t.length*6.55;x=Math.max(w/2+3,Math.min(innerWidth-w/2-3,x));return '<g transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-11" width="'+w+'" height="22" rx="3" fill="#203b32"/><text text-anchor="middle" y="4" fill="white" font-size="12">'+t+'</text></g>'}
 str+=tag(u+dx+(focus&&innerWidth>700?sign*85:0),v+dy+(focus?(innerWidth>700?0:-44):34),a.code+(focus?' · Dış ünite':''))
 if(focus){str+=tag(h,l-32,'İç kutu +225')+tag(X,Y+(a.code==='K01'?-32:34),a.out+' çıkış')+tag(j+(south?35:-sign*34),k-16,'Buat')}
 str+='</g>'}
 return str
}
$('#wires').addEventListener('click',e=>{let t=e.target.closest('[data-ac]');if(t){if(!serviceOn)toggleServices();setAC(hvac.find(a=>a.code===t.dataset.ac))}})
document.head.insertAdjacentHTML('beforeend',`<style>
.acMenu{font-size:13px}.acLegend,.acTabs{display:flex;gap:7px;margin:8px 0}.acLegend{justify-content:space-between;background:#24382f;color:white;padding:8px;font-size:12px}.acLegend i{vertical-align:middle;display:inline-block;width:16px;height:4px;margin-right:5px}
#services .acTabs button{flex:1;border:1px solid #b2bda9;text-align:center;border-radius:3px}#services .acTabs .chosen{background:#354e40;color:white}
#services section{margin-bottom:12px;padding-bottom:5px;border-bottom:1px solid #999c8e}#services h3{font:27px SerifY;margin:0 0 3px}#services #allAC{float:right;color:#775334}#services section p{line-height:1.35;margin:6px 0 10px}#services>.close{position:sticky;top:0;background:#faf6ed}
</style>`)

document.head.insertAdjacentHTML('beforeend', `<style>
body.multiplan.top:not(.services):not(.power) nav{left:auto;right:14px;transform:none;width:auto}
body.multiplan.top:not(.services):not(.power) nav>*:not(#bird){display:none}
body.multiplan.top:not(.services):not(.power) #bird{margin:0}
body.multiplan.top:not(.services) #tools{width:max-content}
@media(max-width:700px){body:not(.top):not(.medya) #tools{top:8px;left:8px;width:calc(100vw - 16px);max-width:100vw}
body:not(.top):not(.medya) #map{top:auto;bottom:86px;width:90px;height:121px}
body:not(.top):not(.medya) header{top:172px;pointer-events:none}
body:not(.top):not(.medya) #tools button,body:not(.top) #tabs a{padding:0 5px;font-size:11.5px}
body:not(.top) #tabs a{display:none}
body:not(.top) header small{display:none}
body:not(.top):not(.medya) #tools button{padding:0 4px}
body:not(.top):not(.medya) header{top:132px}
body:not(.top) #room{font-size:20px}
body:not(.top) #dimmer{bottom:auto;top:225px}}
#dimmer[hidden]{display:none}
body.multiplan.top:not(.services) #key{max-width:calc(100% - 148px);bottom:15px}
@media(max-width:1050px){body.multiplan.top:not(.services) #tools{width:calc(100vw - 20px)}
body.multiplan.top:not(.services) header{display:none}body.multiplan.top #tabs button{padding:0 2px;font-size:11px}body.multiplan.top #key{bottom:9px}}
</style>`)
function fitLayers(){
 let multi=Object.keys(layers).some(k=>k!=='mob'&&layers[k])
 document.body.classList.toggle('multiplan',multi&&!onlyHeat)
 if(!onlyHeat&&multi&&top&&!power&&!serviceOn){
 let h=Math.max(837,570*innerHeight/innerWidth),margin=$('#tools').getBoundingClientRect().bottom+12
 h=Math.max(h,710*innerHeight/(Math.max(220,innerHeight-margin-(innerWidth<1050?80:15))))
 ortho.zoom=ortho.top/h;ortho.position.set(-430,2050,-(570+(margin-(innerWidth<1050?80:15))*h/innerHeight));ortho.updateProjectionMatrix();dirty=true
 }}

const onlyHeat=new URLSearchParams(location.search).has('kalorifer')
const layers={mob:true,elektrik:false,su:false,isi:false,klima:false}
const names=['Eşyalar','Elektrik','Su / Gider','Isıtma','Klima']
let selectedRad=-1
document.head.insertAdjacentHTML('beforeend',`<style>
#tools{max-width:calc(100vw - 370px);top:14px}#tools button{height:33px;padding:0 10px}
#tabs{display:flex;width:100%;justify-content:center;border-bottom:1px solid #faf6e736}
#tabs button,#tabs a{font:600 13px Y;color:white;line-height:34px;height:34px}
#tabs button.active{color:#233c31;background:#f1d095}
#tabs a{padding:0 10px;color:#ffdfad;text-decoration:none}
#heatPanel{position:fixed;right:18px;top:94px;max-height:calc(100dvh - 105px);overflow:auto;width:284px;background:#fffaf2;color:#203c32;padding:17px;box-shadow:0 9px 28px #33281820;z-index:6}
#heatPanel,#heatPanel *{touch-action:pan-y}
#heatPanel h2{font:36px SerifY;margin:0}
#heatPanel small{color:#795532}#heatPanel button{color:inherit;display:block;width:100%;text-align:left;padding:8px 4px;border-bottom:1px solid #ccc5b8;font:14px Y}
#heatPanel b{float:right}#heatPanel button.active{background:#ecdec6}
#heatPanel p{font:13px/1.4 Y}body.heatOnly #tools,body.heatOnly nav,body.heatOnly header,body.heatOnly #stick,body.heatOnly #info{display:none}
body.heatOnly #heatPanel{top:18px;max-height:calc(100dvh - 36px)}
#key{position:fixed;left:18px;bottom:19px;font:13px Y;background:#fffaf2;color:#2c392f;padding:10px 13px;pointer-events:none}
@media(max-width:1050px){#tools{max-width:calc(100vw - 20px);left:10px;top:151px;transform:none}body.top #tools{top:6px}
#tabs{flex-wrap:wrap}#tabs button,#tabs a,#tools button{font-size:12px;padding:0 6px;height:29px;line-height:29px}
#heatPanel,body.heatOnly #heatPanel{top:auto;left:8px;bottom:7px;max-height:31dvh;width:calc(100% - 16px);padding:10px}#key{bottom:75px;font-size:11px;left:8px}
body.heatOnly #key{top:5px;bottom:auto}}
</style>`)
const tabs=document.createElement('div');tabs.id='tabs';$('#tools').prepend(tabs)
document.body.insertAdjacentHTML('beforeend','<aside hidden id="heatPanel"></aside><div hidden id="key"></div>')
const hp=$('#heatPanel'),legend=$('#key')
function syncLayers(){
 let was=furn.visible;furn.visible=layers.mob;if(!was&&layers.mob&&!free(x,y))jump(x,y,yaw,pitch);air.visible=layers.klima||layers.mob;electrics.visible=layers.elektrik||layers.mob
 heat.visible=!under&&(layers.isi||layers.mob);radiant.visible=under&&layers.isi;manifold.visible=layers.isi&&top;plantRoom.visible=layers.mob||layers.isi||layers.su
 branches.forEach(g=>g.visible=true)
 for(let k in layers){let b=$('#ly_'+k);b.classList.toggle('active',layers[k]);b.setAttribute('aria-pressed',layers[k])}
 dirty=r.shadowMap.needsUpdate=true
}
function stoolMeasure(){
 let point=[293.5,528],min=1e5,nearest
 northSeat.updateWorldMatrix(true,true)
 northSeat.traverse(o=>{if(!o.isMesh)return
 let p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 let A=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
 let B=new T.Vector3().fromBufferAttribute(p,i%3===2?i-2:i+1).applyMatrix4(o.matrixWorld)
 let u=-A.x,v=-A.z,dx=A.x-B.x,dy=A.z-B.z
 let t=Math.min(1,Math.max(0,((point[0]-u)*dx+(point[1]-v)*dy)/(dx*dx+dy*dy||1)))
 let x=u+dx*t,y=v+dy*t,d=Math.hypot(point[0]-x,point[1]-y)
 if(d<min){min=d;nearest=[x,y]}
 }})
 return {min,nearest}
}
function focusPlan(a,b,h){view(true);size();ortho.position.set(-a,2050,-b);ortho.zoom=ortho.top/h;ortho.updateProjectionMatrix();dirty=true}
function resetPlan(){ortho.zoom=1;size();selectedRad=-1}
function heatView(i){
 selectedRad=i
 if(!radiators[i])selectedRad=i=-1;let d=radiators[i],wide=innerWidth>1050,h=d?Math.max(145,154*innerHeight/innerWidth):Math.max(775,530*innerHeight/innerWidth)
 if(!wide)h*=1.49
 focusPlan((d?d[2]:430)-(wide?146*h*2/innerHeight:0),(d?d[3]:590)-(wide?0:h*.285),h)
 hp.innerHTML='<h2>Kalorifer</h2><small>9 kol · güç hesabı yenilenmeli</small><button id="allRad">↖ Tüm kat</button>'+radiators.map(([id,n,a,b,s,w,h,W,t,r],j)=>'<button data-r="'+j+'" class="'+(j===i?'active':'')+'"><b>'+ (W==='—'?'Teyit':W+' W')+'</b>'+id+'　'+n+'<br><small>'+w+' × '+h+' cm · '+(t==='Sulu'?t:'Tip '+t)+(r.startsWith('DUR')?' · Çakışma':r.startsWith('TEYİT')?' · Teyit':'')+'</small></button>').join('')+'<p>'+(d?d[1]+' · '+d[9]:'Turuncu işaretler saha teyidi gerektirir. Güçler oda yükü payıdır.')+'</p><a href="./">Eve dön</a>'
 $('#allRad').onclick=()=>heatView(-1)
 hp.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>{heatView(+e.dataset.r);if(!wide)hp.scrollTop=hp.scrollHeight})
}
$('#bird').addEventListener('click',()=>{if(top)fitLayers()})

function openHeat(){document.body.classList.add('heatOnly');layers.mob=false;layers.isi=true;hp.hidden=false;syncLayers();heatView(+(new URLSearchParams(location.search).get('petek')??-1))}
Object.keys(layers).forEach((k,i)=>{
 let b=document.createElement('button');b.id='ly_'+k;b.textContent=names[i];tabs.append(b)
 b.onclick=()=>{
 if(power)toggle();if(serviceOn)toggleServices();spec.hidden=true
 if(k==='mob'){
 render();let c=document.createElement('canvas');c.width=r.domElement.width;c.height=r.domElement.height;c.getContext('2d').drawImage(r.domElement,0,0)
 c.style='position:fixed;inset:0;width:100%;height:100%;pointer-events:none';$('#v').append(c)
 c.animate([{opacity:1},{opacity:0}],380).onfinish=()=>c.remove()
 }else {resetPlan();if(!layers[k])view(true)}
 layers[k]=!layers[k];switches(layers.elektrik);syncLayers();fitLayers()
 }}
)
tabs.insertAdjacentHTML('beforeend','<a target="_blank" rel="noopener" href="?kalorifer=1">Petek listesi ↗</a>')
tabs.insertAdjacentHTML('beforeend','<button id="under" aria-pressed="false" aria-label="Kalorifer ↔ Yerden ısıtma">↔ Yerden ısıtma</button>')
const modeButton=$('#under')
modeButton.onclick=()=>{
 under=!under
 modeButton.classList.toggle('active',under)
 modeButton.setAttribute('aria-pressed',String(under))
 modeButton.textContent=under?'Yerden ısıtma ✓':'↔ Yerden ısıtma'
 tabs.querySelector('a').hidden=under
 if(!under&&!layers.isi)legend.hidden=true
 if(power)toggle()
 if(serviceOn)toggleServices()
 if(under&&layers.isi&&!top)view(true)
 if(under&&!layers.isi)$('#ly_isi').click()
 syncLayers();fitLayers()
}
if(under){modeButton.classList.add('active');modeButton.setAttribute('aria-pressed','true');modeButton.textContent='Yerden ısıtma ✓';tabs.querySelector('a').hidden=true}
syncLayers()
function drawLayers(){
 let str='',key=[]
 let pt=([a,b])=>{let p=v3([a,b,0]).project(ortho);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]}
 if(!Object.entries(layers).some(([k,v])=>k!=='mob'&&v)){legend.hidden=true;return}
 for(let p of tesis)if(!(under&&p.i===32)&&(p.k===2?layers.elektrik:layers.su)){
 let [x,y]=pt([p.a,p.b]);str+='<g><title>'+p.desc+' · +'+p.z+' cm</title><circle cx="'+x+'" cy="'+y+'" r="4" stroke="white" fill="'+colors[p.k]+'"/></g>'}
 if(layers.elektrik){
 let points=[[300,527],[242.5,527],[242.5,390.5],[210.5,390.5],[276.51,390.5]].map(pt)
 str+='<polyline points="'+points.join(' ')+'" fill="none" stroke="#985021" stroke-width="3"/>'
 for(let [i,[x,y]] of points.entries())if(i>1)str+='<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="'+(i===2?'#1d423a':'#cd6e20')+'" stroke="white"/>'
 for(let [i,a,b,label] of [[0,242.5,390.5,'Ada · 1 hat / 2 priz'],[1,398,528,'D1 · Salon']]){
 let [x,y]=pt([a,b]);str+='<g data-place="'+i+'"><rect x="'+(x-56)+'" y="'+(y-31)+'" width="112" height="21" rx="2" fill="#243125"/><text x="'+x+'" y="'+(y-17)+'" text-anchor="middle" fill="white" font-size="12">'+label+'</text></g>'}
}
if(layers.su)key.push('Su / gider');if(layers.elektrik)key.push('Elektrik')
 if(layers.klima){str+=acSvg();key.push('Klima')}
 if(layers.isi){
 key.push('<b style="color:#ae381c">━ Gidiş</b>　<b style="color:#126388">┄ Dönüş</b>')
 function pair(q){
 for(let j of [0,1])str+='<polyline fill="none" stroke-linejoin="round" stroke="'+(j?'#16618c':'#bf4227')+'" stroke-width="'+(j?2:2.5)+'" '+(j?'stroke-dasharray="5 2"':'')+' points="'+q.map(([x,y])=>pt([x+(j-.5)*4,y+(j-.5)*4]).join(',')).join(' ')+'"/>'}
 pair(under?[[21,718],[21,736],[145,736],[145,805],[190,805]]:[[-8,721],[-8,815],[190,815]])
 function tag(a,b,t,c,i){let [x,y]=pt([a,b]),w=t.length*7+14
 str+='<g data-rad="'+i+'" transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-10" width="'+w+'" height="20" rx="4" fill="'+c+'"/><text text-anchor="middle" fill="white" y="4" font-size="12">'+t+'</text></g>'}
 if(under){
 function routeLine(q,col,width){str+='<polyline stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="'+col+'" stroke-width="'+width+'" points="'+q.map(v=>pt(v).join(',')).join(' ')+'"/>'}
 for(let c of circuits){
 routeLine(c.path,'#b84320',mobile?1.25:1.8)
 routeLine(c.start,'#b84320',1.3);routeLine(c.end,'#146185',1.35)}
 for(let c of circuits){let [x,y]=pt([c.x,c.y]);str+='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="12" font-weight="bold" paint-order="stroke" stroke="#fffaf1" stroke-width="3" fill="#203c32">'+c.name+'</text>'}
 key.push('VARSAYIM · 9 devre · 65 mm şap<br>M mutfak · S salon · ÇM çamaşır')
 }else radiators.forEach(([id,n,a,b,s,w,h,W,t,r,q],i)=>{
 if(selectedRad>=0&&i!==selectedRad)return
 let A=a+(({B:-7,D:7}[s]||0)),B=b+({G:7,K:-7}[s]||0)
 pair(q)
 tag(A+(selectedRad>=0?32:0),B,id,/^(DUR|TEYİT)/.test(r)?'#a14b10':'#193f34',i)})
 if(under){
 for(let [a,b,n,dx,dy] of [[21,718,'Kombi',-8,24],[190,805,'Kollektör',0,-21]]){
 let [x,y]=pt([a,b])
 str+='<path d="M'+x+' '+y+'l'+dx+' '+dy+'" stroke="#1b4134"/><text x="'+(x+dx)+'" y="'+(y+dy+4)+'" text-anchor="middle" font-size="12" paint-order="stroke" stroke="#fffaf1" stroke-width="3" fill="#1b4134">'+n+'</text>'}
 }else{tag(24,718,'Kombi','#293535',-1);tag(190,805,'Kollektör','#293535',-1)}
 }
 $('#wires').innerHTML=str+(layers.elektrik?tvTag():'');legend.innerHTML=key.join('　·　');legend.hidden=false
}
$('#wires').addEventListener('click',e=>{let place=e.target.closest('[data-place]');if(place)return place.dataset.place==='1'?switches():showDetail('M13');let g=e.target.closest('[data-rad]');if(!g)return
 if(onlyHeat)heatView(+g.dataset.rad);else window.open('?kalorifer=1&petek='+g.dataset.rad,'_blank','noopener')})
window.addEventListener('resize',()=>{if(onlyHeat)heatView(selectedRad);else fitLayers()})

let media=false,priorMedia
function mediaView(){
 if(onlyHeat)return
 switches(false);if(serviceOn)toggleServices();if(power)toggle()
 if(!media){
 priorMedia=[x,y,yaw,pitch,top,window.qa.eye];furn.visible=true
 view(false);jump(660,335,0,-.04);window.qa.eye=81
 }else{
 let [a,b,c,d,e,h]=priorMedia;jump(a,b,c,d);view(e);window.qa.eye=h;furn.visible=layers.mob;if(e)fitLayers()
 }
 media=!media;document.body.classList.toggle('medya',media)
 tvFace.visible=tvCover.visible=!media;tvConduits.visible=media;spec.hidden=true
 $('#medya').classList.toggle('active',media);$('#medya').textContent=media?'TV’den dön':'TV tesisatı'
 dirty=r.shadowMap.needsUpdate=true
}
tool('medya','TV tesisatı',mediaView)
document.head.insertAdjacentHTML('beforeend',`<style>
body.medya #tools{width:auto;max-width:95%;top:12px;left:50%;transform:translateX(-50%)}
body.medya #tools>*:not(#medya):not(#details),body.medya header,body.medya #stick,body.medya nav,body.medya #map{display:none}
body.medya #wires{z-index:3}
</style>`)
$('#details').addEventListener('click',e=>{if(media){e.stopImmediatePropagation();if(spec.hidden)showDetail('S03');else spec.hidden=true}},true)
function tvTag(){
 let p=v3([660,527,0]).project(ortho),x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2
 return '<g data-screen="1" transform="translate('+x+' '+y+')"><path d="M-35 0H21" stroke="#693b24" stroke-width="4"/><rect x="-30" y="4" width="60" height="21" fill="#613722" rx="4"/><text y="18" text-anchor="middle" fill="white" font-size="12">TV kesiti</text></g>'
}
$('#wires').addEventListener('click',e=>{if(e.target.closest('[data-screen]'))mediaView()})
$('#bird').addEventListener('click',()=>{if(media)mediaView()},true)

function mediaOverlay(){
 if(top||!media||power||serviceOn)return
 let svg=$('#wires'),str=''
 const pt=(a,z)=>{let p=v3([a,526,z]).project(cam);return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]}
 function line(points,c,w){str+='<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
 function label(a,z,t,c,dx,dy){
 let [x,y]=pt(a,z),w=t.length*6.8+20,X=Math.max(w/2+4,Math.min(innerWidth-w/2-4,x+dx)),Y=y+dy
 line([[x,y],[X,Y]],c,1.5)
 str+='<g data-tv="1" transform="translate('+X+' '+Y+')"><rect x="'+(-w/2)+'" y="-13" width="'+w+'" height="26" rx="4" fill="'+c+'"/><text text-anchor="middle" y="4" font-size="12" fill="white">'+t+'</text></g>'}
 for(let [a,c] of [[655,'#a94c1c'],[660,'#186587'],[665,'#445c37'],[680,'#452f48']])line([pt(a,31),pt(a,119)],c,mobile?2.5:5)
 label(660,119,'Kutu 20 × 15 cm   +119','#22362e',mobile?60:150,-30)
 label(655,95,'HDMI   Ø50 mm','#a94c1c',100,0)
 label(660,79,'CAT6   Ø25 mm','#186587',100,8)
 label(665,63,'Anten   Ø25 mm','#445c37',100,14)
 label(680,88,'Güç   Ø32 mm','#452f48',-100,mobile?-43:0)
 label(613,31,'53–55   Üç priz   +31','#22362e',mobile?-16:38,53)
 svg.innerHTML=str
}
$('#wires').addEventListener('click',e=>{if(e.target.closest('[data-tv]'))showDetail('S03')})

// Dıştan bakış: çatı açık, sürükle döndür, tekerlek veya iki parmakla yaklaş.
const turnView={az:.62,el:1.05,dist:0},touches=new Map();let pinch=0,moved=0
function placeDolly(){
 const fit=turnView.fit||Math.max(2650,1900/dolly.aspect)
 turnView.dist=T.MathUtils.clamp(turnView.dist||fit,700,fit*1.35)
 const {az,el,dist}=turnView,c=Math.cos(el)
 dolly.position.set(-430+dist*c*Math.sin(az),60+dist*Math.sin(el),-590+dist*c*Math.cos(az));dolly.lookAt(-430,60,-590);dolly.updateMatrixWorld()
}
function around(){
 if(orbit)return view(false)
 if(media)mediaView();if(power)toggle();if(serviceOn)toggleServices();spec.hidden=true
 if(onlyHeat)return
 view(true);orbit=true;turnView.dist=0;document.body.classList.add('orbit');$('#bird').textContent='Kuş bakışı';$('#around').textContent='İçeri dön'
 $('#card').hidden=true;dirty=true
}
$('#bird').insertAdjacentHTML('afterend','<button id="around">Dıştan bak</button>')
$('#around').onclick=around
function bindOrbit(stage,refresh,enter){
stage.addEventListener('pointerdown',e=>{if(!orbit)return;touches.set(e.pointerId,[e.clientX,e.clientY]);moved=touches.size===1?0:99;pinch=0;stage.setPointerCapture(e.pointerId)})
stage.addEventListener('pointermove',e=>{if(!orbit||!touches.has(e.pointerId))return
 const [u,v]=touches.get(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.hypot(e.clientX-u,e.clientY-v)
 if(touches.size===1){turnView.az-=(e.clientX-u)*.006;turnView.el=T.MathUtils.clamp(turnView.el+(e.clientY-v)*.005,.42,1.5)}
 else{const [p,q]=[...touches.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pinch)turnView.dist*=pinch/Math.max(20,d);pinch=d}
 refresh()})
function lift(e){
 if(!touches.delete(e.pointerId))return;pinch=0
 if(!orbit||e.type!=='pointerup'||touches.size||moved>8)return
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),dolly)
 const q=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3()),z=q&&zone(-q.x,-q.z)
 if(enter)return z&&enter(z);$('#card').hidden=!z;if(z){$('#card').textContent=labels[z]+'　·　İçeri gir →';$('#card').onclick=()=>jump(-q.x,-q.z,face[z])}}
for(const n of ['pointerup','pointercancel'])stage.addEventListener(n,lift)
stage.addEventListener('wheel',e=>{if(!orbit)return;e.preventDefault();turnView.dist*=Math.exp(e.deltaY*.0012);refresh()},{passive:false})}
if(!rehearsal)bindOrbit(r.domElement,()=>dirty=true)
document.head.insertAdjacentHTML('beforeend',`<style>body.orbit #map,body.orbit #stick,body.orbit #info,body.power #around,body.services #around{display:none}
body.orbit #v{cursor:grab}nav>#around{background:#e8c987;color:#22301f;font-weight:600;padding:0 14px!important;border:0}nav>#around:hover{color:#000}body.multiplan.top:not(.services):not(.power) nav>#around{display:block}
@media(max-width:700px){nav{max-width:calc(100vw - 12px);padding:0 9px!important;gap:6px!important}nav>svg{display:none}nav input{width:15vw}nav button{padding:0 0 0 7px!important;font-size:12.5px}}</style>`)

let last=performance.now()

function loop(now){requestAnimationFrame(loop);let dt=Math.min(.3,(now-last)/1000);last=now
let f=sy+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0),s=sx+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0)
if(!media&&!top&&(f||s)){let k=dt*145/Math.max(1,Math.hypot(f,s))/45,dx=(-f*Math.sin(yaw)-s*Math.cos(yaw))*k,dy=(f*Math.cos(yaw)-s*Math.sin(yaw))*k;for(let i=0;i<45;i++){if(free(x+dx,y))x+=dx;if(free(x,y+dy))y+=dy}dirty=true}
if(rehearsal&&window.engine)return;if(!dirty)return;dirty=false;tvService.visible=media||layers.mob||layers.elektrik;if(orbit)placeDolly();cam.position.set(-x,window.qa.eye||160,-y);cam.rotation.set(pitch,-yaw,0,'YXZ');$('#room').textContent=orbit?'Dıştan':top?'Kat planı':labels[zone(x,y)]||'Geçiş';for(let o of reflectors)o.visible=!top&&zone(x,y)===o.name
draw();render();window.qa.frames++;if(orbit){$('#wires').innerHTML='';legend.hidden=true;return}overlay();if(serviceOn)drawServices();else if(!power&&top)drawLayers();mediaOverlay()}
function pickLeaf(x,y){
 let ray=new T.Raycaster();ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam)
 let match=null,best=250
 for(let [name,leaves] of Object.entries(lidsB))for(let l of leaves){let hit=ray.intersectObject(l.pivot,true)[0];if(hit&&hit.distance<best){best=hit.distance;match=name}}
 return match
}
window.qa={slidesY40,bathReturn,circuits,radiant,bindOrbit,around,placeDolly,serviceB,threeB:T,nightTrimB,screenMat,plantRoom,fixturesB,shellBlocks,legacyB,pickLeaf,devicesB,lidsB,keysB,furn,air,render,saveView(){let a=[x,y,yaw,pitch],b=top,c=orbit;return ()=>{[x,y,yaw,pitch]=a;view(b);if(c)around()}},wall,qaParts,qaModels,renderer:r,get orbit(){return orbit},turnView,dolly,scene,cam,roof,outside,reflectors,get ek(){return ekMeasure()},get stats9(){return {calls:r.info.render.calls,panels:branches.length,zones:circuits.map(c=>c.name),dpr:r.getPixelRatio(),spots}},get acEdges(){const b=new T.Box3().setFromObject(split,true);return [-b.max.x,-b.min.x]},get system(){return {heat:heat.visible,floor:radiant.visible,count:circuits.length,boiler:plantRoom.visible}},get heatBounds(){return branches.map(g=>new T.Box3().setFromObject(g,true).min.y)},lights,layers,stoolMeasure,focusPlan,northSeat,split,ortho,get acSize(){return new T.Box3().setFromObject(split,true).getSize(new T.Vector3()).toArray()},seams,hvac,get north(){let b=new T.Box3().setFromObject(northSeat,true);return {edge:-b.min.z,net:585+northDelta+b.min.z,park:585+northDelta-seatBox[3]}},eye:160,detay,tesis,showDetail,frames:0,zone,pins,jump,view,free,record,blocks,get state(){return {x,y,yaw,top,ready,calls:r.info.render.calls,tri:r.info.render.triangles}}}
T.DefaultLoadingManager.onLoad=()=>dirty=true
Promise.all(todo).then(()=>{finish();size();hour();if(!lite&&r.extensions.has("EXT_color_buffer_float"))localMetal();scene.add(balkonSabit);loop(performance.now());ready=true;if(onlyHeat)openHeat();$('#busy').hidden=true;setTimeout(()=>$('#info').hidden=true,4200)}).catch(e=>{$('#busy').textContent='Model açılamadı · '+e.message;console.error(e)})
