export function build(T,Box,P,S,parent,keys){
 const frames=[],items={},palette=[],digits=[],controls=new Map(S.anahtarlar.map(t=>[t.id,t]))
 for(let n of S.noktalar){
  if(n.id!=='225'&&(n.gizli||n.durum==='kalktı'||!controls.has(n.id)&&!['Priz','Hat'].includes(n.tur)))continue
  let t=controls.get(n.id),w=P.walls.find(w=>n.yuz.startsWith(w.id+'/')),dir=w?(n.yuz.includes('a0')?-1:1):/\+y/.test(n.yuz)?1:-1
  let horizontal=w?w.axis==='x':!/-x|kolon|şifonyer/.test(n.yuz)
  if(/şifonyer/.test(n.yuz))dir=1
  if(n.yuz.startsWith("ada")){horizontal=false;dir=n.id==="69"?-1:1}
  const group=n.frame||t?.cerceve||n.id
  let f=frames.find(f=>f.group===group)
  if(!f){f={oda:n.oda,type:n.tur,face:n.yuz,group,z:n.z,dx:horizontal?0:dir,dy:horizontal?dir:0,nodes:[]};frames.push(f)}
  f.nodes.push(n);f.last=n
 }
 const mat=color=>new T.MeshStandardMaterial({color,roughness:.6})
 let edge=mat(0x16191b),face=mat(0x35383a),key=mat(0x111315),ink=mat(0xe1ded4),metal=mat(0xb6aea3),hole=mat(0x090a0b)
 function mesh(obj,geo,m,x,y,z){let b=new T.Mesh(geo,m);b.position.set(x,y,z);obj.add(b);return b}
 function box(obj,m,x,y,z,w,h,d,r=.06){return mesh(obj,new Box(w,h,d,2,r),m,x,y,z)}
 function disk(obj,m,x,y,z,r){return mesh(obj,new T.CircleGeometry(r,40),m,x,y,z)}
 for(let f of frames){
  let list=f.nodes.sort((a,b)=>(a.unit||0)-(b.unit||0)||(controls.get(a.id)?.tus||0)-(controls.get(b.id)?.tus||0))
  let slots=[...new Set(list.map(n=>n.unit||0))].map(u=>list.filter(n=>(n.unit||0)===u))
  let units=f.units=slots.length,vertical=list[0].dikey
if(!vertical)slots.sort(([a],[b])=>f.dy*(a.x-b.x)-f.dx*(a.y-b.y));list.splice(0,list.length,...slots.flat());  for(let a of ['x','y','z'])f[a]=slots.reduce((v,l)=>v+l[0][a],0)/units
  let base=new T.Group();parent.add(base);base.position.set(-f.x,f.z,-f.y);base.rotation.y=Math.atan2(-f.dx,-f.dy)
  if(f.face==='raf altı'){
   f.dx=1;f.dy=0;base.rotation.y=-Math.PI/2
   box(base,edge,0,0,-1.25,5,2,2.6,.1)
   let b=box(base,key,0,0,.13,4.6,1.7,.19,.08)
   box(b,ink,0,0,.1,1,.1,.025,.01)
   keys[list[0].id]=b;items[list[0].id]={b,f}
   continue
  }
  if(vertical)base.rotateZ(-Math.PI/2)
  let width=[0,8.08,15.19,22.34,29.47,36.6][units]
  const w=P.walls.find(w=>f.face.startsWith(w.id+'/'))
  if(w&&!/^D[0-9]/.test(w.id)){
   const gap=Math.abs((f.dx?f.x:f.y)-w[f.face.split('/')[1]])
   if(gap>0&&gap<=2)box(base,face,0,0,-gap/2,width-.24,7.84,gap+.04)
  }
  box(base,edge,0,0,.06,width-.15,7.93,.14)
  let shell=box(base,face,0,0,.505,width,8.08,.85,.05)
  let trim=box(base,metal,0,0,.932,width-.3,7.78,.015,.005);trim.visible=false;palette.push(trim)
  for(let j=0;j<units;j++){
   let x=(j-(units-1)/2)*7.1
   box(base,edge,x,0,.945,5.58,5.58,.08)
   let parts=slots[j],sw=controls.has(parts[0].id);if(parts[0].yedek)box(base,face,x+1.375,0,1,2.7,5.46,.36)
   parts.forEach((n,i)=>{
    let count=n.yedek?2:parts.length,w=5.5/count,b=box(base,key,x+(i-(count-1)/2)*w,0,1,w-.04,5.46,.36,.075)
    if(sw){
     keys[n.id]=b
     const c=document.createElement('canvas');c.width=c.height=128
     let g=c.getContext('2d');g.font='bold 80px Arial';g.textAlign='center';g.fillStyle='white';if(vertical){g.translate(64,64);g.rotate(Math.PI/2);g.translate(-64,-64)}
     g.fillText(controls.get(n.id).tus,64,95)
     if(n.yedek){const spare=c.cloneNode(),pen=spare.getContext('2d');pen.fillStyle='#eee';pen.font='bold 36px Arial';pen.textAlign='center';pen.fillText('Yedek',64,76);mesh(base,new T.PlaneGeometry(2.25,2.25),new T.MeshBasicMaterial({map:new T.CanvasTexture(spare),transparent:true}),x+1.375,0,1.19)}
     let tx=new T.CanvasTexture(c);digits.push(mesh(b,new T.PlaneGeometry(1.25,1.25),new T.MeshBasicMaterial({map:tx,transparent:true,color:ink.color}),0,1,.19).material)
     box(b,ink,0,-1.68,.19,.56,.07,.02,.005)
    }else if(n.tur==='Priz'){
     if(n.id==='312')b.rotation.z=Math.PI/2; if(['Balkon','Banyo'].includes(n.oda)){box(b,face,0,0,.39,5.5,5.5,.34);box(b,metal,0,2.5,.61,5.4,.37,.37)}
     disk(b,edge,0,0,.19,2.08);disk(b,face,0,0,.2,1.94)
     for(let s of [-1,1]){disk(b,hole,s*.95,0,.215,.263);box(b,metal,0,s*1.8,.24,.56,.24,.1)}
    }else if(n.id==="225")box(b,metal,0,0,.22,2,.24,.08);else disk(b,hole,0,0,.19,.44)
    items[n.id]={b,f}
   })
  }
 }
 for(let f of frames)if(f.nodes[0].durum==='oneri')items[f.nodes[0].id].b.parent.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.43}})
 return {frames,items,paint(v){face.color.set([0x35383a,0xf9f8f2,0x35373a][v]);key.color.set([0x111315,0xf2f0eb,0x46474a][v]);ink.color.set(v===1?0x303333:0xedece4);digits.forEach(m=>m.color.copy(ink.color));palette.forEach(m=>m.visible=v===2)}}
}
