window.runB=function(E){
const {Q,cam,r,u,light,zone,update,capture,project}=E,S=datasetB,P=document.querySelector('iframe').contentWindow.plan
const $=q=>document.querySelector(q),mob=innerWidth<=700||innerHeight<501,W=innerWidth,H=innerHeight
const N=S.noktalar.filter(n=>n.durum!=='kalktı'),dict=a=>Object.fromEntries(a.map(n=>[n.id,n])),ns=dict(N),keys=dict(S.anahtarlar),groups=dict(S.gruplar)
const rooms={Ebeveyn:[571,899,160,-.61,-.09],Hol:[450,575,160,Math.PI/15,-Math.PI/18],Mutfak:[157,442,160,2.93,-.24],Salon:[460,440,160,-2.2,-.14],Çamaşır:[244,765,160,1.57,-.22],Çocuk:[239,907,160,.76,-.32638],Banyo:[356,1012,160,-.4,-.29496],Balkon:[545,76,160,-1.57,-.30194]}
const names=Object.keys(rooms),zoneId=n=>['ebeveyn','hol','mutfak','salon','wc','cocuk','banyo','balkon'][names.indexOf(n)]
let room=names[0],state={},dim={},lids={},k=1,only=false,day=false,selected,hover,placing=false,marks=JSON.parse(localStorage.getItem('y40_prova_v1')||'{}'),notes=marks[sha]??=structuredClone(marks['becbffb69a997faca45859ed7407333e7748d2cd987b7e2fd8dbbb9b2f286384']||Object.values(marks).at(-1)||{}),hits=[],timer,home,night=0,anim,shutting=false
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const button=(s,a,b='')=>'<button data-act="'+a+'" class="'+b+'">'+s+'</button>'
const devices=Q.devicesB,frames=devices.frames
for(let n of N.filter(n=>n.tur==='termostat')){
 const T=Q.threeB,g=new T.Group(),dy=n.yuz.endsWith('a0')?-1:1
 g.position.set(-n.x,n.z,-n.y);if(dy>0)g.rotation.y=Math.PI
 const c=document.createElement('canvas');c.width=c.height=256
 let a=c.getContext('2d');a.fillStyle='#262b2c';a.fillRect(0,0,256,256);a.fillStyle='#101819';a.fillRect(21,21,214,156);a.fillStyle='#ffffff';a.textAlign='center';a.font='bold 152px Arial';a.fillText(String(+n.id-329),128,153);a.font='36px Arial';a.fillText('−     +',128,226)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 let b=new T.Mesh(new T.BoxGeometry(8,8,1.4),new T.MeshStandardMaterial({color:0x333638}));b.position.z=.72;g.add(b)
 let screen=new T.Mesh(new T.PlaneGeometry(7.8,7.8),new T.MeshBasicMaterial({map,toneMapped:false}));screen.position.z=1.44;g.add(screen)
 Q.scene.add(g);devices.items[n.id]={b,f:{x:n.x,y:n.y,nodes:[n],dx:0,dy,units:1,oda:n.oda,z:n.z}}
}
let proposal=false,helpers=true,intro=true,cursor=-1,auto={},shade=0,stepIndex=-1,loopRoom,near=false
let heatHits=[];let heat=false,hot=0,returnTo=null,moreOpen=false,moreScroll=0,just=false
const fmt=v=>(Math.round(v*2)/2).toLocaleString('tr-TR')+' cm'
const vertical=n=>ceiling(n)?'Tavanda':/klima/i.test(n.ad)?'Tavandan '+fmt(P.H-n.z):'Betondan '+fmt(n.hamZ)
const privateIds=new Set('56 85 116 200 201 202 203 204 205 206 207 208 209 225 226 227'.split(' '))
const publicPoint=n=>!privateIds.has(n.id)
const publicFrame=f=>f.nodes.every(publicPoint)
const floorPoint=n=>['58','69','70'].includes(n.id)
const zones=N.filter(n=>n.tur==='termostat')
const wallNames={D:'Doğu dış duvar',K:'Kuzey dış duvar',B1:'Salon batı duvarı',B2:'Yatak odası batı duvarı',BK:'Balkon doğu duvarı',G1:'Mutfak güney duvarı',G2:'Balkon kapısı duvarı',M_D:'Holün merdiven duvarı',M_G:'Televizyon duvarı',M_K:'Yatak başı duvarı',D1:'Salon ile hol arasındaki duvar',D2:'Holün doğu duvarı',D3:'Mutfak ile çamaşır arasındaki duvar',D4:'Çocuk ile çamaşır arasındaki duvar',D5:'Banyo giriş duvarı',D6:'Ebeveyn giriş duvarı',PR_B:'Balkon batı parapeti',PR_G:'Balkon güney parapeti',PR_D:'Balkon doğu parapeti'}
const colNames={K1:'Kahve köşesindeki kolon',K2:'Mutfak tezgâhı yanındaki kolon',K3:'Makine yanındaki kolon',K4:'Çocuk odasındaki kolon',KM1:'Merdiven köşesindeki kolon',KM2:'Yatak başı batı kolonu',KS:'Şifonyer yanındaki kolon',KR1:'Televizyon duvarı köşe kolonu',KBK:'Balkon kapısı yanındaki kolon',KB:'Gardırop köşe kolonu',KBB:'Balkon köşe kolonu'}
const windows={P1:'Salon',P3:'Mutfak güney',P4:'Mutfak doğu',P5:'Mutfak küçük',P6:'Çocuk doğu',P7:'Çocuk kuzey',P8:'Banyo',P9:'Ebeveyn',YP2:'Çamaşır'}
const edgeName=(n,w)=>w.id==='BK'&&n.oda==='Mutfak'?'Mutfağın balkon tarafındaki kısa duvarı':wallNames[w.id]
const colName=(n,c)=>n.oda==='Çocuk'&&c.id==='K3'?'Çocuk odası güneydoğu kolonu':colNames[c.id]
const ceiling=n=>n.yuz==='tavan'
function ceilingEdge(n,axis){
 const other=axis==='x'?'y':'x'
 let edges=P.walls.filter(w=>w.axis!==axis&&w.r0<=n[other]&&w.r1>=n[other]&&wallNames[w.id]&&!w.id.startsWith("PR")&&(!floorPoint(n)||!w.ops.some(o=>n[other]>o.r0&&n[other]<o.r1))).map(w=>{
 let v=n[axis]<w.a0?w.a0:w.a1
 // Ölçü doğrusu kapıyı keserse dolu yüzdeki en yakın parçayı uzat.
 const gap=w.ops.find(o=>o.sill===0&&n[other]>o.r0&&n[other]<o.r1)
 if(gap){
  const ref=Math.abs(n[other]-gap.r0)<Math.abs(n[other]-gap.r1)?gap.r0-1:gap.r1+1
  return {axis,p:n,edge:{...n,[axis]:v,[other]:ref},t:edgeName(n,w)+' · kapı yanı hizası',d:Math.abs(n[axis]-v)}
 }
 return {axis,p:n,edge:{...n,[axis]:v},t:edgeName(n,w)+(w.ops.some(o=>n[other]>o.r0&&n[other]<o.r1)?' · açıklık üstü':'') ,d:Math.abs(n[axis]-v)}
 })
 if(!floorPoint(n))for(const c of P.cols){
 if(n[other]<c[other+0]||n[other]>c[other+1])continue
 let v=n[axis]<c[axis+0]?c[axis+0]:c[axis+1]
 edges.push({axis,p:n,edge:{...n,[axis]:v},t:colName(n,c)+' yüzü',d:Math.abs(n[axis]-v)})
 }
 const first=edges.sort((a,b)=>a.d-b.d)[0]
 const otherSide=edges.find(e=>(e.edge[axis]-n[axis])*(first.edge[axis]-n[axis])<0)
 if(otherSide&&Math.abs(first.d-otherSide.d)<=.5){
  first.opposite=otherSide
  first.t='Duvarın tam ortasında'
 }
 return first
}
function axisText(e){
 if(!e.opposite)return e.t+' · '+fmt(e.d)
 const exact=v=>v.toLocaleString('tr-TR')+' cm'
 return e.t+' · '+(e.d===e.opposite.d?'iki yandan '+exact(e.d):exact(e.d)+' / '+exact(e.opposite.d))
}
function measure(n){
 if(ceiling(n)||floorPoint(n)){
 let a=ceilingEdge(n,'x'),b=ceilingEdge(n,'y')
 return {...a,second:b,info:[a,b].map(axisText).join(' / ')}
 }
 let f=devices.items[n.id]?.f,w=P.walls.find(w=>n.yuz.startsWith(w.id+'/')),axis=w?.axis||(['62','69','70'].includes(n.id)||f?.dx?'y':'x'),cross=axis==='x'?'y':'x'
 let pts=f?.nodes||[n],edges=[],right=axis==='x'?(f?.dy|| (n.yuz.endsWith('a0')?-1:1)):-(f?.dx||(n.yuz.endsWith('a0')?-1:1))
 const side=j=>j===(right>0?0:1)?'sol':'sağ'
 function add(v,t){if(v>=Math.min(...pts.map(i=>i[axis]))-4.04&&v<=Math.max(...pts.map(i=>i[axis]))+4.04)return;for(let p of [pts[0],pts.at(-1)])edges.push({p,v,t,d:Math.abs(p[axis]-v)})}
 let span=w?[w.r0,w.r1]:[-100,1300]
 const door=o=>o.id==='Salon – hol'?'Salon kapısı':o.id==='DKAPI'?'Daire kapısı':o.id==='P2'?'Balkon kapısı':windows[o.id]?windows[o.id]+' penceresi':o.id+' kapısı'
 for(let b of P.walls){
 if(b.axis===axis){
 if(b===w||Math.min(Math.abs(b.a0-n[cross]),Math.abs(b.a1-n[cross]))<3)for(let o of b.ops)if(n.z>=o.sill&&n.z<=o.head)for(let j of [0,1])add(o['r'+j],door(o)+' boşluğunun '+side(j)+' kenarı')
 }else if(!b.ops.some(o=>n[cross]>o.r0&&n[cross]<o.r1&&n.z>=o.sill&&n.z<=o.head)&&wallNames[b.id]&&n[cross]>=b.r0-3&&n[cross]<=b.r1+3)for(let v of [b.a0,b.a1])if(v>=span[0]-2&&v<=span[1]+2&&!(b.a0<n[axis]&&b.a1>n[axis]))add(v,edgeName(n,b)+' · '+((v-n[axis])*right<0?'sol':'sağ')+' köşe')
 }
 for(let c of P.cols)if(n[cross]>=c[cross+0]-3&&n[cross]<=c[cross+1]+3)for(let j of [0,1])add(c[axis+j],colName(n,c)+' · '+side(j)+' kenar')
 if(w)for(let j of [0,1])add(w['r'+j],edgeName(n,w)+' · '+side(j)+' uç')
 if(['53','54','55','56','116','118','67','320','321','318','319','322'].includes(n.id)){edges=[];add(n.x>450?P.walls.find(w=>w.id==='D1').ops[0].r1:P.walls.find(w=>w.id==='D1').ops[0].r0,'Salon kapısı boşluğunun '+side(+(n.x>450))+' kenarı')}
 if(n.id==='62'){edges=[];add(212.2,'Mutfak doğu penceresi boşluğunun '+side(0)+' kenarı')}
 if(['307','308','309','85','227'].includes(n.id)){edges=[];add(P.walls.find(w=>w.id==='D3').a1,'Çamaşır ve mutfak ara duvarı köşesi')}
 if(['82','237','330','331','332'].includes(n.id)){edges=[];add(P.walls.find(w=>w.id==="D2").a0,"Çamaşır ile hol ara duvarı köşesi")}
 if(n.id==='213'){edges=[];add(P.walls.find(w=>w.id==='D2').a0,'Çamaşır ile hol ara duvarı')}
 const opening=w?.ops.find(o=>o.id==='DKAPI')
 let limits=n.id==='211'?[P.walls.find(b=>b.id==='D1').a1,opening.r0]:n.id==='278'?[opening.r1,P.walls.find(b=>b.id==='D6').ops.find(o=>o.id==='Ebeveyn').r0]:[Math.max(...edges.map(e=>e.v).filter(v=>v<n[axis])),Math.min(...edges.map(e=>e.v).filter(v=>v>n[axis]))]
 let [lo,hi]=limits
 if(Math.abs(2*n[axis]-lo-hi)<=.5){
  const d=n[axis]-lo,t='Duvarın tam ortasında',text=t+' · iki yandan '+fmt(d)
  return {axis,p:n,edge:{...n,[axis]:lo},limits,t,d,text,info:text+(n.id==='278'?' · Kablo duvardan çıkar, kolon kırılmaz':'')}
 }
 let {p,t,v,d}=edges.sort((a,b)=>a.d-b.d)[0]
 let edge={...p,[axis]:v}
 return {p,edge,axis,t,d,info:t+' → '+(f?.units>1?(t.includes('kapısı')?'kapıya':'kenara')+' yakın kutunun ortası · ':'merkez · ')+fmt(d)+(t.includes('boşluğunun')?' · kasa takılmadan, örülmüş duvar':'')}
}
let framing=null
function fitTarget(n){
 let a=measure(n),f=devices.items[n.id]?.f,dir=n.yuz.endsWith('a0')?-1:1,dx=f?.dx||(a.axis==='y'?dir:0),dy=f?.dy||(a.axis==='x'?dir:0)
 let left=mob?0:270,right=mob?W:W-360,top=mob?58:84,bottom=mob?H-desk.offsetHeight-144:H-36
 let mx=(left+right)/2,my=(top+bottom)/2-cv.getBoundingClientRect().top
 let h=ceiling(n)?a.second.d:Math.max(n.z+S.pay,/klima/i.test(n.ad)?P.H+S.pay:0)
 let scale=Math.min((right-left-114)/(a.d+28),(bottom-top-78)/(h+12),6)
 let d=H/(2*Math.tan(34*Math.PI/180)*scale),x=(a.p.x+a.edge.x)/2,y=(a.p.y+a.edge.y)/2
 if(floorPoint(n)&&f){
  let d=mob?54:48
  framing={mx,my,d,scale:H/(2*Math.tan(34*Math.PI/180)*d)}
  return [f.x+d*f.dx,f.y+d*f.dy,f.z,Math.atan2(f.dx,-f.dy),0]
 }
 if(f&&!ceiling(n)){
  // Yatay eksende gerçek kaba kenar ve çerçevenin tümü kadrajda.
  let width=n.dikey?8.08:8.08+7.1*(f.units-1),mid=f[a.axis],start=a.edge[a.axis]
  let lo=Math.min(mid-width/2,start),hi=Math.max(mid+width/2,start)
  let half=width*(mob?6.3:14)/2
  scale=Math.min(mob?7:15,(right-left-54)/(hi-lo),(right-left-54-half)/Math.max(1,Math.abs(mid-start)))
  const excess=Math.max(0,half-width*scale/2)
  mx+=Math.sign((start-mid)*(a.axis==='x'?dy:-dx))*excess/2
  d=H/(2*Math.tan(34*Math.PI/180)*scale)
  if(a.axis==='x')x=(lo+hi)/2;else y=(lo+hi)/2
  my=top+(mob?89:175)-cv.getBoundingClientRect().top
  framing={mx,my,d,scale}
  return [x+d*dx,y+d*dy,f.z,Math.atan2(dx,-dy),0]
 }
 framing={mx,my,d}
 if(ceiling(n))return [x,(n.y+a.second.edge.y)/2,n.z-d,0,Math.PI/2]
 return [x+d*dx,y+d*dy,h/2-S.pay,Math.atan2(dx,-dy),0]
}
const zoomView=document.createElement('canvas')
zoomView.title='Ayrıntıyı büyüt veya ölçüye dön'
zoomView.onclick=()=>{
 if(!near||!selected)return
 if(framing?.detail){let pose=fitTarget(selected);return aim(pose,0)}
 let f=devices.items[selected.id].f,d=mob?45:40
 framing={mx:W/2,my:(mob?(H-desk.offsetHeight-80)/2:H/2)-cv.getBoundingClientRect().top,d,detail:true}
 aim([f.x+d*f.dx,f.y+d*f.dy,f.z,Math.atan2(f.dx,-f.dy),0],0)
}
zoomView.width=460;zoomView.height=226;zoomView.className='section'
const plateImage=document.createElement('canvas')
function inset(n){
 const f=devices.items[n.id]?.f
 if(!near||!f)return
 const a=zoomView.getContext('2d'),[x,y,z]=project(f.x,f.y,f.z)
 if(z>1||z< -1)return
 let lens=H*cam.projectionMatrix.elements[5]/(2*Math.max(1,cam.position.distanceTo({x:-f.x,y:f.z,z:-f.y})-1))
 let w=(n.dikey?8.08:8.08+(f.units-1)*7.1),h=n.dikey?15.18:8.08,m=Math.min(320/w,158/h),sx=r.domElement.width/W,sy=r.domElement.height/H
 plateImage.width=Math.ceil(w*32);plateImage.height=Math.ceil(h*32)
 const pic=plateImage.getContext('2d')
 pic.filter='brightness(1.65) contrast(0.94)'
 pic.drawImage(r.domElement,(x-w*lens/2)*sx,(y-h*lens/2)*sy,w*lens*sx,h*lens*sy,0,0,plateImage.width,plateImage.height)
 a.fillStyle=document.body.dataset.skin==='b'?'#242425':'#263644';a.fillRect(0,0,460,226)
 a.drawImage(r.domElement,(x-w*lens/2)*sx,(y-h*lens/2)*sy,w*lens*sx,h*lens*sy,180-w*m/2,110-h*m/2,w*m,h*m)
 a.strokeStyle='#eff7ff';a.lineWidth=2
 const line=(x,y,u,v)=>{a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.stroke()}
 a.setLineDash([5,5]);for(let sign of [-1,1])line(4,110+sign*h*m/2,362,110+sign*h*m/2)
 a.setLineDash([]);let center=110+(f.z-n.z)*m
 line(5,center,378,center);line(378,center,378,213);line(363,213,393,213)
 a.save();a.translate(427,112);a.rotate(-Math.PI/2);a.font='bold 22px Arial';a.fillStyle='white';a.textAlign='center';a.fillText(vertical(n),0,0,206);a.restore()
 if(n.tur==='termostat'){
  a.fillStyle='#fff';a.font='bold 76px Arial';a.fillText(String(+n.id-329),158,124);return
 }
 for(let i of f.nodes){
 let pos=devices.items[i.id].b.getWorldPosition(cam.position.clone()),[X,Y]=project(-pos.x,-pos.z,pos.y)
 a.beginPath();a.arc(180+(X-x)*m/lens,110+(Y-y)*m/lens,10,0,7)
 if(on(i)){a.fillStyle='#008aff';a.fill()}
 a.strokeStyle=i===n||on(i)?'#089aff':'#eee';a.lineWidth=i===n?5:2;a.stroke()
 }
}
function sectionView(n){
 if(ceiling(n))return ''
 if(n.montaj)return '<p>'+n.montaj+(n.kabloY?' · Kablo çıkışı: daire kapısı boşluğunun kenarından '+fmt(n.kabloY-P.walls.find(w=>w.id==='M_D').ops.find(o=>o.id==='DKAPI').r1):'')+'</p>' 
 const frame=devices.items[n.id]?.f,parts=frame?.nodes||[n],size=150/parts.length
 return '<svg class="section" viewBox="0 0 240 126"><rect x="8" y="30" width="154" height="58" fill="#323b47" stroke="#91a1b5"/>'+parts.map((p,i)=>'<rect x="'+(12+i*size)+'" y="34" width="'+(size-6)+'" height="50" fill="#161e29"/><circle cx="'+(10+(i+.5)*size)+'" cy="59" r="9" fill="none" stroke="'+(n===p?'#4bbcff':'#99a7b9')+'"/>').join('')+'<path stroke="#ccd7e5" stroke-dasharray="3 3" d="M2 30H172M2 88H172"/><path stroke="#54baff" d="M2 59H186V116M176 116H196" fill="none"/><text transform="translate(209 62) rotate(-90)" text-anchor="middle" fill="white" font-size="13">'+vertical(n)+'</text></svg>'
}
function elevation(n){
 const {edge,p,t,d,second}=measure(n),f=devices.items[n.id]?.f
 const top=-cv.getBoundingClientRect().top,L=mob?7:270,R=mob?W-7:W-349
 const bottom=top+H-(mob?desk.offsetHeight+128:48)
 let [x,y]=point(n.dikey?n:p),[ex,ey]=point(edge)
 const line=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}
 const tag=(a,b,text,maxWidth=R-L)=>{
  ctx.font='600 '+(mob?11:13)+'px Arial'
  let w=Math.min(maxWidth,ctx.measureText(text).width+18)
  a=Math.max(L,Math.min(R-w,a-w/2))
  ctx.fillStyle='#233849';ctx.fillRect(a,b-11,w,22);ctx.fillStyle='#fff';ctx.fillText(text,a+9,b,w-18)
 }
 ctx.save();ctx.fillStyle='#d7dce0';ctx.fillRect(0,0,W,H)
 if((framing.progress??1)<1){ctx.restore();return}
 const blue='#0063a1'
 ctx.strokeStyle=blue;ctx.lineWidth=2
 cv.dataset.bounds='';cv.dataset.box=0;cv.dataset.edge=[edge.x,edge.y,t].join('|')
 let base=second?point(second.edge)[1]:bottom
 const a=measure(n)
 if(a.limits){
  x=(L+R)/2;ex=L+16;ey=y=top+145+(bottom-top-145)*.36
  const right=R-16,v=y-41,l=x+54
  for(let e of [ex,right]){line(e,v-9,e,bottom);line(e,v,x,v);line(e,v,e+(e<x?7:-7),v-4);line(e,v,e+(e<x?7:-7),v+4)}
  line(x,v,x,y);line(l,y,l,base);line(l-7,base,l+7,base);line(x,y,l+6,y)
  line(ex,base,right,base);line(ex,base-12,right,base-12)
  for(let i=ex;i<right-6;i+=7)line(i,base,i+6,base-12)
  ctx.fillStyle='#303338';ctx.fillRect(x-36,y-24,72,48);ctx.fillStyle='#ffefd0';ctx.fillRect(x-27,y,54,12)
  tag(x,top+83,a.text);if(n.id==='278')tag(x,top+111,'Kablo duvardan çıkar, kolon kırılmaz')
  tag(l,(base+y)/2,vertical(n));window.testXY=[[x,y-top],[ex,ey-top],[right,ey-top]];ctx.restore();return
 }
 if(second){
  // İki eksenli ölçü şeması. Her eksenin başlangıcı ve yönü kendi referansından gelir.
  const floor=floorPoint(n),signX=floor?(edge.x<n.x?-1:1):ex<x?1:-1,signY=floor?(second.edge.y>n.y?1:-1):base<y?1:-1
  const size=floor&&f?(mob?54:118):20,half=size/2
  const upper=top+(mob?109:139),lower=bottom-(floor?half+41:19)
  ex=signX>0?L+12:R-12
  x=signX>0?R-half-17:L+half+17
  y=signY>0?lower:upper;base=signY>0?upper:lower;ey=y
  if(a.opposite)x=(L+R)/2
  if(second.opposite)y=(upper+lower)/2
  ey=y
  const tick=(a,b,h)=>line(a-(h?0:6),b-(h?6:0),a+(h?0:6),b+(h?6:0))
  ctx.lineWidth=1.5
  line(ex,y,x,y);tick(ex,y,true);line(x,base,x,y);tick(x,base,false)
  if(a.opposite){line(x,y,2*x-ex,y);tick(2*x-ex,y,true)}
  if(second.opposite){line(x,y,x,2*y-base);tick(x,2*y-base,false)}
  if(floor&&f){
   ctx.drawImage(plateImage,x-half,y-half,size,size)
   cv.dataset.box=size;cv.dataset.bounds=[x-half,x+half].join(',')
  }else{ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fillStyle='white';ctx.fill();ctx.stroke()}
  ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fillStyle=blue;ctx.fill()
  const horizontal=axisText(a),perpendicular=axisText(second)
  ctx.font='600 '+(mob?11:13)+'px Arial'
  const w=Math.min(Math.abs(x-ex)-half-14,ctx.measureText(perpendicular).width+18)
  tag((ex+x-signX*half)/2,y,horizontal,Math.abs(x-ex)-half-20)
  tag(x+(a.opposite?signX:-signX)*(w/2-1),(base+y)/2,perpendicular,w)
  tag((L+R)/2,top+(mob?79:86),floor?'Üstten bakış · çizim ölçeksiz':vertical(n)+' · alttan bakış · çizim ölçeksiz')
  if(floor)tag(x,y+half+22,'Yükseklik: '+vertical(n).toLocaleLowerCase('tr'))
 }else{
  let [cx,cy]=f?point(f):[x,y],scale=Math.max(framing.scale||0,mob?6.3:14)
  let w=f?(n.dikey?8.08:8.08+(f.units-1)*7.1)*scale:22,h=f?(n.dikey?15.18:8.08)*scale:22
  cv.dataset.box=f?8.08*scale:0;cv.dataset.bounds=[cx-w/2,cx+w/2].join(",")
  if(f){
   const factor=scale/framing.scale
   x=cx+(x-cx)*factor;y=cy+(y-cy)*factor
   ctx.drawImage(plateImage,cx-w/2,cy-h/2,w,h)
   ctx.strokeStyle='#637685';ctx.strokeRect(cx-w/2,cy-h/2,w,h)
   for(const i of f.nodes){
    let pos=devices.items[i.id].b.getWorldPosition(cam.position.clone()),[X,Y]=project(-pos.x,-pos.z,pos.y)
    X=cx+(X-cx)*factor;Y=cy+(Y-cy)*factor
    hits.push({x:X,y:Y,n:i})
    if(i.tur==='termostat'){
     ctx.fillStyle='#11232d';ctx.fillRect(cx-w*.39,cy-h*.4,w*.78,h*.61);ctx.fillStyle='white'
     ctx.font='bold '+h*.56+'px Arial';ctx.fillText(String(+i.id-329),cx-w*.16,cy-h*.08);continue
    }
    ctx.beginPath();ctx.arc(X,Y,mob?4:7,0,7);ctx.fillStyle=on(i)?'#008aff':'white'
    if(i!==n||on(i))ctx.fill()
    ctx.strokeStyle=i===n?'#008aff':'#263540';ctx.lineWidth=i===n?3:1;ctx.stroke()
   }
  }else{ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fillStyle=blue;ctx.fill()}
  let cl=/klima/i.test(n.ad),v=cy-h/2-9,side=cx>(L+R)/2?-1:1
  let l=cx+side*(w/2+15)
  ctx.lineWidth=1;ctx.strokeStyle='#627a8a';ctx.setLineDash([3,4])
  for(let sign of [-1,1])line(cx-w/2-18,cy+sign*h/2,cx+w/2+18,cy+sign*h/2)
  ctx.setLineDash([]);line(cx-w/2-18,y,cx+w/2+18,y)
  ctx.strokeStyle=blue;ctx.lineWidth=2;line(ex,v-4,ex,bottom);ctx.lineWidth=1
  line(ex,v,x,v);line(x,v,x,y)
  if(cl)base=top+94
  else{
   let ground=base-(mob?10:20)
   line(L+8,base,R-8,base);line(L+8,ground,R-8,ground)
   for(let j=L+8;j<R-14;j+=7)line(j,base,j+6,ground)
  }
  let mid=(base+y)/2
  line(l,y,l,mid-7);line(l,mid-7,l+5,mid-3);line(l+5,mid-3,l-5,mid+3);line(l-5,mid+3,l,mid+7);line(l,mid+7,l,base);line(l-7,base,l+7,base)
  tag((ex+x)/2,top+(mob?79:86),t+' · '+fmt(d))
  tag(l+side*(mob?70:85),mid,vertical(n))
 }
 window.testXY=[[x,y-top],[ex,ey-top],[x,base-top]]
 ctx.restore()
}
function dimensions(n){
 let {edge,p,t,d,axis,second}=measure(n);if(n.dikey)p=n
 let [x,y,z]=point(p),[ex,ey]=point(edge)
 if(z>=1)return
 let top=-cv.getBoundingClientRect().top,left=mob?6:desk.offsetWidth+12,cl=/klima/i.test(n.ad)
 ctx.save();ctx.strokeStyle='#fff';ctx.lineWidth=1
 function line(a,b,c,d){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}
 function tag(a,b,s){ctx.font='12px Arial';let w=ctx.measureText(s).width+14;a=Math.max(left,Math.min((mob?W-4:W-350)-w,a-w/2));ctx.fillStyle='#122235';ctx.fillRect(a,b-10,w,20);ctx.fillStyle='white';ctx.fillText(s,a+7,b)}
 const floor=project(p.x,p.y,-S.pay)[1],base=second?point(second.edge)[1]:cl?project(p.x,p.y,P.H)[1]:floor
 window.testXY=[[x,y-top],[ex,ey-top],[x,(second?base:floor)-top]]
 cv.dataset.edge=[edge.x,edge.y,t].join('|')
 let l=second?x:x+(ex<x?34:-34),v=y-19
 line(x-10,y,x+10,y);line(x,y-6,x,y+6);line(l,y,x,y);line(l,y,l,base);line(l-5,base,l+5,base)
 ctx.strokeStyle='#36bbff';ctx.lineWidth=2;line(ex,v-7,ex,y+12)
 if(second)line(x-20,base,x+20,base)
 else{
 let ground=project(p.x,p.y,0)[1];line(x-44,floor,x+44,floor)
 ctx.lineWidth=1;for(let i=-43;i<43;i+=5)line(x+i,floor,x+i+4,ground)
 }
 ctx.lineWidth=1;line(ex,v,x,v);line(x,v,x,y)
 tag((x+ex)/2,Math.max(top+(mob?79:86),v-13),t+' · '+fmt(d))
 if(second)tag(x,Math.max(top+96,base+14),second.t+' · '+fmt(second.d))
 tag(l,second?Math.max(top+73,Math.min(y,base)-56):(y+base)/2,vertical(n))
 ctx.restore()
}
function heating(){heatHits=[];
 if(!heat||near)return
 ctx.save()
 for(let c of Q.circuits){
 let region=c.region
 ctx.globalAlpha=!hot||hot===region?.95:.16
 for(let a of [c.start,c.path,c.end]){
 ctx.strokeStyle=a===c.end?'#35baff':hot===region?'#ffce50':'#ff6737';ctx.lineWidth=hot===region?3:1.8;ctx.beginPath()
 for(let [x,y] of a){let [X,Y,z]=project(x,y,2);if(z>=1||Math.abs(X)>W*5||Math.abs(Y)>H*5){ctx.stroke();ctx.beginPath();continue}ctx.lineTo(X,Y)}ctx.stroke()}
 }
 ctx.globalAlpha=1;ctx.font='12px Arial'
 for(let [x,y,z,t] of [[190,ns[330].y-3,54,'Dağıtım dolabı'],[16,ns[85].y-1,148,'Kombi'],...zones.map((n,i)=>[n.x,n.y,n.z,String(i+1)])]){
 let [a,b,d]=project(x,y,z);if(d>=1)continue
 if(Q.orbit&&t.length>1){let X=a,Y=b;a+=t==='Kombi'?32:-66;b+=t==='Kombi'?31:-56;ctx.strokeStyle='#bedcff';ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(a,b);ctx.stroke()}
 if(t.length===1&&Q.orbit){let anchor=point(zones[1]);a=anchor[0]+(+t-2)*44;b=anchor[1]+16;heatHits.push({a,b,t})}
 let w=ctx.measureText(t).width+10;ctx.fillStyle='#133456';ctx.fillRect(a-w/2,b-10,w,20);ctx.fillStyle='white';ctx.fillText(t,a-w/2+5,b)}
 ctx.restore()
}
function totals(){
 let dlg=$('#inventory'),log=['Oda\tÖlçüt\tDeğer\tNokta numaraları']
 let rows=[...names,'Toplam'].map(room=>{
 let a=N.filter(n=>room==='Toplam'||n.oda===room),cells=[]
 function count(title,filter,metre=false,frame=false){
 let points=a.filter(filter),ids=points.map(n=>n.id),quantity=frame?new Set(points.map(n=>n.frame||n.id)).size:metre?points.reduce((s,n)=>s+n.metre,0):ids.length
 let value=metre?quantity.toFixed(1).replace('.',','):quantity
 let evidence=ids.join(',')
 if(frame){let sets={};for(let n of points)(sets[n.frame||n.id]??=[]).push(n.id);evidence=Object.values(sets).map(g=>g.join('+')).join(',')}
 if(metre)evidence=points.map(p=>p.id+' ('+p.metre+' m)').join(', ')
 log.push([room,title,value,evidence].join('\t'));cells.push({title,text:quantity?value:'–'})
 }
 count('Priz',n=>n.tur==='Priz');count('Priz çerçevesi',n=>n.tur==='Priz',false,true);count('Tuş',n=>keys[n.id]);count('Klima',n=>/klima/i.test(n.ad));count('Kombi',n=>n.tur==='Hat'&&/kombi/i.test(n.ad))
 count('Orta / tavan',n=>ceiling(n)&&!n.son&&!Object.values(S.spotSirasi).flat().includes(n.id))
 count('Spot',n=>Object.values(S.spotSirasi).flat().includes(n.id))
 for(let [title,re] of [['Okuma apliği',/^AP/],['Ayna',/^AY$/],['Şifonyer',/^SF$/],['Gece',/^(HG|CG)$/],['Tavan LED · m',/^(LED|HLED)$/],['TV LED · m',/^TVL$/],['Tezgâh · m',/^ALT$/],['Kahve · m',/^KLED$/],['Dolap içi · m',/^(CD|GD|ED|BD)$/]])count(title,n=>re.test(n.grup),title.includes('·'))
 return {room,cells}
 })
 window.sayim=log.join('\n')+'\n'
 let index=names.indexOf(room)
 function draw(){
 let list=mob?[rows[index],rows.at(-1)]:rows
 const table=(title,a,b)=>'<section><h2>'+title+'</h2><table><tr><th>Kalem</th>'+list.map(r=>'<th>'+r.room+'</th>').join('')+'</tr>'+rows[0].cells.slice(a,b).map((c,i)=>'<tr><th>'+c.title+'</th>'+list.map(r=>'<td>'+r.cells[i+a].text+'</td>').join('')+'</tr>').join('')+'</table></section>'
 dlg.innerHTML='<form method="dialog"><button>Kapat</button></form>'+(mob?'<select aria-label="Özet odası">'+names.map((r,i)=>'<option '+(i===index?'selected':'')+'>'+r+'</option>').join('')+'</select>':'')+table('Priz ve tuş',0,5)+table('Işık ve LED',5,16)+'<p>LED metreleri yaklaşık. Zemin payı '+S.pay+' cm (ısıtma 6 + seramik 2).</p><p>Özet bilgidir. Son kararı usta verir.</p>'
 if(mob)dlg.querySelector('select').onchange=e=>{index=e.target.selectedIndex;draw()}
 }
 draw();dlg.showModal()
}
const specificNames={325:'Çocuk gece ışığı',
 211:'Hol gece ışığı · salon kapısı yanı',278:'Hol gece ışığı · ebeveyn kapısı yanı',
 53:'TV ünitesi prizi 1',54:'TV ünitesi prizi 2',55:'TV ünitesi prizi 3',
 59:'Kahve dolabı prizi 1',60:'Kahve dolabı prizi 2',61:'Kahve dolabı prizi 3',
 73:'Fırın prizi',74:'Ocak prizi',75:'Bulaşık makinesi prizi',76:'Davlumbaz prizi',77:'Buzdolabı prizi',
 86:'Robot süpürge prizi',87:'Dyson prizi',92:'Kapı yanı kapaklı priz',110:'Masa tarafı kapaklı priz',
 118:'Televizyon arkası priz',218:'Başucu prizi',220:'Pencere önü masa prizi',221:'Sürgü ile dolap arası priz',
 306:'Hol çamaşır kapısı yanı priz',308:'Kurutma makinesi prizi',309:'Ütü prizi',
 312:'Ayna yanı kapaklı priz',317:'Tuşların yanı kapaklı priz',323:'Koltuk arkası prizi · pencere ile kolon arası',
 78:'Tezgâh ışığı · doğu kolu',79:'Tezgâh ışığı · kuzey kolu',259:'Tezgâh ışığı tuşu',
 82:'Makine ışığı',237:'Çalışma ışığı',307:'Çamaşır makinesi prizi',
 90:'Ayna ışığı · sol',91:'Ayna ışığı · sağ',310:'Orta',311:'Ayna ışığı tuşu',
 97:'Duvar ışığı · sol',101:'Duvar ışığı · sağ',
 100:'Tavan ışığı tuşu · sol',104:'Tavan ışığı tuşu · sağ',
 228:'Elektrikli süpürge prizi · TV yanı',229:'Elektrikli süpürge prizi · balkon yanı',
 324:'Gece lambası tuşu'
}
function label(n){
 if(specificNames[n.id])return specificNames[n.id]
 if(n.tur==='termostat')return 'Kumanda '+n.ad
 if(n.id==='58')return 'Ada yer prizi'
 
 if(n.id==='67')return 'TV LED'
 if(n.oda==='Banyo'&&n.tur==='Priz')return n.ad

 if(keys[n.id])return groups[keys[n.id].gruplar[0]].ad
 const short={71:'Tezgâh prizi 1',72:'Tezgâh prizi 2',122:'Pencere önü prizi',313:'Yatak arası priz',225:'İndüksiyon rezervi (boş boru)',69:'Ada prizi 1',70:'Ada prizi 2'}
 if(short[n.id])return short[n.id]
 let a=({'Klima sabit besleme':'Klima hattı','Ayna sürücüsü':'Ayna ışığı güç bağlantısı','Termosifon rezerv':'İleride termosifon için bağlantı','Kombi yanı servis':'Kombi yanındaki priz','Üst dolap altı':'Tezgâh ışığı','Evye yanı':'Lavabo yanı','Kuzey tezgâh':'Pencere önündeki tezgâh','Temizlik':'Elektrikli süpürge prizi','Kemer LED':'Kemer boyunca ışık','Aplik':'Duvar ışığı','Ayna IP65 SELV 24 V':'Ayna ışığı'})[n.ad]||n.ad;if(keys[n.id])a=groups[keys[n.id].gruplar[0]]?.ad||a;if(keys[n.id]?.islev==='kapat')return 'Evdeki tüm ışıkları kapat'
 if(n.grup==='KLED')return n.z>160?'Üst kahve rafı':'Alt kahve rafı';if(n.durum==="oneri")return esc(n.ad)+" · öneri";if(/^X\d/.test(a))return n.x>700?'Sağ okuma ışığı':'Sol okuma ışığı'
 return esc(({'Hol gece':'Hol gece ışığı','Çocuk gece':'Gece ışığı','TV arkası':'Televizyon arkası','Ayna':'Banyo aynası','Balkon':'Balkon ışığı','Tezgâh iki kol':'Tezgâh ışığı','Kahve içi':'Kahve dolabı prizi','Kahve gömme ışık':'Kahve rafı ışığı','Kombi sabit bağlantı':'Kombi kablo bağlantısı','Kahve rafları':'Kahve dolabı ışığı','Çalışma':'Çamaşır odası, çalışma tarafı','Çamaşır makine':'Çamaşır odası, makine tarafı','Ebeveyn ana':'Yatak odası tavan ışığı','Şifonyer':n.tur==='Priz'?'Şifonyer prizi':'Şifonyer ışığı','Çocuk D4':'Çalışma masası prizi','D4 masa alternatifi':'İkinci masa prizi','P6 sonrası':'Pencere yanı','P7 masa':'Pencere önü masa','Banyo kuru uç IP55':'Banyo prizi','Komodin':n.x>700?'Sağ komodin prizi':'Sol komodin prizi'})[a]||a.replace(/ ana$/,' tavan ışığı').replace(/ tek$/,' · birer atlayarak spotlar').replace(/ çift$/,' · aradaki spotlar').replace(/ çizgi$/,' · tavan boyunca ışık'))
}
let pulse=null,inside=false,popup=null,flashTimer;const localGroups=()=>S.gruplar.filter(g=>g.armaturler.some(id=>ns[id].oda===room))
let numbers=false
function source(n){
 return n.oda+' · '+({106:'şifonyer',62:'kahve dolabı',259:'lavabo yanı',261:'tezgâh sonu',67:'Hol kapısı · koltuk tarafı',88:'banyo kapısı',89:'banyo kapısı',274:'çamaşır kapısı',275:'çamaşır kapısı'}[n.id]||
 (n.oda==='Ebeveyn'&&n.z<90?(n.x>700?'sağ yatak başı':'sol yatak başı'):n.oda==='Salon'&&n.y<200?'balkon kapısı':n.oda==='Çocuk'&&n.x<100?'yatak başı':n.oda==='Hol'?(n.y>750?'yatak odası yanı':n.y>650?'giriş':'salon yanı'):'kapı'))
}
const fold=(name,body)=>body?'<details><summary>'+name+'</summary>'+body+'</details>':''
const controls=g=>S.anahtarlar.filter(t=>t.islev!=='kapat'&&t.gruplar.includes(g)).map(t=>ns[t.id])
function grouped(){
return '<main>'+frames.filter(publicFrame).filter(f=>(f.oda===room||room==='Mutfak'&&f.nodes.some(n=>n.id==='322'))&&f.nodes.some(n=>keys[n.id])).map(f=>{
 let list=f.nodes.filter(n=>keys[n.id]),n=list[0],title=({301:'Giriş kapısı yanı',259:'Tezgâh',62:'Kahve rafı',237:'Kapı yanı',82:'Kapı yanı',94:'Kapı yanı',96:'Kapı yanı',67:'Hol kapısı · koltuk tarafı'})[n.id]||n.frame||'Kapı yanı'
 return '<section class="plate"><header>'+title+'<button aria-label="Yakından bak" data-act="near:'+n.id+'">'+glyph('target')+'</button></header><div>'+f.nodes.map(t=>keys[t.id]?'<label for="switch'+t.id+'" class="'+(on(t)?'on':'')+'">'+(on(t)?'●':'○')+'</label>':'<b>• •</b>').join('')+'</div><footer><span class="isimler">'+list.map(t=>button('<i></i>'+label(t),'key:'+t.id,on(t)?'yanik':'').replace('<button ','<button id="switch'+t.id+'" ')).join('')+'</span><small>'+vertical(n)+'</small></footer>'+(list.some(t=>t.id==='310')&&state.L4?'<small style="display:block;line-height:1.6">310 · Orta<br>07 · Tavan<br>40 · '+label(ns['40'])+(ns['41']?'<br>41 · '+label(ns['41']):'')+'</small>':'')+'</section>'
}).join('')+'</main>'
}
function counts(name){
 let all=N.filter(publicPoint).filter(n=>n.durum!=="oneri"&&(!name||n.oda===name)),ff=frames.filter(publicFrame).filter(f=>(!name||f.oda===name)&&f.type!=='Hat'&&f.nodes[0].durum!=='oneri')
 return [all.filter(n=>n.tur==='Priz').length,all.filter(n=>keys[n.id]).length,all.filter(n=>n.tur==='Hat').length,...[1,2,3,4,5].map(i=>ff.filter(f=>f.units===i).length)]
}
function inventory(){
 let panel=$('#inventory')
 if(panel.open){panel.close();return}
 let head=name=>{let [p,t,h,...sizes]=counts(name);return '<b>'+p+' priz · '+t+' tuş · '+h+' doğrudan kablo bağlantısı</b><p>'+sizes.map((v,i)=>v?v+' '+['tekli','ikili','üçlü','dörtlü','beşli'][i]+' çerçeve':'').filter(Boolean).join('　')+'</p>'}
 panel.innerHTML='<div class="line"><h2>Kaç tane?</h2>'+button('Kapat','count')+'</div>'+head()+names.map(name=>'<section><h2>'+name+'</h2>'+head(name)+frames.filter(publicFrame).filter(f=>f.oda===name&&f.nodes[0].durum!=='oneri').map(f=>button((f.type==='Hat'?'Bağlantı':['','Tekli','İkili','Üçlü','Dörtlü','Beşli'][f.units]+' çerçeve')+' · '+f.nodes.map(label).join(' / '),'near:'+f.nodes[0].id)).join('')+'</section>').join('')
 panel.showModal()
}
function closeUp(n,ms=700){
 pinned=hover=null
 if(near&&selected===n&&returnTo){cancelAnimationFrame(anim);room=returnTo.room;home=returnTo.home;zone(zoneId(room));cam.copy(returnTo.eye);framing=null;cam.updateMatrixWorld();near=false;selected=null;returnTo=null;window.movingB=false;ui();return render(true)}
 if(!near)returnTo={eye:cam.clone(),room,home}
 if(!near)window.lastEye=cam.position.clone()
 $('#inventory').close()
 $('#msg').textContent='';let via=ms?route(room,n.oda):[];if(room!==n.oda){if(ms)ms=via.length<=5?1280:2220;room=n.oda;zone(zoneId(room));home=rooms[room]}
 inside=false;near=true;selected=n;intro=false;$('#invite').hidden=true
 let pose=fitTarget(n)
 aim(pose,ms,via);ui()
}
function tour(){
 let list=localGroups().filter(g=>g.tetik!=='kapak')
 let steps=[/orta ışığı|tavan ışığı|Makine|Sol lamba/,/^Spotlar 1/,/^Spotlar 2/,/^Spot/,/Tavan LED/].map(re=>list.filter(g=>re.test(g.ad))).filter(l=>l.length)
 if(!steps.length||steps.at(-1).length!==list.length)steps.push(list)
 steps.push([])
 if(loopRoom!==room)stepIndex=-1
 loopRoom=room;stepIndex=(stepIndex+1)%steps.length
 if(near||only){near=only=false;k=1;selected=null}
 let targets=steps[stepIndex];if(!targets.length)loopRoom=null
 list.forEach(g=>state[g.id]=+targets.includes(g))
 render(true);ui();msg((stepIndex+1)+' / '+steps.length+' · '+(targets.length===list.length?'Tümü':targets.map(label).join(' + ')||'Kapalı'))
}
document.body.insertAdjacentHTML('beforeend','<dialog id="inventory"></dialog>')
const groupFor=n=>keys[n.id]?.gruplar||[n.grup].filter(Boolean)
const on=n=>groupFor(n).some(g=>state[g]>0)
const current=()=>N.filter(n=>n.oda===room&&(proposal||n.durum!=='oneri')),changes=()=>current().filter(n=>!n.gizli).filter(n=>keys[n.id]),sockets=()=>current().filter(n=>n.tur==='Priz')
const review=N.filter(n=>n.durum!=='oneri'&&(keys[n.id]||n.tur==='Priz')),count=()=>review.length
$('#notice').remove()
document.body.insertAdjacentHTML('beforeend','<canvas id="sceneB"></canvas><aside id="desk" class="'+(mob?'fold':'')+'"></aside><div id="bar"></div><svg id="mapB" viewBox="-20 -90 930 1400"></svg><div id="msg"></div><div id="detail"></div><div id="planBox"></div>')
const cv=$('#sceneB'),ctx=cv.getContext('2d'),desk=$('#desk'),dpr=Math.min(devicePixelRatio,mob?3:2)
cv.width=W*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr)
function msg(s){$('#msg').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',3000)}
function plan(){
 let html=names.map(n=>{
 let z=P.zones.find(z=>z.id===zoneId(n)),p=z.poly,center=i=>(Math.min(...p.map(a=>a[i]))+Math.max(...p.map(a=>a[i])))/2
 let lit=N.some(a=>a.oda===n&&state[a.grup])
 const X=center(0),Y=center(1),dots=N.filter(q=>q.grup)
 let best=Infinity,tx=X,ty=Y
 for(let y=Y-140;y<=Y+140;y+=10)for(let x=X-100;x<=X+100;x+=10){
 let half=n.length*10+7
 if(![-half,half].every(d=>[-23,23].every(t=>Q.zone(x+d,y+t)===z.id)))continue
 let score=Math.hypot(y-Y,x-X)+(dots.some(d=>Math.abs(d.x-x)<half+18&&Math.abs(d.y-y)<40)?900:0)
 if(score<best){best=score;tx=x;ty=y}
 }
 return '<g data-act="room:'+n+'"><polygon fill="'+(lit?'#70baff':room===n?'#2663ac':'#344457')+'" stroke="#141c26" stroke-width="9" points="'+p.join(' ')+'"/><text x="'+tx+'" y="'+ty+'" fill="'+(lit?'#222':'white')+'" font-size="36" text-anchor="middle">'+n+'</text></g>'}).join('')
 html+='<path pointer-events="none" fill="#499ff5" stroke="white" stroke-width="4" transform="translate('+(-cam.position.x)+' '+(-cam.position.z)+') rotate('+(-cam.rotation.y*180/Math.PI)+')" d="M0 54L-24 -15L0 0L24 -15Z"/>'
 for(let n of N.filter(n=>publicPoint(n)&&n.grup))html+='<circle data-act="lamp:'+n.grup+'" cx="'+n.x+'" cy="'+n.y+'" r="13" stroke="#203146" fill="'+(on(n)?'#63b4ff':'#a8bacf')+'"/>';$('#mapB').innerHTML=html;if($("#planBox svg"))$("#planBox svg").innerHTML=html;return html
}
function summary(){
 let active=S.gruplar.filter(g=>state[g.id])
 return '<div class="summary">'+(active.length?active.map(g=>button(label(g),'room:'+ns[g.armaturler[0]].oda)+button('Kapat','off:'+g.id)).join(''):'Bütün ışıklar kapalı')+'</div>'
}
function row(n,title){let t=keys[n.id],g=t.gruplar[0],active=on(n)&&t.islev!=='kapat'
return '<div class="key">'+button('<span>'+(title||label(n))+(numbers?'<small>'+n.id+' · '+t.tus+'. tuş</small>':'')+'</span><b>'+(t.islev==='kapat'?'Kapat':active?'Açık':'Kapalı')+'</b>','key:'+n.id,active?'on':'')+button('Yakından bak','near:'+n.id)+'</div>'+(t.uzun==='dimmer'&&active?'<small>Kısık — Parlak</small><input aria-label="'+label(n)+' gücü" type="range" data-dim="'+g+'" value="'+(dim[g]??100)+'" min="1" max="100">':'')}
let serviceReturn,birdTimer

const advice='Eşyanın arkasındaki prizleri görmek için Eşya düğmesine bas.'
const pathsUI={
 furniture:'M4 10V6Q4 4 6 4H18Q20 4 20 6V10M5 18V20M19 18V20M5 10H2V18H22V10H19V14H5Z',
 bird:'M3 3H21V21H3ZM12 3V14H21M3 10H12',
 heat:'M4 19H17Q21 19 21 15.5T17 12H7Q3 12 3 8.5T7 5H20',
 total:'M4 5H20V19H4ZM4 10H20M4 14H20M10 5V19',
 more:'M4 6H20M4 12H20M4 18H20',
 target:'M12 1V7M12 17V23M1 12H7M17 12H23M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 11V13'
}
function glyph(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" class="glyph"><path d="'+pathsUI[k]+'"/></svg>'}
function ui(){
 let menu=$('#more');if(menu&&!menu.hidden)moreScroll=menu.scrollTop
let scroll=desk.scrollTop,offset=desk.querySelector("main")?.scrollLeft||0
$('#bar').innerHTML=button('Eşya','furniture')+button('Üstten','bird',Q.orbit?'on':'')+button('Yerden ısıtma','heat',heat?'on':'')+button('Özet','total')+button('Diğer','more')+
 '<div id="more" hidden>'+'<header>Diğer'+button('×','more')+'</header>'+'<strong>GÖRÜNÜM</strong>'+button('Gündüz ışığı · '+(day?'açık':'kapalı'),day?'evening':'day')+
 '<p style="max-width:100%;white-space:normal;line-height:1.45;padding:0 10px">'+advice+'</p><label>Eşya görünürlüğü <output>'+Math.round(k*100)+'%</output><input id="furn" type="range" value="'+k*100+'"></label>'+button('Tuş işaretleri · '+(helpers?'açık':'kapalı'),'help')+button(numbers?'Numaraları gizle':'Numaraları göster','numbers')+
 '<span>Priz ve tuş rengi</span>'+['Koyu gri','Mat beyaz','Novella'].map((t,i)=>button(t,'paint:'+i,i===shade?'on':'')).join('')+
 '<strong>BAKIŞLAR</strong>'+['Kapıdan giriş','Yatakta sağda','Yatakta solda','Mutfak tezgâhı','Yataktan banyoya gece yürüyüşü'].map((s,i)=>button(s,'pose:'+i)).join('')+button('Sonraki adım','step')+
 '<strong>NOTLAR</strong>'+button('Not bırak','pin')+button('Sıradaki kararsız yer','review')+button('Listeyi indir','save')+button('Metni kopyala','copy')+
 '<strong>PLAN</strong>'+button('Kat planı','map')+button('Sayım','count')+'<strong>ODA</strong>'+button('Önceki oda','prev')+button('Sonraki oda','next')+button('Çık','exit')+'</div>'
for(let b of document.querySelectorAll('#bar>button')){let a=b.dataset.act;if(pathsUI[a])b.insertAdjacentHTML('afterbegin',glyph(a));if(a==='furniture')b.setAttribute('aria-pressed',String(k>0))}
let opened=[...desk.querySelectorAll('details[open]')].map(d=>d.firstChild.textContent),folded=desk.classList.contains('fold')
let select='<select aria-label="Oda" id="roomB">'+names.map(n=>'<option '+(n===room?'selected':'')+'>'+n+'</option>').join('')+'</select>'
let lit=S.gruplar.filter(g=>state[g.id]).length
desk.innerHTML='<div class="handle">'+(mob||!folded?select:'')+(mob?'<span>'+(lit?'Evde '+lit+' açık':'Işıklar kapalı')+'</span>':'')+button(folded?'Işıklar':mob?'Küçült':'Küçült','fold')+'</div>'+
 '<div class="switchTabs">'+button('Işıklar','lights',just?'':'on')+button('Prizler','sockets',just?'on':'')+'</div>'+
 (heat?'<section class="heatPanel">'+zones.map((n,i)=>button(label(n),'zone:'+(i+1),hot===i+1?'on':'')).join('')+'<p>Kumandalar çamaşırda durur. Isı ölçer ucu odaya konur.</p><p>Balkon ayrı devre, dolaptan kısılabilir.</p><p>Boru yolu öneridir, tesisatı usta belirler.</p></section>':'')+
 (just?'<main class="sockets">'+names.map(name=>{let a=N.filter(n=>n.oda===name&&n.tur==='Priz');return '<section><h3>'+name+' · '+a.length+'</h3>'+a.map(n=>button(label(n),'near:'+n.id)).join('')+'</section>'}).join('')+'</main>':''+grouped()+'<nav>'+button('Odadakileri söndür','clear')+button(loopRoom===room?'İleri':'Sırayla dene','tour')+button('Odaya dön','home')+'</nav>'+
 localGroups().filter(g=>g.tetik==='kapak').map(g=>button(g.ad+(lids[g.id]?' · Kapağı kapat':' · Kapağı aç'),'lid:'+g.id,state[g.id]?'on':'')).join('')+
 (room==='Mutfak'?button('Kahve kapağı','coffee')+button(Q.serviceB.visible?'Servis için çekmeceyi çıkar':'Çekmeceyi tak','service'):'')+fold('Prizler',sockets().map(n=>button(label(n)+(numbers?' · '+n.id+' · '+vertical(n):''),'near:'+n.id)).join(''))+
 (room==='Çamaşır'&&!heat?fold('Isıtma kumandaları',zones.map(n=>button(label(n),'near:'+n.id)).join('')):'')+fold('Açık ışıklar',summary())+fold('Tüm ölçüler',N.filter(n=>n.oda===room&&publicPoint(n)).map(n=>button(label(n),(devices.items[n.id]?'near:':'locate:')+n.id)).join(''))
 )
 for(let d of desk.querySelectorAll('details'))if(opened.includes(d.firstChild.textContent)&&d.firstChild.textContent!=='Diğer tuşlar')d.open=true
 if(moreOpen){$('#more').hidden=false;$('#more').style.maxHeight=(H-65-(mob?desk.offsetHeight:0))+'px';$('#more').scrollTop=moreScroll}
 if(near&&selected)desk.querySelectorAll('[data-act="near:'+selected.id+'"],[data-act="locate:'+selected.id+'"]').forEach(b=>b.classList.add('target'))
 desk.scrollTop=scroll;desk.querySelector("main").scrollLeft=offset;plan();detail()
}
function reach(n){let eye=near&&window.lastEye?.y===65?window.lastEye:cam.position;if(near&&eye.y!==65)return n.oda==="Ebeveyn"?"Yatarken erişimi görmek için önce yatak bakışını seç":"Yakın görünüm";let d=Math.hypot(n.x+eye.x,n.y+eye.z,n.z-eye.y+15);return (d<=65?'✓ uzanınca erişilir':(d/100).toFixed(1).replace('.',',')+' m · kalkmak gerekir')+' · kol erişimi 65 cm kabul edildi'}
function detail(){
 let n=selected,el=$('#detail');if(!n){el.innerHTML='';return}
 let g=groupFor(n)[0]
 el.innerHTML='<div class="line"><h2>'+label(n)+'</h2>'+button('×','close')+'</div><strong>'+vertical(n)+'</strong><p>'+measure(n).info+'</p>'+sectionView(n)+(g?button(state[g]?'Kapat':'Aç',keys[n.id]?'key:'+n.id:'lamp:'+g):'')+'<textarea id="note" placeholder="Not">'+esc(notes[n.id]?.not)+'</textarea>'
 if(near&&devices.items[n.id])el.querySelector('.section')?.replaceWith(zoomView)
}
let sonPoz=null // Boyut değişince sahne kamerayı kendi başına taşır; son gerçek yeri burada tut
let previousBird,orbitFrame
function fitBird(reset=false){
 const rect=desk.getBoundingClientRect(),portrait=W<=700&&H>W
 const l=portrait||desk.classList.contains('fold')?0:rect.right,t=62,w=W-l,h=(portrait?rect.top:H)-t
 const d=Q.dolly,v=Q.turnView
 d.setViewOffset(W,H,-l/2,(H-h)/2-t,W,H)
 const fit=Math.max(1620*H/h,1510*H/w)/.61+400
 v.dist=reset?fit:v.dist*fit/v.fit;v.fit=fit
}
function bird(){
 clearTimeout(birdTimer);$('#birdTip').hidden=true
 if(serviceReturn)serviceReturn()
 intro=false;$('#invite').hidden=true
 if(Q.orbit){previousBird();document.body.classList.remove('bird');ui();return render(true)}
 cancelAnimationFrame(anim);cancelAnimationFrame(raf);cancelAnimationFrame(riseFrame);raf=riseFrame=0;held.clear();vx1=vy1=turn=ix=iy=0;window.movingB=false
 const prevRoom=room,restore=Q.saveView(),eye=cam.clone(),old=selected,was=near,bg=E.scene.background,ex=r.toneMappingExposure
 previousBird=()=>{room=prevRoom;zone(zoneId(room));restore();cam.copy(eye);selected=old;near=was;E.scene.background=bg;r.toneMappingExposure=ex}
 near=false;selected=null;placing=false;$('#planBox').innerHTML='';Q.around();r.toneMappingExposure=ex
 $('#birdTip').hidden=false;birdTimer=setTimeout(()=>$('#birdTip').hidden=true,3000)
 document.body.classList.add('bird');ui();Q.turnView.az=.29;Q.turnView.el=1.19;fitBird(true);render(true)
}
cv.addEventListener('pointerdown',e=>{
 let found=heatHits.find(h=>Math.abs(h.a-e.clientX)<22&&Math.abs(h.b-e.clientY)<22)
 if(found){e.stopImmediatePropagation();act('zone:'+found.t)}
},true)
Q.bindOrbit(cv,()=>{if(!orbitFrame)orbitFrame=requestAnimationFrame(()=>{orbitFrame=0;if(Q.orbit){moving();render(true)}})},z=>{let n=names.find(n=>zoneId(n)===z);if(n){bird();go(n)}})
function render(fresh=false){
 if(Q.orbit){Q.placeDolly();cam.copy(Q.dolly);cam.updateMatrixWorld()}
 else
 if(innerWidth===W&&!near)sonPoz=[-cam.position.x,-cam.position.z,160,-cam.rotation.y,cam.rotation.x]

 if(!Q.orbit&&near&&framing){
 cam.near=Math.max(2,(framing.d-36)*(framing.progress??1));cam.setViewOffset(W,H,W/2-framing.mx,H/2-framing.my,W,H)
 }else if(!Q.orbit&&framing){framing=null;cam.near=returnTo?.eye.near||2;cam.clearViewOffset()}
 Q.nightTrimB.visible=!only
 for(const body of Q.nightTrimB.children)body.visible=!day||body.userData.surface
 Q.plantRoom.visible=heat||!only&&!near&&k>0;Q.radiant.visible=heat&&!near
 Q.fixturesB.visible=!only
 Q.air.visible=!near&&!only&&k>0
 for(let n of N)if(devices.items[n.id])devices.items[n.id].b.parent.visible=publicPoint(n)&&(n.durum!=='oneri'||proposal)&&(!only||n.tur!=='Hat'||selected===n)
 // Cihaz dokusunu ana ölçüden bağımsız çözünürlükte örnekle.
 const focus=near&&framing?.scale&&framing.progress===1&&devices.items[selected?.id]?.f
 if(focus){
  cam.updateMatrixWorld()
  const [px,py]=point(focus),ratio=(mob?12:24)/framing.scale
  cam.setViewOffset(W,H,W/2-framing.mx+px-W/(2*ratio),H/2-framing.my+py-H/(2*ratio),W/ratio,H/ratio)
 }
 u.day.value=+(only||day||near);if(Q.orbit||fresh )capture(near?0:k)
 update(room,only?{}:state,names,zoneId);u.day.value=Q.orbit&&!day&&!only ? .025 : +(only||day||near)
 light(Q.orbit&&!day&&!only ? 1.38 : 1,near?0:k)
 if(near&&selected)inset(selected)
 if(focus)cam.setViewOffset(W,H,W/2-framing.mx,H/2-framing.my,W,H)
 overlay()
}
function point(n){return project(n.x,n.y,n.z)}
// Görüş testi yalnız gözün konumu değişirse yenilenir.
const candidates=N.filter(publicPoint)
let lastEye='',visiblePoints=[],barePoints=[]
function sight(){
 const ox=-cam.position.x,oy=-cam.position.z,oz=cam.position.y
 let key=[ox,oy,oz,proposal].join('/')
 if(key===lastEye)return visiblePoints
 lastEye=key
 visiblePoints=candidates.filter(n=>{
 if(!proposal&&n.durum==='oneri')return false
 const dx=n.x-ox,dy=n.y-oy
 for(const w of P.walls){
 if(w.id==='K'&&n.id==='40'&&oy<1235)continue
 const h=w.axis==='x',u=((w.a0+w.a1)/2-(h?oy:ox))/(h?dy:dx)
 if(!(u>0&&u<.99999))continue
 const a=h?ox+dx*u:oy+dy*u,z=oz+(n.z-oz)*u
 if(a<=w.r0||a>=w.r1||w.id.startsWith('PR')&&z>110)continue
 if(!w.ops.some(o=>a>o.r0&&a<o.r1&&z>=o.sill&&z<=o.head&&o.id!=='DKAPI'&&!o.closed))return false
 }
 for(const c of P.cols){
 let a=(c.x0-ox)/dx,b=(c.x1-ox)/dx,l=(c.y0-oy)/dy,r=(c.y1-oy)/dy
 if(Math.max(0,Math.min(a,b),Math.min(l,r))<Math.min(.9999,Math.max(a,b),Math.max(l,r)))return false
 }
 return true
 })
 barePoints=visiblePoints.filter(n=>!n.grup)
 return visiblePoints
}
const itemOf=n=>n&&(devices.items[n.id]||Q.nights[n.id])
let touchTimer,started=false
for(const type of ['pointerdown','keydown','wheel'])document.addEventListener(type,()=>{started=true},{capture:true,once:true})
function edgeText(n){
 const a=measure(n)
 if(a.limits)return a.text
 if(floorPoint(n))return (a.edge.x<n.x?'Doğu':'Batı')+' duvarından '+fmt(a.d)
 const f=itemOf(n).f,side=(a.edge.x-a.p.x)*f.dy-(a.edge.y-a.p.y)*f.dx<0?'Soldaki':'Sağdaki'
 const noun=/kolon/i.test(a.t)?'kolondan':/penceresi/.test(a.t)?'pencere boşluğundan':/kapısı/.test(a.t)?'kapı boşluğundan':'duvardan'
 const origin=['307','308','309'].includes(n.id)?'Güney duvarından':side+' '+noun
 return origin+' '+fmt(a.d)+(f.units>1?' · ilk kutu':'')
}
let pinned=null,lastKey='',lastTap=-Infinity
// Hücre sınırları çerçevenin yerel ekseninde. Dikey takımlar da aynı dönüşümden geçer.
function cell(n){
 const item=itemOf(n)
 if(!item)return
 const {b,f}=item,half=[0,4.04,7.595,11.17,14.735,18.3][f.units],x=b.position.x
 let l=-half,r=half,h=4.04,gap=Infinity
 const screen=(u,v)=>{let p=new Q.threeB.Vector3(u,v,b.position.z).applyMatrix4(b.parent.matrixWorld).project(cam);return [(1+p.x)*W/2,(1-p.y)*H/2]}
 const [cx,cy]=screen(x,0)
 for(const i of f.nodes)if(i!==n){
  let u=devices.items[i.id].b.position.x,[a,c]=screen(u,0)
  gap=Math.min(gap,Math.hypot(a-cx,c-cy))
  if(u<x)l=Math.max(l,(u+x)/2)
  else r=Math.min(r,(u+x)/2)
 }
 if(n.grup==='HG'){l=-6;r=6}
 if(n.yedek)r=x+1.375
 if(n.id==='62'){l=-2.3;r=2.3;h=.85}
 return {quad:[screen(l,-h),screen(r,-h),screen(r,h),screen(l,h)],gap}
}
function annotate(n){
 delete cv.dataset.tip
 const p=hits.find(p=>p.n===n&&p.quad)
 if(!p)return
 const sub=edgeText(n);cv.dataset.tip=n.id
 const ys=p.quad.map(v=>v[1]),text=label(n)+' · '+vertical(n)
 ctx.save();ctx.font='500 '+(mob?12:14)+'px Arial';ctx.textAlign='center'
 const left=mob||desk.classList.contains('fold')?5:desk.offsetWidth+8
 const w=Math.min(W-left-6,Math.max(ctx.measureText(text).width,ctx.measureText(sub).width)+22),x=Math.min(W-w/2-4,Math.max(left+w/2,p.x))
 for(const other of hits)if(other.quad&&other!==p&&itemOf(other.n)?.f===itemOf(n)?.f)ys.push(...other.quad.map(v=>v[1]))
 let y=Math.min(...ys)-36
 if(y<92)y=Math.max(...ys)+36
 y=Math.min(H-(mob?desk.offsetHeight:0)-30,y)
 ctx.fillStyle='#15243af5';ctx.beginPath();ctx.roundRect(x-w/2,y-24,w,48,7);ctx.fill()
 ctx.fillStyle='white';ctx.fillText(text,x,y-9,w-14);ctx.fillStyle='#c5d9eb';ctx.fillText(sub,x,y+10,w-14);ctx.restore()
}
function overlay(){
 delete cv.dataset.tip;ctx.clearRect(0,0,W,H);hits=[];heating();if(Q.orbit)return;ctx.font='500 13px Arial';ctx.textBaseline='middle'
 if(serviceReturn){
 ctx.save();ctx.font='500 '+(W<600?11:14)+'px Arial';ctx.textAlign='center'
 ;['74','73','75'].forEach((id,i)=>{
 const n=ns[id],[x,y,z]=point(n),t=label(n),w=ctx.measureText(t).width+16
 if(z>=1)return
 const tx=Math.max(w/2+6,Math.min(W-w/2-6,W*(.2+i*.2))),ty=Math.max(80,y-W*.06-48-(W<600&&i%2===0?39:0))
 ctx.strokeStyle='#9ED6DA';ctx.beginPath();ctx.moveTo(x,y-W*.041);ctx.lineTo(tx,ty+15);ctx.stroke()
 ctx.fillStyle='#0f1719';ctx.fillRect(tx-w/2,ty-15,w,30);ctx.fillStyle='#fff';ctx.fillText(t,tx,ty)
 const area=cell(n)
 hits.push({x,y,n,...area})
 ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fillStyle=pinned===n?'#008aff':'white';ctx.fill()
 if(hover===n){ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.strokeStyle='white';ctx.stroke()}
 });ctx.restore();annotate(hover||pinned);return
 }
 if(near&&selected&&framing&&!framing.detail)return elevation(selected)
 if(selected&&!framing?.detail)dimensions(selected)
 let boxes=[],labels=[],list=near?current():sight();if(only&&!near)list=barePoints
 if(Math.abs(cam.position.y-65)<.01){ctx.strokeStyle='#ffd892';ctx.beginPath();ctx.arc(W/2,H*.77,55,Math.PI*1.18,Math.PI*1.82);ctx.stroke()}
 if(just&&!near)list=list.filter(n=>n.tur==="Priz");if(near){list=list.filter(n=>devices.items[n.id]?.f===devices.items[selected?.id]?.f&&devices.items[n.id])}
 for(let n of list){
 const item=itemOf(n),mat=item?.b.matrixWorld.elements
 const [px,py,z]=mat?project(-mat[12],-mat[14],mat[13]):point(n)
 if(z>1||z< -1||px<0||px>W||py<0||py>H)continue
 const local=n.oda===room||(['Salon','Mutfak'].includes(room)&&['Salon','Mutfak'].includes(n.oda))
 const area=cell(n)
 if(area&&!near){
  const f=item.f,front=(-cam.position.x-f.x)*f.dx+(-cam.position.z-f.y)*f.dy>0
  if(!front||!item.seen&&!(n.id==='118'&&hover===n))continue
 }
 if(!area&&!near&&!local&&hover!==n&&pinned!==n&&popup!==n){
  hits.push({x:px,y:py,n,...area,remote:true})
  continue
 }
 let x=px,y=py,t=keys[n.id],a=on(n)&&t?.islev!=='kapat',d=cam.position.distanceTo({x:-n.x,y:n.z,z:-n.y}),s=Math.max(5,Math.min(66,4*H*cam.projectionMatrix.elements[5]/d))
 ctx.save();ctx.translate(x,y);ctx.fillStyle=a?'#ffe2a3':'#d4d9d8';ctx.strokeStyle='#293732';ctx.lineWidth=1
 if(n.tur==='termostat'){
 let size=Math.max(14,s*1.3);ctx.fillStyle='#11232d';ctx.fillRect(-size/2,-size*.61,size,size)
 ctx.font='bold '+size*.88+'px Arial';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText(String(+n.id-329),0,-size*.08)
 }
 if(n.grup&&!Q.nights[n.id]){if(n.son&&!["ALT","KLED"].includes(n.grup)){ctx.restore();continue}
 if(!k&&!only&&['ALT','KLED'].includes(n.grup)){ctx.strokeStyle=a?'#ffe5af':'#eff6f6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-32,0);ctx.lineTo(32,0);ctx.stroke()}
 if(a&&(n.son||selected===n)){ctx.shadowColor='#ffca7e';ctx.shadowBlur=13;ctx.lineWidth=3;ctx.strokeStyle='#ffedbd';if(n.son){let b=project(...n.son);if(b[2]<1){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(b[0]-x,b[1]-y);ctx.stroke()}}if(!n.son){ctx.beginPath();ctx.arc(0,0,3,0,7);ctx.fill()}}
 
 }else{
 if(area||helpers||near||just||hover===n||a||selected===n){
 let f=itemOf(n)?.f
 
 if(f){
 const radius=Math.max(2,Math.min(5,s*.16,area.gap*.42))
 ctx.beginPath();ctx.arc(0,0,radius,0,7)
 ctx.fillStyle=a||n.tur==='Priz'&&pinned===n?'#008aff':'#fff';ctx.fill()
 ctx.strokeStyle='#163249';ctx.lineWidth=.7;ctx.stroke()
 if(hover===n){ctx.beginPath();ctx.arc(0,0,radius+2,0,7);ctx.strokeStyle='white';ctx.lineWidth=1.4;ctx.stroke()}
 }
 }
 }
 ctx.restore()
 if(!n.grup||groups[n.grup]?.tetik!=="kapak")hits.push({x,y,n,...area});if(area&&(!just&&!only||hover||pinned))continue;if(near||intro&&hover!==n&&!just||n===selected||itemOf(hover)||pinned)continue
 if(only&&n.id==='62'||n.grup==='KLED'&&only)continue
 if(pulse?.id==='310'&&n.grup==='L4'||k<1&&d>55&&['73','74','75','77'].includes(n.id)||notes[n.id]||just||only||hover===n||groups[n.grup]?.tetik==="kapak"&&k>0&&d<180||selected&&n!==selected&&groupFor(n).some(g=>groupFor(selected).includes(g))||Math.abs(cam.position.y-65)<.01&&d<120&&Math.hypot(x-W/2,y-H/2)<H*.16||!k&&['ALT','KLED'].includes(n.grup)){
 let str=(pulse?.id==='310'&&n.grup==='L4'&&!numbers?n.id+' · ':'')+(notes[n.id]?notes[n.id].isaret+' · ':'')+label(n)+(numbers?'  '+n.id:'')+(Math.abs(cam.position.y-65)<.01&&!n.grup?(Math.hypot(n.x+cam.position.x,n.y+cam.position.z,n.z-50)<=65?' ✓':' · uzak'):'')+(groups[n.grup]?.tetik==='kapak'?' · kapak açılınca yanar':''),w=ctx.measureText(str).width+18,bx=Math.max(!mob&&!desk.classList.contains('fold')?308:4,Math.min(W-w-4,x-w/2)),by=y-43-(t?Math.min(30,s):0)-(Math.abs(cam.position.y-65)<.01?84:0)
 const compact=desk.classList.contains('fold'),left=mob&&H>500?6:compact?82:desk.offsetWidth+6,top=cv.getBoundingClientRect().top
 const high=H-(mob&&H>500?desk.offsetHeight:5)-top-32
 bx=Math.max(left,bx);by=Math.max((mob?128:78)-top,by)
 if(!mob&&bx+w>W-128&&by<168)bx=W-w-130
 const device=['73','74','75','77'].includes(n.id)
 if(device){
 let gap=Math.max(31,Math.min(86,s+15)),right=x+gap+w<W
 bx=right?x+gap:x-gap-w
 by=y-14+(n.id==='73'?15:n.id==='74'?-15:0)
 bx=Math.max(left,Math.min(W-w-5,bx))
 }
 let fit=false,start=by
 for(let step=0;step<15;step++){
 by=start+Math.ceil(step/2)*(step%2?1:-1)*35
 if(by<62-top||by>high||boxes.some(([l,b,r])=>bx<r+4&&bx+w+4>l&&Math.abs(by-b)<33))continue
 fit=true;break
 }
 if((!fit||bx+w>W-2)&&hover!==n)continue;if(hover===n){by=Math.min(high,Math.max(65-top,start));bx=Math.max(3,Math.min(W-w-4,bx))}
 if(['71','72','122','259','60'].includes(n.id)){
 if(x<left)continue
 ctx.save();ctx.strokeStyle='#244344';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(bx+w/2,by+14);ctx.stroke();ctx.restore()}
 if(device){
 ctx.save();ctx.strokeStyle=day||only?'#37413d':'#f2ead2';ctx.lineWidth=1
 ctx.beginPath();ctx.arc(x,y,Math.max(9,s*.83),0,Math.PI*2);ctx.stroke()
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(bx+w/2,by+14);ctx.stroke();ctx.restore()
 }
 boxes.push([bx,by,bx+w]);labels.push(()=>{ctx.fillStyle=a?'#87c4ff':'#15243af2';ctx.beginPath();ctx.roundRect(bx,by,w,28,7);ctx.fill();ctx.fillStyle=a?'#23291b':'white';ctx.fillText(str,bx+9,by+14);})
 }}
 if(pulse){
 let hit=hits.find(h=>h.n===pulse&&!h.w)
 if(!hit){
 const target=ns[groups[keys[pulse.id].gruplar[0]].armaturler[0]], [x,y,z]=point(target)
 let a=Math.atan2(y-H/2,x-W/2)+(z>1?Math.PI:0)
 ctx.save();ctx.translate(W/2+Math.cos(a)*W*.24,H/2+Math.sin(a)*H*.28);ctx.rotate(a);ctx.fillStyle='#61b9ff';ctx.font='20px Arial';ctx.fillText('→',-7,0);ctx.restore()}
 if(hit){ctx.save();
 ctx.strokeStyle='#56baff';ctx.lineWidth=1
 let pointed=false;for(let i of groups[keys[pulse.id].gruplar[0]].armaturler){
 let n=ns[i],[x,y,z]=point(n)
 if(!publicPoint(n))continue;if(z>1||x<0||x>W||y<0||y>H){
 if(pointed)continue;pointed=true;let a=Math.atan2(y-hit.y,x-hit.x)+(z>1?Math.PI:0)
 ctx.save();ctx.translate(hit.x+21*Math.cos(a),hit.y+21*Math.sin(a));ctx.rotate(a);ctx.fillStyle='#61b9ff';ctx.fillText('→',-6,0);ctx.restore();continue}
 ctx.beginPath();ctx.moveTo(hit.x,hit.y);ctx.lineTo(x,y);ctx.stroke();ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.stroke()
 }ctx.restore()}}
 if(started||hover||pulse)labels.forEach(f=>f());if(!near)annotate(hover||pinned);for(let v of Object.values(notes))if(!ns[v.id]&&v.oda===room&&String(v.id).startsWith('i')){let [x,y,z]=project(v.x,v.y,v.hamZ-S.pay);if(z<1){ctx.fillStyle="#ffc473";ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill()}}
}
// Ortak hol ve kapı eşikleri. Dallar odadan salona doğru sıralı.
const centerB=id=>{const w=P.walls.find(w=>w.id===id);return (w.a0+w.a1)/2}
const hall=[405,766],south=[405,890],entry=[450,585],salon=[450,460]
const paths={Hol:[],Ebeveyn:[[565,890],[centerB('D6'),890],south,hall],Çocuk:[[249,890],[centerB('D2'),890],south,hall],Banyo:[[356,989],[356,centerB('D5')],[356,890],south,hall],Çamaşır:[[266,766],[centerB('D2'),766],hall],Salon:[salon,[450,centerB('D1')],entry,hall],Mutfak:[[153,512],[343,505],salon,[450,centerB('D1')],entry,hall],Balkon:[[564,78],[565,144],[565,218],salon,[450,centerB('D1')],entry,hall]}
function route(from,to){
 if(from===to)return []
 let a=paths[from].slice(),b=paths[to].slice(),pivot
 while(a.length&&b.length&&a.at(-1).every((v,i)=>v===b.at(-1)[i])){pivot=a.pop();b.pop()}
 return [...a,...(pivot?[pivot]:[]),...b.reverse()]
}
// Geniş bakış: yatayda en az 120°, dik telefonda 88° görülür. Yakın bakış (ölçü kartı) bozulmasın diye 68 kalır.
const yatayAci=W>H?120:88,GENIS=Math.min(118,Math.max(84,2*Math.atan(Math.tan(yatayAci*Math.PI/360)/(W/H))*180/Math.PI))
function aim([x,y,z,a,h],ms=0,via=[],walking=false){
 if(!walking){cancelAnimationFrame(riseFrame);riseFrame=0}
 const startFov=cam.fov,endFov=near?68:GENIS

 if(ms&&matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelector('iframe').animate([{opacity:0},{opacity:1}],200);ms=0}
 cancelAnimationFrame(anim);let start=performance.now(),old=cam.position.clone(),yaw=cam.rotation.y,tilt=cam.rotation.x,delta=Math.atan2(Math.sin(-a-yaw),Math.cos(-a-yaw))
 // Hol ve salonun merkezini yalnız içinden geçerken kullan.
 if(via.length>1){
  if(via[0]===hall||via[0]===salon)via=via.slice(1)
  if(via.at(-1)===hall||via.at(-1)===salon)via=via.slice(0,-1)
 }
 const routePoints=[old,...via.map(([x,y])=>old.clone().set(-x,160,-y)),old.clone().set(-x,z,-y)]
 // Eşiklerde yönü en fazla 8 cm içinde yumuşat.
 const points=[old]
 for(let j=1;j<routePoints.length-1;j++){
  const p=routePoints[j],edge=q=>p.clone().lerp(q,Math.min(.35,8/Math.max(.01,p.distanceTo(q))))
  const l=edge(routePoints[j-1]),r=edge(routePoints[j+1])
  for(let i=0;i<=6;i++){
   const u=i/6
   points.push(l.clone().lerp(p,u).lerp(p.clone().lerp(r,u),u))
  }
 }
 points.push(routePoints.at(-1))
 let lengths=points.slice(1).map((p,i)=>p.distanceTo(points[i])),total=lengths.reduce((a,b)=>a+b,0)
 window.movingB=true
 function tick(now){
 let t=ms?Math.min(1,Math.max(0,(now-start)/ms)):1
 t=t*t*(3-2*t)
 let dist=t*total,i=0
 while(i<lengths.length-1&&dist>lengths[i])dist-=lengths[i++]
 cam.position.copy(points[i]).lerp(points[i+1],lengths[i]?dist/lengths[i]:1)
 if(walking&&riseFrame)cam.position.y=eyeAt(now)
 if(!intro){cam.fov=startFov+(endFov-startFov)*t;cam.updateProjectionMatrix()}
 if(near&&framing)framing.progress=t*t*t*t;cam.rotation.set(tilt+(h-tilt)*t,yaw+delta*t,0,'YXZ');render(true);if(t<1)anim=requestAnimationFrame(tick);else{window.movingB=false;ui()}}tick(start)
}
let localFocus=null
function go(n,pose=rooms[n],ms=0){
 pinned=hover=null
 if(serviceReturn)serviceReturn()
 if(n!=='Hol'&&intro){intro=false;$('#invite').hidden=true}
 autoPitch=null;glide=null;pulse=null;if(popup)hideKeys()
 localFocus=null
 if(ms>1000)ms=room===n?700:route(room,n).length<=5?1280:2220
 let via=ms&&room!==n?route(room,n):[]
 clearTimeout(timer);$('#msg').textContent=''
 if(k===.35)k=1;if(n!==room){loopRoom=null;stepIndex=-1}near=false;room=n;zone(zoneId(room));selected=hover=null;home=rooms[n];desk.scrollTop=0;$('#planBox').innerHTML='';if(mob&&!intro)desk.className='fold';aim(pose,ms,via);ui()
}
function see(n){
 if(room!==n.oda)go(n.oda)
 selected=n;if(!only&&k>0)k=.35
 let x=-cam.position.x,y=-cam.position.z,z=160
 let a=Math.atan2(x-n.x,n.y-y),h=Math.atan2(n.z-z,Math.hypot(x-n.x,y-n.y))
 if(mob)desk.className='fold'
 aim([x,y,z,a,h],350);ui()
}
function hinge(g){
 const leaves=Q.lidsB[groups[g].kapak]||[],start=performance.now(),end=lids[g]?1:0
 let from=leaves.map(l=>l.axis?l.pivot.position[l.axis]:l.pivot.rotation.y)
 function next(now){let t=Math.min(1,(now-start)/250);leaves[0]?.reveal?.(end?t:1-t);leaves.forEach(({pivot,sign,axis,travel},j)=>axis?pivot.position[axis]=from[j]+(travel*end-from[j])*t:pivot.rotation.y=from[j]+(sign*end*(g==="CD"?1.15:1.396)-from[j])*t);render(true);if(t<1)requestAnimationFrame(next)}
 requestAnimationFrame(next)
}
function toggle(g){if(groups[g].tetik==='kapak'){lids[g]=!lids[g];state[g]=+lids[g];hinge(g);clearTimeout(auto[g]);if(lids[g])auto[g]=setTimeout(()=>{if(lids[g]){toggle(g);ui()}},6000)}else state[g]=state[g]?0:(dim[g]||100)/100}
const nisInfo="Banyo orta ışığı, duş nişi ve WC nişi LED'leri birlikte yanar."
document.addEventListener('pointerover',e=>{if(e.target.closest('[data-act="key:310"],[for="switch310"]'))msg(nisInfo)})
function press(id,long=false,card=false){
 if(shutting)return
 intro=false;$('#invite').hidden=true
 const n=ns[id],g=keys[id].gruplar[0],key=Q.keysB[id]
 toggle(g);pulse=n;clearTimeout(flashTimer);flashTimer=setTimeout(()=>{pulse=null;overlay()},1500)
 key.rotation.x=.14;render(true);ui();setTimeout(()=>{key.rotation.x=0;render(true)},140)
 if(id==='310')msg(nisInfo);else if(card||!hover&&!pinned)msg(label(n)+' · '+(state[g]?'Açık':'Kapalı'))
}
function lightView(g,n){
 let p=({L0:[448,456],L1:[144,508],L2:[404,594],L3:[259,757],IS:[69,757],L4:[357,973],L5:[246,883],L6:[563,898],L7:[674,39],TVL:[634,335],KLED:[144,237],ALT:[158,390],AY:[348,1041],AP1:[657,984],AP2:[747,984],SF:[636,1010],S1:[450,459],S2:[515,459],M1:[158,485],M2:[164,439],H1:[400,796],H2:[402,795],SLED:[579,421],MLED:[164,476],HLED:[408,786],CG:[162,970],HG:[401,784]})[g]||rooms[n.oda]
 let x=n.x,y=n.y,z=n.z
 if(n.son){x=(x+n.son[0])/2;y=(y+n.son[1])/2}
 let eye=160;return [p[0],p[1],eye,Math.atan2(p[0]-x,y-p[1]),Math.atan2(z-eye,Math.hypot(x-p[0],y-p[1]))*.63]
}
function store(){localStorage.setItem('y40_prova_v1',JSON.stringify(marks));ui()}
const path=[[798,890,65,-2.98,.40],[571,899,160,1.57,-.1],[415,890,160,.5,-.16],[352,992,160,-.2,-.14]]
function stage(){go(['Ebeveyn','Ebeveyn','Hol','Banyo'][night],path[night],800);setTimeout(()=>{let gl=r.getContext(),probe=()=>[.33,.5,.67].map(x=>{let b=new Uint8Array(4);gl.readPixels(Math.floor(W*x),Math.floor(H*.2),1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);return b[0]*.2126+b[1]*.7152+b[2]*.0722});light(0,k);let base=probe();light(1,k);if(probe().every((v,i)=>v-base[i]<15))msg('Bu adımda açık ışık yok')},900)}
function mode(i){const wasOnly=only;near=false;only=i===2;k=i===0?1:0;selected=null;render(true);ui()}
function act(code,long=false){
 if(code==='total'||code==='count')return totals()
 if(code==='heat'){if(!heat&&near)act('close');heat=!heat;hot=0;desk.scrollTop=0;ui();return render(true)}
 if(code.startsWith('zone:')){hot=+code.split(':')[1];ui();return overlay()}
 if(['sockets','lights','just'].includes(code)){just=code==='just'?!just:code==='sockets';desk.scrollTop=0;ui();return overlay()}
 if(!code.startsWith('key:')){pulse=null;hideKeys()}let [a,v]=code.split(':'),n=ns[v]
 if(intro&&a!=='key'){intro=false;$('#invite').hidden=true;overlay()}
 if(a==='more'){let m=$('#more');m.hidden=!m.hidden;moreOpen=!m.hidden;if(!m.hidden){m.style.maxHeight=((W<=700&&H>W?desk.getBoundingClientRect().top:H)-m.getBoundingClientRect().top-8)+'px';m.scrollTop=0};return}
 if(a==='bird')return bird()
 if(Q.orbit&&['near','home','pin','pose','step','next','prev','review','map','locate','show','cross'].includes(a))bird()
 if(Q.orbit&&a==='room'){bird();return go(v)}
 if(a==='service'){
 if(Q.orbit)bird()
 if(serviceReturn)return serviceReturn()
 const eye=cam.clone(),before=[k,only,near,selected,desk.className,desk.scrollTop]
 go('Mutfak',[82,471,35,Math.PI/2,0])
 serviceReturn=()=>{serviceReturn=null;Q.serviceB.visible=true;cancelAnimationFrame(anim);[k,only,near,selected,desk.className]=before;cam.copy(eye);cam.updateMatrixWorld();ui();desk.scrollTop=before[5];render(true)}
 Q.serviceB.visible=false;k=1;only=false;desk.className='fold'
 cam.fov=360/Math.PI*Math.atan(44/.47/164/cam.aspect);cam.updateProjectionMatrix();ui();return render(true)}
 if(serviceReturn&&['near','pose','home','next','prev','room','step','review'].includes(a))serviceReturn()
 if(a==='coffee'){let l=Q.lidsB.Kahve[0];l.pivot.rotation.y=l.pivot.rotation.y?0:-1.48;return render(true)}
 if(a==='inside'){inside=!inside;detail();return overlay()}
 if(a==='furniture'){k=k?0:1;render(true);return ui()}
 if(a==='numbers')numbers=!numbers
 if(a==='off'){if(lids[v])toggle(v);state[v]=0;render();return ui()}
 if(a==='proposal'){proposal=!proposal;
 if(proposal&&room==='Ebeveyn'&&!near){if(mob)desk.className='fold';aim([700,1128,160,Math.PI,-.23],650)}
 if(!proposal&&selected?.durum==='oneri')selected=null}
 if(a==='help')helpers=!helpers
 if(a==='review'){for(let i=0;i<count();i++){cursor=(cursor+1)%count();if(!notes[review[cursor].id])return closeUp(review[cursor])}return msg('Hepsi işaretlendi')}
 if(a==='cross'){
 const options=S.anahtarlar.filter(t=>t.islev!=='kapat'&&t.gruplar.includes(v))
 const t=options[(options.findIndex(t=>selected?.id===t.id)+1)%options.length]
 return closeUp(ns[t.id])
 }
 if(a==='count')return inventory()
 if(a==='tour'){day=false;return tour()}
 if(a==='near')return closeUp(n)
 if(a==='locate')return closeUp(n)
 if(a==='paint'){shade=+v;devices.paint(shade)}
 if(a==='key')return press(v,long,true)
 if(a==='room'){hideKeys();go(v,only&&v==='Banyo'?[389,1080,160,Math.atan2(389-ns[310].x,ns[310].y-1080),-.25]:rooms[v],1700);home=rooms[v];return}
 if(a==='mode'){if(near){near=false;aim(home)}if(mob)desk.className='fold';return mode(+v)}
 if(a==='show')return closeUp(n)
 if(a==='day'||a==='evening'){day=a==='day';only=false;u.day.value=+day}
 if(a==='exit'){if(document.referrer.startsWith(location.origin)&&history.length>1)history.back();else location.href='./';return}
 if(a==='next'||a==='prev')return act('room:'+names[(names.indexOf(room)+(a==='prev'?-1:1)+names.length)%names.length])
 if(a==='map'){if(mob&&!$('#planBox').innerHTML){desk.className='fold';ui()}$('#planBox').innerHTML=$('#planBox').innerHTML?'':'<svg viewBox="-20 -90 930 1400">'+plan()+'</svg>';return}
 if(a==='fold'){$('#msg').textContent='';desk.className=desk.classList.contains('fold')?(mob?'full':''):'fold';desk.scrollTop=0;ui();if(Q.orbit){fitBird();render(true)}return}
 if(a==='close'&&near&&returnTo)return closeUp(selected);if(a==='close'&&near){near=false;selected=null;inside=false;ui();return aim(home,400)}
 if(a==='close'){inside=false;placing=false;selected=null;k=only||k===0?0:1}
 if(a==='clear'){localGroups().forEach(({id})=>{if(lids[id])toggle(id);state[id]=0})}
 if(a==='all'){let all=S.anahtarlar.find(t=>t.islev==='kapat');if(all)return press(all.id);Object.keys(state).forEach(g=>state[g]=0)}
 if(a==='home'){localFocus=null;near=false;selected=null;if(k===.35)k=1;return aim(home,600)}
 if(a==='lamp'||a==='lid'){let n=controls(v)[0];if(n)return press(n.id);toggle(v);render(true);return ui()}
 if(a==='pose'){desk.className='fold';near=false;if(+v===4){night=0;stage();return msg('Yatakta sağda · 65 cm')}go(+v===3?'Mutfak':'Ebeveyn',[[580,912,160,3.08,-.48],path[0],[606,890,65,2.98,.40],[157,442,160,1.63,-.30]][v],800);if(+v===1||+v===2)msg((+v===1?'Yatakta sağda':'Yatakta solda')+' · 65 cm');return}
 if(a==='step'){night=(night+1)%path.length;return stage()}
 if(a==='mark'){let {id,oda,x,y,hamZ}=selected;notes[id]={id,oda,x,y,hamZ,isaret:['Tamam','Değişsin','Buraya da istiyorum'][v],not:$('#note').value};store();msg('Bu tarayıcıya kaydedildi')}
 if(a==='pin'){placing=true;desk.className='fold';ui();msg('İstediğin duvara dokun');return}
 if(a==='save'||a==='copy'){
 let txt=N.filter(publicPoint).map(n=>[n.oda,label(n),vertical(n),measure(n).info].join(' · ')).join('\n')+'\n'+Object.values(notes).filter(m=>!privateIds.has(String(m.id))).map(m=>[m.oda,ns[m.id]?label(ns[m.id]):'Yeni yer',m.isaret,m.not,'Plan başlangıcından X '+m.x.toFixed(1)+' cm, Y '+m.y.toFixed(1)+' cm, beton zeminden yükseklik '+m.hamZ.toFixed(1)+' cm'].join(' · ')).join('\n')
 if(a==='copy'){
 if(navigator.clipboard)return navigator.clipboard.writeText(txt).then(()=>msg('Kopyalandı')).catch(()=>msg('Kopyalama izni yok'))
 let q=document.createElement('textarea');q.value=txt;q.style.cssText='position:fixed;opacity:0;font-size:16px';document.body.append(q);q.select();q.setSelectionRange(0,txt.length);let ok=document.execCommand('copy');q.remove();return msg(ok?'Kopyalandı':'Kopyalama izni yok')
 }
 for(let [ext,s] of [['txt',txt]]){let link=document.createElement('a');link.download='isik-prova.'+ext;link.href=URL.createObjectURL(new Blob([s]));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)}
 }
 render(true);ui()
}
window.onresize=()=>{if(document.activeElement?.tagName==='TEXTAREA'||Math.abs(innerWidth-W)<2)return;clearTimeout(window.br);window.br=setTimeout(()=>{sessionStorage.setItem('y40_prova_gecici',JSON.stringify({state,dim,k,only,room,day,sha,bird:Q.orbit,acik:!desk.classList.contains('fold'),poz:near?null:sonPoz}));location.reload()},400)};let down=0,dragY
document.onpointerdown=e=>{if((e.target!==cv||e.pointerType==='touch')&&(hover||pinned)){hover=pinned=null;overlay()}if(!e.target.closest("#more")&&!e.target.closest("[data-act=more]")){moreOpen=false;$("#more").hidden=true};down=performance.now();if(e.target.closest('.handle'))dragY=e.clientY}
document.onpointerup=e=>{if(dragY!=null){let d=e.clientY-dragY;dragY=null;if(Math.abs(d)>20){desk.className=d>0?'fold':'full';ui();if(Q.orbit){fitBird();render(true)}down=Infinity}}}
document.onclick=e=>{let a=e.target.closest('[data-act]');if(a&&down!==Infinity){let key=a.dataset.act
 if(key.startsWith('key:')&&e.detail&&quickRepeat(key.slice(4),e.timeStamp))return
 act(key,performance.now()-down>550&&e.detail!==0);if(!e.detail)desk.querySelector('[data-act="'+key+'"]')?.focus()}}
document.oninput=e=>{let el=e.target;if(el.id==='note'){let {id,oda,x,y,hamZ}=selected,t=el.value,i=notes[id]?.isaret||'Not';if(t.trim()||i!=='Not')notes[id]={id,oda,x,y,hamZ,isaret:i,not:t};else delete notes[id];localStorage.setItem('y40_prova_v1',JSON.stringify(marks));return}if(el.id==='furn'){k=el.value/100;only=false;$('#more output').textContent=el.value+'%';desk.querySelectorAll('.tabs button').forEach((b,i)=>b.classList.toggle('on',i===(k===1?0:k===0?1:-1)));render(true)}
 if(el.dataset.dim){if(shutting)return;let g=el.dataset.dim;dim[g]=+el.value;state[g]=dim[g]/100;render()}}
document.onchange=e=>{if(e.target.id==='roomB'){e.target.blur();act('room:'+e.target.value)};if(e.target.dataset.dim)ui()}
// Dar geçişte omuz yarıçapı. Sınırın içinde doğan kamera uzaklaşabilmeli.
let riseFrame=0,eyeAt
let glide,autoPitch=null
function walk(side,forward,time=120){
 if(near){near=false;selected=null;k=1;ui()}
 localFocus=null
 const a=cam.rotation.y,sx=-cam.position.x,sy=-cam.position.z
 let x=sx,y=sy
 const steps=Math.max(1,Math.ceil(Math.hypot(side,forward))),dx=(forward*Math.sin(a)-side*Math.cos(a))/steps,dy=(forward*Math.cos(a)+side*Math.sin(a))/steps
 const obstacles=(k>0?Q.blocks:Q.shellBlocks).filter(([l,r,t,b])=>sx>=l-steps-85&&sx<=r+steps+85&&sy>=t-steps-85&&sy<=b+steps+85)
 function distance([l,r,t,b],X,Y){
  let u=Math.max(l-X,X-r),v=Math.max(t-Y,Y-b)
  return Math.hypot(Math.max(0,u),Math.max(0,v))+Math.min(0,Math.max(u,v))
 }
 function step(X,Y){
  if(Math.hypot(x-X,y-Y)<1e-6||!Q.zone(X,Y))return false
  for(const box of obstacles)if(distance(box,X,Y)+1e-6<Math.min(17,distance(box,x,y)))return false
  x=X;y=Y;return true
 }
 const narrow=['Çamaşır','Banyo'].includes(room),sign=Math.sign(forward)
 const ux=Math.sin(a),uy=Math.cos(a)
 for(let i=0;i<steps;i++){
 let speed=1
 if(!narrow&&forward>0&&!side&&!near&&Math.max(Math.abs(ux),Math.abs(uy))>.99){
 for(let b of obstacles){
 let [l,r,t,h,lo,hi]=b,vert=Math.abs(ux)>.99
 if(hi<245||lo>5||!(vert?y>t+48&&y<h-48:x>l+48&&x<r-48))continue
 let gap=vert?(ux>0?l-x:x-r):(uy>0?t-y:y-h)
 if(gap<17||gap>60||obstacles.some(([L,R,T,B,Z,V])=>V>140&&V<245&&(vert?y>T-17&&y<B+17&&Math.abs((ux>0?L-x:x-R)-gap)<14:x>L-17&&x<R+17&&Math.abs((uy>0?T-y:y-B)-gap)<14))||N.some(n=>devices.items[n.id]&&Math.hypot(n.x-x,n.y-y)<75&&Math.abs((n.x-x)*uy-(n.y-y)*ux)<23))continue
 speed=Math.min(speed,Math.max(0,(gap-35)/25))
 }}
 if(speed<.001)break
 let X=dx*speed,Y=dy*speed
 let d0=Math.hypot(X,Y),ang=Math.atan2(Y,X);if(d0<.0001)break
 if(glide&&Math.abs(ang-glide.ang)<.09&&glide.left>0){
 if(step(x+d0*glide.u,y+d0*glide.v)){glide.left-=d0;continue}}
 glide=null
 if(step(x+X,y+Y))continue
 let d=Math.hypot(X,Y),alongY=Math.abs(Y)>Math.abs(X)
 if(Math.abs(X)>.001&&Math.abs(Y)>.001&&(alongY?step(x,y+Math.sign(Y)*d)||step(x+Math.sign(X)*d,y):step(x+Math.sign(X)*d,y)||step(x,y+Math.sign(Y)*d)))continue
 let b=obstacles.find(b=>distance(b,x+X,y+Y)<Math.min(17,distance(b,x,y))-1e-6)
 if(Math.min(Math.abs(X),Math.abs(Y))>d*.14){
 // İki yüzey birleştiğinde en uzun açık teğeti seç.
 let best=-Infinity,next
 for(let j=0;j<32;j++){
 let u=Math.cos(j*Math.PI/16),v=Math.sin(j*Math.PI/16),free=0
 for(let h=d;h<=44;h+=Math.max(.8,d)){
 if(!Q.zone(x+h*u,y+h*v)||obstacles.some(o=>distance(o,x+h*u,y+h*v)+1e-6<Math.min(17,distance(o,x,y))))break
 free=h}
 let score=free+4*(u*X+v*Y)/d
 if(free>0&&score>best){best=score;next={ang,u,v,left:free}}
 }
 if(next&&step(x+d*next.u,y+d*next.v)){glide=next;continue}
 }
 if(!b)break
 let l=alongY?b[0]:b[2],r=alongY?b[1]:b[3],p=alongY?x:y
 let shift=p<(l+r)/2?l-17.01-p:r+17.01-p
 if(Math.abs(shift)>12.1)break
 let w=Math.sign(shift)*Math.min(d,Math.abs(shift))
 if(!step(x+(alongY?w:0),y+(alongY?0:w)))break
 }
 let next=names.find(n=>zoneId(n)===Q.zone(x,y));if(next&&next!==room){room=next;zone(zoneId(room));home=rooms[room];selected=null;ui()}
 if(intro){intro=false;$('#invite').hidden=true}
 if(cam.position.y!==160&&!riseFrame){
  const start=performance.now(),low=cam.position.y
  eyeAt=now=>low+(160-low)*Math.max(0,Math.min(1,(now-start)/210))
  function rise(now){
   cam.position.y=eyeAt(now)
   riseFrame=now-start<210?requestAnimationFrame(rise):0
   render(true)
  }
  riseFrame=requestAnimationFrame(rise)
 }
 cam.position.x=-x;cam.position.z=-y
 let gap=Math.min(90,...obstacles.map(b=>distance(b,x,y)))
 cam.near=.5+1.5*Math.max(0,Math.min(1,(gap-17)/25));cam.updateProjectionMatrix()
 // Düz duvara normal yaklaşmada zemini kadraja al. Bakış sürüklenirse kontrolü bırak.
 let wall=96
 if(Math.max(Math.abs(ux),Math.abs(uy))>.99&&!side&&!turn){
 for(let [l,r,t,h,lo,hi] of obstacles){
 let vertical=Math.abs(ux)>.99,g=vertical?(ux>0?l-x:x-r):(uy>0?t-y:y-h)
 if(g>=15&&hi>=153&&lo<95&&(vertical?y>=t-0.05&&y<=h+0.05:x>=l-0.05&&x<=r+0.05))wall=Math.min(wall,g)
 }}
 if(autoPitch===null&&wall<82&&forward>0)autoPitch=cam.rotation.x
 if(autoPitch!==null){
 let fraction=Math.min(1,Math.max(0,(82-wall)/46))
 let target=autoPitch+(Math.min(-.5,autoPitch)-autoPitch)*fraction*fraction*(3-2*fraction)
 cam.rotation.x+=Math.max(-.05,Math.min(.05,target-cam.rotation.x))
 if(wall>=82&&Math.abs(cam.rotation.x-autoPitch)<.001)autoPitch=null
 }
 if(x!==sx||y!==sy||turn||autoPitch!==null)render(true)

}
function ray(x,y){
 let o=cam.position,d=o.clone().set(2*x/W-1,1-2*y/H,.5).unproject(cam).sub(o).normalize()
 return {o,d}
}
function pin(x,y){
 placing=false;let {o,d}=ray(x,y),dist=Infinity
 for(let w of P.walls)for(let face of [w.a0,w.a1]){let a=w.axis==='x',v=(face+(a?o.z:o.x))/-(a?d.z:d.x),u=a?-o.x-v*d.x:-o.z-v*d.z
 if(v>0&&v<dist&&u>=w.r0&&u<=w.r1&&!w.ops.some(q=>u>q.r0&&u<q.r1&&o.y+v*d.y<q.head&&o.y+v*d.y>(q.sill||0)))dist=v}
 if(!isFinite(dist))return msg('Duvar bulunamadı')
 let p=o.clone().addScaledVector(d,dist),id='i'+Date.now()
 $('#detail').innerHTML='<select id="kind"><option>Priz</option><option>Anahtar</option><option>Işık</option></select><textarea placeholder="Not"></textarea><button id="sendPin">Yeni yeri kaydet</button>'
 $('#sendPin').onclick=()=>{notes[id]={id,oda:room,x:-p.x,y:-p.z,hamZ:p.y+S.pay,isaret:$('#kind').value,not:$('#detail textarea').value};store();msg('İğne kaydedildi');overlay()}
}
let fingers=new Map(),moved=false,vx=0,vy=0
function quickRepeat(id,now){
 if(lastKey===id&&now-lastTap<300)return true
 lastKey=id;lastTap=now;return false
}
function hit(x,y,touch=false){
 let best=Infinity,node=null
 for(const p of hits){
  const dx=Math.abs(x-p.x),dy=Math.abs(y-p.y),q=p.quad
  let inside=false
  if(q){
   const signs=q.map(([a,b],i)=>{let [u,v]=q[(i+1)%4];return (u-a)*(y-b)-(v-b)*(x-a)})
   inside=signs.every(v=>v>=0)||signs.every(v=>v<=0)
  }
  if(!inside&&(dx>(p.w?p.w/2:touch?22:16)||dy>(touch?22:16)))continue
  const score=Math.hypot(dx,dy)+(inside?0:q?10000:20000)
  if(score<best){best=score;node=p.n}
 }
 return node
}
function tvHover(x,y){
 if(room!=='Salon'||!k||near||heat||!sight().includes(ns[118]))return
 const {o,d}=ray(x,y),t=(-520.7-o.z)/d.z
 if(!(t>0&&d.z<0))return
 const X=-o.x-t*d.x,Z=o.y+t*d.y
 if(X>=587.455&&X<=732.545&&Z>=79.93&&Z<=163.07)return ns[118]
}
cv.onpointerleave=e=>{if(e.pointerType==='mouse'&&(hover||pinned)){hover=pinned=null;overlay()}}
cv.onpointerdown=e=>{if(Q.orbit)return;cancelAnimationFrame(anim);window.movingB=false;vx=vy=0;cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY-cv.getBoundingClientRect().top]);moved=fingers.size>1}
cv.onpointermove=e=>{if(Q.orbit)return;
 let x=e.clientX,y=e.clientY-cv.getBoundingClientRect().top,f=fingers.get(e.pointerId)
 if(!f){if(e.pointerType!=='mouse'||!started&&!e.movementX&&!e.movementY)return;let n=hit(x,y,e.pointerType==='touch')||tvHover(x,y);if(n!==hover){hover=n;if(n?.id==="310")msg(nisInfo);overlay()}return}
 let dx=x-f[0],dy=y-f[1];if(!moved&&Math.hypot(dx,dy)<=(e.pointerType==='mouse'?3:14))return;if(!moved){moved=true;if(e.pointerType!=='mouse'){fingers.set(e.pointerId,[x,y]);return}}
 fingers.set(e.pointerId,[x,y])
 if(fingers.size===2){
  const other=[...fingers].find(([i])=>i!==e.pointerId)[1]
  const zoom=Math.hypot(x-other[0],y-other[1])-Math.hypot(f[0]-other[0],f[1]-other[1])
  return impulse(-dx*.25,dy*.25+zoom*.35,0)
 }
 if(e.buttons===2)return
 autoPitch=null;moving();vx=dx;vy=dy;cam.rotation.y-=dx*.004;cam.rotation.x=Math.max(-1.45,Math.min(1.45,cam.rotation.x-dy*.004));render(true)
}
cv.onpointercancel=e=>fingers.delete(e.pointerId)
cv.addEventListener('lostpointercapture',e=>fingers.delete(e.pointerId))
cv.onpointerup=e=>{if(Q.orbit)return;
 const ilk=e.pointerType==='mouse'?null:fingers.get(e.pointerId);fingers.delete(e.pointerId);if(moved){if(!fingers.size&&(vx||vy)){let start=performance.now()
 function coast(now){let t=(now-start)/180;if(t>=1){return}cam.rotation.y-=vx*.0015*(1-t);cam.rotation.x=Math.max(-1.45,Math.min(1.45,cam.rotation.x-vy*.0015*(1-t)));render(true);anim=requestAnimationFrame(coast)}
 anim=requestAnimationFrame(coast)}return}
 let x=ilk?ilk[0]:e.clientX,y=ilk?ilk[1]:e.clientY-cv.getBoundingClientRect().top
 if(placing)return pin(x,y)
 let previousHover=hover,n=hit(x,y,e.pointerType==='touch')
 if(!near){
  clearTimeout(touchTimer)
  pinned=e.pointerType!=='mouse'&&itemOf(n)?n:null;hover=e.pointerType==='mouse'?n:null
  if(pinned)touchTimer=setTimeout(()=>{pinned=null;overlay()},3000)
  if(!n)overlay()
 }
 if(n&&keys[n.id]){
  if(quickRepeat(n.id,e.timeStamp)){overlay();return}
  hideKeys();press(n.id);return
 }
 if(!n&&k&&!near){
 let g=Q.pickLeaf(x,y),l=g&&S.gruplar.find(o=>o.kapak===g)
 if(g==='Kahve')return act('coffee');if(l){let m=ns[l.armaturler[0]];if(m.oda===room){
 if((previousHover===m||Q.lidsB[g]?.[0]?.axis)&&Math.hypot(m.x+cam.position.x,m.y+cam.position.z)<250)return act('lid:'+l.id)
 hover=m;overlay();return msg(label(m)+' · kapağı açmak için yaklaş ve tekrar dokun')}}}
 if(n&&groups[n.grup]?.tetik==='kapak'&&Math.hypot(n.x+cam.position.x,n.y+cam.position.z)>250)return msg('Kapağa yaklaş')
 if(n?.tur==='termostat'){let i=+n.id-329;hot=heat&&hot===i?0:i;heat=!!hot;ui();render(true);return}
 if(n&&Q.nights[n.id]){overlay();return}
 if(n){if(devices.items[n.id]&&!near){overlay();return}else if(groups[n.grup]?.tetik==='kapak')act('lid:'+n.grup);else if(devices.items[n.id]){selected=n;ui();overlay()}else closeUp(n);return}
 hideKeys()
 overlay()
}
const cubuk={x:0,y:0,on:false},cubukEl=document.createElement('div')
cubukEl.id='cubuk';cubukEl.setAttribute('aria-label','Yürüme çubuğu');cubukEl.innerHTML='<b></b><i></i>'
if(mob||matchMedia('(pointer:coarse)').matches)document.body.append(cubukEl)
function cubukBirak(){if(!held.size)turn=vx1=vy1=0;cubuk.x=cubuk.y=0;cubuk.on=false;cubukEl.lastChild.style.transform=''}
function cubukOynat(e){
 let b=cubukEl.getBoundingClientRect(),R=b.width/2,x=(e.clientX-b.left-R)/(R*.72),y=(b.top+R-e.clientY)/(R*.72),l=Math.max(1,Math.hypot(x,y));x/=l;y/=l
 // Küçük sapmalar dönüş ya da yürüyüş sayılmaz
 const pay=v=>Math.abs(v)<.22?0:Math.sign(v)*(Math.abs(v)-.22)/.78
 cubuk.x=pay(x)*.8;cubuk.y=pay(y);cubukEl.lastChild.style.transform='translate('+x*R*.5+'px,'+-y*R*.5+'px)'
}
cubukEl.onpointerdown=e=>{e.preventDefault();cubukEl.setPointerCapture(e.pointerId);cubuk.on=true;cubukOynat(e);cubukEl.classList.add('kullanildi');startWalk()}
cubukEl.onpointermove=e=>{if(cubuk.on)cubukOynat(e)}
cubukEl.onpointerup=cubukEl.onpointercancel=cubukEl.onlostpointercapture=cubukBirak
const held=new Set(),dirs={w:[0,1],s:[0,-1],a:[-1,0],d:[1,0],arrowup:[0,1],arrowdown:[0,-1],arrowleft:[0,0],arrowright:[0,0]}
let turn=0,renderTimer;function moving(){E.quality(true);if(mob)watchFps();clearTimeout(renderTimer);renderTimer=setTimeout(()=>{renderTimer=0;E.quality(false);render(true)},300)}
// Telefonun gücü ölçülür, netlik ona göre açılır. Gezerken zorlanırsa bir daha açılmamak üzere iner.
const flushGl=()=>{let gl=r.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))}
let fpsRaf=0
function watchFps(){
 if(fpsRaf||!(E.level?.gez>1))return
 let last=0,slow=0,count=0
 fpsRaf=requestAnimationFrame(function tick(t){
  if(!renderTimer||document.hidden){fpsRaf=0;return}
  if(last){count++;if(t-last>45)slow++}
  last=t
  if(count>=30){if(slow>9){E.setLevel(E.level.dur,1);fpsRaf=0;return}count=slow=0}
  fpsRaf=requestAnimationFrame(tick)
 })
}
const memo=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}
function sharpen(){
 if(!mob||!E.setLevel||devicePixelRatio<2||memo('netlikKapali')||navigator.deviceMemory<6)return
 if(renderTimer||window.movingB||document.hidden)return setTimeout(sharpen,1200)
 // Önceki denemede sayfa kapandıysa aynı yükü yeniden açma.
 if(memo('netlikDeneme')){memo('netlikDeneme',null);memo('netlikKapali','1');return}
 const time=[]
 for(let i=0;i<4;i++){let t=performance.now();render(true);flushGl();time.push(performance.now()-t)}
 const ms=time.slice(1).sort((a,b)=>a-b)[1]
 if(ms>70)return
 memo('netlikDeneme','1')
 E.setLevel(devicePixelRatio>=3?3:2,ms<20?2:1);E.quality(false);render(true);flushGl()
 if(E.level.dur===3){let t=performance.now();render(true);flushGl();if(performance.now()-t>220){E.setLevel(2,E.level.gez);E.quality(false);render(true)}}
 setTimeout(()=>memo('netlikDeneme',null),6000)
}
addEventListener('pagehide',()=>memo('netlikDeneme',null))
r.domElement.addEventListener('webglcontextlost',()=>{if(mob&&!memo('netlikKapali')){memo('netlikKapali','1');location.reload()}})
setTimeout(sharpen,1500)
let vx1=0,vy1=0,raf=0,clock=0,ix=0,iy=0
function startWalk(){if(!raf)glide=null;if(popup)hideKeys();cancelAnimationFrame(anim);window.movingB=false;if(!raf){clock=performance.now();raf=requestAnimationFrame(move)}}
let impulseEnd=0
function impulse(x,y){impulseEnd=performance.now()+350;ix+=x;iy+=y;let k=Math.max(1,Math.hypot(ix,iy)/18);ix/=k;iy/=k;startWalk()}
function move(now){
 if(now>=impulseEnd)ix=iy=0
 const dt=Math.max(0,Math.min(.09,(now-clock)/1000));clock=now
 let x=0,y=cubuk.y;for(let k of held){x+=dirs[k][0];y+=dirs[k][1]}
 let speed=held.slow?25:115,scale=speed/Math.max(1,Math.hypot(x,y)),step=speed*dt/.15
 let f=Math.hypot(ix,iy)<.03?1:Math.min(1-Math.exp(-dt/.042),speed*dt/Math.max(.001,Math.hypot(ix,iy))),a=ix*f,b=iy*f;ix-=a;iy-=b
 let ramp=(v,t)=>v+Math.max(-step,Math.min(step,t-v))
 let X=ramp(vx1,x*scale),Y=ramp(vy1,y*scale)
 moving()
 let target=(+held.has('arrowleft')-held.has('arrowright')-cubuk.x)*Math.PI/2,oldTurn=turn
 turn+=Math.max(-dt*Math.PI/.3,Math.min(dt*Math.PI/.3,target-turn));cam.rotation.y+=(turn+oldTurn)*dt*.5
 if(dt)walk((vx1+X)*dt/2+a,(vy1+Y)*dt/2+b,0)
 if(oldTurn&&!turn)render(true)
 vx1=X;vy1=Y;raf=held.size||cubuk.on||Math.hypot(ix,iy,vx1,vy1,turn)>.001?requestAnimationFrame(move):0
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.onblur()})
window.onblur=()=>{fingers.clear();moved=true;vx=vy=0;cubukBirak();held.slow=false;held.clear();cancelAnimationFrame(raf);turn=raf=ix=iy=vx1=vy1=0}
cv.oncontextmenu=e=>e.preventDefault();cv.onwheel=e=>{if(Q.orbit)return;e.preventDefault();let scale=Math.min(.25,30/Math.hypot(e.deltaX,e.deltaY));impulse(e.deltaX*scale,-e.deltaY*scale)}
window.onkeydown=e=>{if(Q.orbit)return;
 if(/TEXTAREA|INPUT|SELECT/.test(e.target.tagName)&&e.key!=='Escape')return
 let a=e.key.toLowerCase();held.slow=e.shiftKey
 if(dirs[a]){e.preventDefault();if(!e.repeat){held.add(a);startWalk()}}
 if(a===' '){e.preventDefault();let n=popup||closestKey(W/2,H/2,120);if(n&&!e.repeat)press(n.id)}
 if(a==='0')act('home')
 if(a==='escape'){hideKeys();$('#inventory').close();$('#planBox').innerHTML='';act('close')}
}
window.onkeyup=e=>{let a=e.key.toLowerCase();held.slow=e.shiftKey;if(held.delete(a)&&!held.size&&!cubuk.on){
  turn=vx1=vy1=0
  if(!ix&&!iy){cancelAnimationFrame(raf);raf=0}
 }}
let pop=document.createElement('div');pop.id='remote';document.body.append(pop)

function closestKey(x,y,r=53){return hits.filter(p=>!p.remote&&keys[p.n.id]&&!p.w&&Math.hypot(x-p.x,y-p.y)<r).sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0]?.n}
function tekDokunus(n){let f=devices.items[n.id].f.nodes.filter(m=>keys[m.id]),p=hits.find(h=>h.n===n&&!h.w);return f.length<2||f.every(m=>{let q=hits.find(h=>h.n===m&&!h.w);return m===n||!q||Math.hypot(q.x-p.x,q.y-p.y)>34})}
function hideKeys(){if(pulse===popup)pulse=null;popup=null;pop.replaceChildren();overlay()}
function showKeys(n){
 if(!n)return hideKeys()
 popup=pulse=n;clearTimeout(flashTimer);overlay();let f=devices.items[n.id].f
 let list=f.nodes.filter(m=>keys[m.id]),p=hits.find(p=>p.n===n&&!p.w)
 if(!p)return hideKeys()
 pop.innerHTML=list.map(m=>button(label(m),'key:'+m.id,on(m)?'on':'')).join('')
 pop.style.left=Math.min(W-pop.offsetWidth-5,Math.max(5,p.x-pop.offsetWidth/2))+'px'
 let top=p.y+cv.getBoundingClientRect().top,radius=Math.abs(project(f.x,f.y+0,f.z+5)[1]-p.y),above=top-radius-24-pop.offsetHeight
 pop.style.top=(above>48?above:top+radius+24)+'px'
 let box=pop.getBoundingClientRect(),end=above>48?box.bottom:box.top,yy=top+(above>48?-radius:radius)
 pop.style.setProperty('--x',p.x-box.left+'px');pop.style.setProperty('--y',Math.min(yy,end)-box.top+'px')
}
pop.onpointerover=e=>{let id=e.target.dataset.act?.split(':')[1];if(id){popup=pulse=ns[id];overlay()}}
let popFare=false;pop.addEventListener('pointerdown',e=>popFare=e.pointerType==='mouse')
pop.onclick=()=>setTimeout(()=>{if(popFare)return hideKeys();let n=popup;if(n)showKeys(n)},0)
window.B={measure,label,vertical,overlay,ui,rooms,walk,lightView,counts,closeUp,frames,E,act,go,press,mode,render,state,keys,ns,groups,hits:()=>hits,room:()=>room}
const saved=JSON.parse(sessionStorage.getItem('y40_prova_gecici')||'null')
if(saved?.sha===sha){Object.assign(state,saved.state);Object.assign(dim,saved.dim);room=saved.room;k=saved.k;only=saved.only;day=saved.day;u.day.value=+day;sessionStorage.setItem('y40_prova_gecici','null')}
$('#mapB').onclick=e=>{if(!e.target.closest('[data-act]'))act('map')}
if(!mob){let hint=document.createElement('div');hint.id='hint';hint.textContent='Oklar: yürü ve dön · Fare: bak';document.body.append(hint);setTimeout(()=>hint.hidden=true,3000)}
const first=ns['301']
document.body.insertAdjacentHTML('beforeend','<div hidden id="birdTip">Sürükle: çevir · Tekerlek / iki parmak: yaklaş · Odaya dokun: içine gir</div><button hidden id="invite" data-act="key:301">Spotlar 1’i yak</button>')
desk.className=mob?'full':''
cam.fov=GENIS;cam.updateProjectionMatrix()
if(saved?.sha===sha){intro=false;$('#invite').hidden=true;go(room,saved.poz||rooms[room]);if(mob&&saved.acik){desk.className='full';ui()}}
else {go('Hol',[400,770,160,-(mob?146:155)*Math.PI/180,-Math.PI/18]);home=rooms.Hol}
overlay()
if(saved?.sha===sha&&saved.bird)bird();document.body.classList.add('ready')
if(!localStorage.getItem('y40_esya_ipucu')){
 localStorage.setItem('y40_esya_ipucu','1')
 let tip=document.createElement('div');tip.id='esyaIpucu';tip.textContent=advice
 tip.style.cssText='position:fixed;pointer-events:none;top:66px;left:'+(mob?8:270)+'px;max-width:min(410px,calc(100vw - 40px));background:#15243af5;color:white;font:13px/1.45 Arial;padding:8px 11px;border-radius:7px;z-index:9'
 document.body.append(tip);setTimeout(()=>tip.hidden=true,4800);document.addEventListener('pointerdown',()=>tip.hidden=true,{once:true})
}

}
