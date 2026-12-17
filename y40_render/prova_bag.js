// Eksenleri planın kendi santimetre değerlerinden çöz.
function bagCoz(n,P){
 const b=n.bag;if(!b)return n
 function oku(k){
 let [id,alan]=k.split('.'),w=P.walls.find(w=>w.id===id)||P.cols.find(w=>w.id===id)||P.walls.flatMap(w=>w.ops).find(q=>q.id===id)
 if(alan.startsWith("park")&&w?.park)return w.park[+alan.at(-1)]
 if(!w||!Number.isFinite(w[alan]))throw Error(k)
 return w[alan]
 }
 for(let a of ['x','y','z']){
 let e=b.kenar1[a],f=b.kenar2?.[a],base=e?oku(e):0
 if(f)base=(base+oku(f))/2
 n[a]=+(base+b.kayma[a]).toFixed(4)
 }
 if(n.sonFark){
 n.son=n.sonFark.map((d,i)=>+([n.x,n.y,n.z][i]+d).toFixed(4))
 n.besleme=n.son.map((v,i)=>(v+[n.x,n.y,n.z][i])/2)
 }
 n.hamZ=+(n.z+parent.datasetB.pay).toFixed(4)
 return n
}
if(typeof module!=='undefined')module.exports=bagCoz
