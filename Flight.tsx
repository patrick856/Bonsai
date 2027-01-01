import {useLayoutEffect, useRef} from 'react'

// Sample each curve once after layout. Equal steps along the scroll should not
// fling the fruit sideways through a shallow bend.
function trace(book:HTMLElement, parts:HTMLElement[]) {
 const w=book.clientWidth, edge=w*.042
 let x=w*.5,y=24,d='M '+x+' '+y, distance=0
 const points=[{x,y,distance,scroll:y}]
 function curve(ax:number,ay:number,bx:number,by:number,endX:number,endY:number){
  d+=' C '+[ax,ay,bx,by,endX,endY].join(' ')
  const startX=x,startY=y,startDistance=distance,first=points.length
  for(let j=1;j<=120;j++){
   const t=j/120,u=1-t
   const cubic=(a:number,b:number,c:number,e:number)=>u**3*a+3*u*u*t*b+3*u*t*t*c+t**3*e
   const px=cubic(startX,ax,bx,endX),py=cubic(startY,ay,by,endY)
   distance+=Math.hypot(px-x,py-y)
   x=px;y=py
   points.push({x,y,distance,scroll:py})
  }
  // Blend scroll height and arc length. Horizontal parts of a bend get
  // more travel time without shifting either endpoint.
  for(let i=first;i<points.length;i++){
   const p=points[i]
   const fraction=(p.distance-startDistance)/(distance-startDistance)
   p.scroll=.38*p.y+.62*(startY+fraction*(endY-startY))
  }
 }
 parts.forEach((part,i)=>{
  const top=part.offsetTop,h=part.offsetHeight
  const dest=i%2?w-edge:edge,gap=top-y,across=dest-x
  const mid=x+across*(i%3===1 ? .43 : .57),cy=y+gap*.5
  curve(x,y+gap*.42,mid-across*.25,y+gap*.13,mid,cy)
  curve(mid+across*.25,cy+gap*.37,dest,top-gap*.42,dest,top)
  const sway=(i%2?-1:1)*edge*1.04
  curve(dest+sway,top+h*.28,dest-sway,top+h*.72,dest,top+h)
 })
 function lookup(key:'scroll'|'distance',value:number){
  let l=0,r=points.length-1
  while(l+1<r){
   const m=(l+r)>>1
   if(points[m][key]<value)l=m
   else r=m
  }
  const a=points[l],b=points[r]
  const t=Math.min(1,Math.max(0,(value-a[key])/(b[key]-a[key])))
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,distance:a.distance+(b.distance-a.distance)*t}
 }
 return {d,distance,lookup}
}

export function Flight(){
 const layer=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
  const host=layer.current!, book=host.parentElement!
  const path=host.querySelector('path')!, ink=host.querySelector<SVGUseElement>('use.active')!, seed=host.querySelector('span')!
  const parts=Array.from(book.querySelectorAll('section'))
  const head=document.querySelector('header')!, running=head.querySelector('i')!
  const links=document.querySelectorAll('nav a')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0,last=-1, previous=0, position=0, target=0, dirty=true
  let route:ReturnType<typeof trace>,tops:number[]=[],origin=0
  function draw(now:number){
   frame=0
   if(dirty){
    dirty=false
    const y=scrollY+innerHeight*.48
    const current=scrollY+innerHeight>=document.documentElement.scrollHeight-2?parts.length:tops.filter(t=>t<=y).length
    if(current!==last){
     last=current
     running.textContent=current?parts[current-1].querySelector('h2')!.textContent:'Japanese Maple'
     links.forEach((link,i)=>i===current?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
    }
    head.classList.toggle('reading',scrollY>innerHeight*.45)
    target=route.lookup('scroll',y-origin).distance
   }
   if(motion.matches)return
   const dt=previous?Math.min(48,now-previous):16
   previous=now
   // A critically damped, frame-rate-independent follow. Jump on initial layout only.
   const delta=target-position
   const step=dt/105, decay=Math.exp(-step)
   const blend=velocity-delta
   position=target+(-delta+blend*step)*decay
   velocity=(velocity-blend*step)*decay
   if(Math.abs(delta)<.08&&Math.abs(velocity)<.08){position=target;velocity=0;previous=0}
   else frame=requestAnimationFrame(draw)
   const point=route.lookup('distance',position)
   seed.style.transform='translate3d('+point.x+'px,'+point.y+'px,0) translate(-50%,-50%) rotate('+(Math.sin(position/230)*31+18)+'deg)'
   ink.style.strokeDashoffset=String(route.distance-position)
  }
  let velocity=0
  function measure(){
   origin=book.offsetTop
   tops=parts.map(part=>part.offsetTop+origin)
   route=trace(book,parts)
   path.setAttribute('d',route.d)
   ink.style.strokeDasharray=String(route.distance)
   position=route.lookup('scroll',scrollY+innerHeight*.48-origin).distance
   velocity=0
   schedule()
  }
  function schedule(){dirty=true;if(!frame)frame=requestAnimationFrame(draw)}
  const observer=new ResizeObserver(measure)
  for(const el of [book,...parts,document.getElementById('cover')!])observer.observe(el)
  measure()
  window.addEventListener('scroll',schedule,{passive:true})
  motion.addEventListener('change',measure)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);motion.removeEventListener('change',measure)}
 },[])
 return <div className="flight" ref={layer} aria-hidden="true">
  <svg width="100%" height="100%" fill="none" stroke="#984126"><defs><path id="route"/></defs><use href="#route" strokeOpacity=".44" strokeDasharray="2 6" strokeLinecap="round"/><use className="active" href="#route"/></svg>
  <span><img alt="" src="assets/growth.png"/></span>
 </div>
}
