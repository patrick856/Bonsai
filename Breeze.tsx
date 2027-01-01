import {useEffect,useRef} from 'react'

// The lobes fold away from the midrib as the leaf tumbles.
function maple(canvas:HTMLCanvasElement, color:string){
 canvas.width=canvas.height=160
 const c=canvas.getContext('2d')!
 c.translate(80,102)
 c.strokeStyle='#69371e';c.lineWidth=2
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(2,31,-14,49);c.stroke()
 for(let i=-3;i<=3;i++){
  c.save()
  c.rotate(i*.59)
  const size=[1,.88,.71,.45][Math.abs(i)]
  c.scale(size,size)
  const pigment=c.createLinearGradient(-16,0,16,0)
  pigment.addColorStop(0,'#683417');pigment.addColorStop(.46,color)
  pigment.addColorStop(.53,'#e8ac62');pigment.addColorStop(.61,color);pigment.addColorStop(1,color)
  c.fillStyle=pigment
  const blade=new Path2D('M0 3 Q-11 -13 -15 -35 L-12 -32 -16 -46 -12 -43 -13 -56 -10 -53 -11 -63 -8 -60 -9 -71 -6 -68 -1 -97 Q3 -79 8 -69 L6 -71 12 -59 9 -61 15 -46 12 -48 16 -34 13 -37 Q13 -23 0 3')
  c.lineWidth=.9;c.fill(blade);c.stroke(blade)
  c.strokeStyle='#ffe5ac96';c.beginPath();c.moveTo(0,0);c.lineTo(-1,-89)
  for(let k=0;k<4;k++){
   c.moveTo(0,-19-k*11);c.lineTo(12-k,-33-k*11)
   c.moveTo(0,-19-k*11);c.lineTo(-12+k,-33-k*11)
  }
  c.stroke();c.restore()
 }
}

export function Breeze(){
 const host=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const sheets=['.specimen','.plate','#s0','.seasons li:nth-child(3)','.growth li:last-child','.trainer'].map(sel=>host.current!.parentElement!.querySelector<HTMLElement>(sel))
  const leaves=Array.from(host.current!.querySelectorAll('canvas'))
  const starts=[[[.29,.36],[.14,.63],[.81,.34],[.47,.16]],[[.41,.25],[.71,.43]],[[.68,.38],[.89,.29],[.53,.47]],[[.28,.24],[.74,.25]],[[.56,.21]],[[.2,.3],[.84,.3]]]
  const visible=new Set<HTMLElement>()
  const observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    const el=e.target as HTMLElement
    if(e.isIntersecting)visible.add(el)
    else visible.delete(el)
   }
   run()
  })
  const particles=leaves.map((leaf,i)=>{
   maple(leaf,['#a8401c','#ba612a','#947337','#9e3120'][i%4])
   return {leaf,life:2,release:i*1.6-3,source:0,x:0,y:0,fall:0}
  })
  let frame=0, time=0, last=0, count=0
  function tick(now:number){
   frame=0
   const dt=Math.min((now-last)/1000,.05)
   time+=dt;last=now
   const wind=Math.sin(time*1.28)+.48*Math.sin(time*2.13)+.27*Math.cos(time*3.72)
   const boxes=sheets.map(el=>el&&visible.has(el)?el.getBoundingClientRect():null)
   sheets.forEach((el,i)=>{
    if(!boxes[i])return
    el?.style.setProperty('--wind',(wind+.32*Math.sin(time*2+i)).toFixed(3))
   })
   particles.forEach((p,i)=>{
    const {leaf}=p
    if(p.life>=1){
     if(time<p.release||(!visible.size)||innerWidth<620&&i>2)return
     const source=boxes.findIndex((rect,j)=>rect&&j!==5&&rect.bottom>0&&rect.top<innerHeight*.9)
     if(source<0)return
     const choices=starts[source], root=choices[count++%choices.length]
     const box=boxes[source]!
     p.source=source;p.life=0;p.x=root[0]*box.width;p.y=root[1]*box.height
     p.fall=Math.min(innerHeight*.65,box.height*.85,box.height-p.y+55)
     p.release=time+8+i%3
     leaf.style.width=Math.min(44,box.width*(source===0 ? .052 : .095))+'px'
     leaf.style.filter=source===0&&i%2===0?'hue-rotate(42deg)':''
    }
    const rect=boxes[p.source]
    if(!rect){p.life=2;leaf.style.opacity='0';p.release=time+i*.55;return}
    p.life+=dt/(5.1+i*.37)
    const f=p.life, swing=Math.sin(11*f+i)
    p.x+=dt*(wind*19+Math.cos(11*f+i)*36+(p.source===2?-16:6))
    const x=rect.left+p.x,y=rect.top+p.y+p.fall*(f*.92+.08*f*f)+swing*6
    leaf.style.opacity=String(Math.max(0,Math.min(.92,f*6,(1-f)*4)))
    leaf.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+(i*87+f*198+swing*55)+'deg) rotateX('+(f*330+i*47)+'deg) rotateY('+(wind*24)+'deg)'
   })
   frame=requestAnimationFrame(tick)
  }
  function run(){
   if(media.matches||document.hidden||!visible.size){
    cancelAnimationFrame(frame);frame=0
    leaves.forEach(leaf=>leaf.style.opacity='0')
    sheets.forEach(el=>el?.style.removeProperty('--wind'))
   }else if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
  }
  sheets.forEach(el=>{if(el)observer.observe(el)})
  media.addEventListener('change',run)
  document.addEventListener('visibilitychange',run)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);media.removeEventListener('change',run);document.removeEventListener('visibilitychange',run)}
 },[])
 return <div ref={host} className="breeze" aria-hidden="true">{[0,1,2,3,4].map(i=><canvas key={i}/>)}</div>
}
