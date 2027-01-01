const narrow=()=>matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
const ease=(t:number)=>t*t*(3-2*t)

function layer(parent:HTMLElement,name:string){
 const node=document.createElement('div')
 node.className=name
 parent.append(node)
 return node
}

// Only the printed contents should move with the paper.
export function imprint(reader:HTMLElement){
 const print=reader.cloneNode(true) as HTMLElement
 print.querySelectorAll('.breeze,.edgeTurn,dialog').forEach(el=>el.remove())
 print.querySelectorAll('img').forEach(img=>img.loading='eager')
 // A clone starts at the top, so keep the reader's scroll position on the turning sheet.
 const top=reader.querySelector('.paper')?.scrollTop
 const page=print.querySelector<HTMLElement>('.paper>*:not(.breeze)')
 if(top&&page)page.style.translate='0 '+(-top)+'px'
 return print
}
function mount(parent:HTMLElement,print:HTMLElement){
 parent.append(print)
}

function play(stage:HTMLElement,ms:number,render:(progress:number)=>void,done:()=>void){
 let first=0,frame=0
 const w=innerWidth,h=innerHeight
 function tick(now:number){
  if(!first)first=now
  const progress=clamp((now-first)/ms)
  if(progress===1||innerWidth!==w||innerHeight!==h||document.hidden){
   stage.replaceChildren()
   done()
   return
  }
  render(progress)
  frame=requestAnimationFrame(tick)
 }
 render(0)
 frame=requestAnimationFrame(tick)
 return ()=>{
  cancelAnimationFrame(frame)
  stage.replaceChildren()
 }
}

export function hinge(stage:HTMLElement,reader:HTMLElement,cover:HTMLElement,closing:boolean,done:()=>void){
 const single=narrow(),width=stage.clientWidth,height=stage.clientHeight
 const hingeX=single?0:width/2
 const rect=cover.getBoundingClientRect()
 const rig=layer(stage,'hingeRig')
 const base=layer(rig,'hingeBase')
 mount(base,imprint(reader))
 if(!single)base.style.clipPath='inset(0 0 0 50%)'
 const lid=layer(rig,'hingeLid')
 lid.style.left=hingeX+'px'
 const front=cover.querySelector('.binding')!.cloneNode(true) as HTMLElement
 front.style.width=rect.width+'px'
 front.style.height=rect.height+'px'
 front.style.transform='scale('+((width-hingeX)/rect.width)+','+height/rect.height+')'
 lid.append(front)
 if(!single){
  const inside=layer(lid,'hingeInside')
  const left=imprint(reader)
  left.style.width=width+'px'
  mount(inside,left)
 }
 const shade=layer(base,'hingeShade')
 shade.style.left=hingeX+'px'
 reader.style.visibility='hidden'
 cover.style.visibility='hidden'
 play(stage,closing?940:1170,progress=>{
  const t=closing?1-progress:progress
  const tilt=ease(clamp(t/.82))
  const pan=ease(clamp((t-.03)/.82))
  const zoom=ease(clamp((t-.25)/.75))
  const sx=rect.width/(width-hingeX)
  const sy=rect.height/height
  rig.style.transformOrigin=hingeX+'px 0'
  rig.style.transform='translate3d('+((rect.left-hingeX)*(1-pan))+'px,'+(rect.top*(1-zoom))+'px,0) scale('+(sx+(1-sx)*zoom)+','+(sy+(1-sy)*zoom)+')'
  lid.style.transform='rotateY('+(-180*tilt)+'deg)'
  shade.style.opacity=String(.58*(1-tilt)**2)
 },()=>{
  reader.style.visibility=''
  cover.style.visibility=''
  done()
 })
}

// Reflect the lifted corner about the moving diagonal crease. The destination
// page is already printed in reading order, so two reflections give a rotation.
export function fold(stage:HTMLElement,old:HTMLElement,reader:HTMLElement,reverse:boolean,done:()=>void){
 const w=stage.clientWidth,h=stage.clientHeight,single=narrow()
 const width=single?w:w/2
 const dir=reverse?-1:1
 const spine=single?(reverse?w:0):width
 const still=layer(stage,'oldPaper')
 mount(still,old)
 // Stack the flat pages underneath one another, but lift each new curl
 // and its shadow above the preceding curls in document order.
 const prior=stage.previousElementSibling?.querySelector<HTMLElement>('.oldPaper')
 still.style.zIndex=String(Number(prior?.style.zIndex||0)-1)
 const lift=layer(stage,'lift')
 const shadow=layer(lift,'castShadow')
 const curl=layer(lift,'curl')
 const back=layer(curl,'backPaper')
 if(!single)mount(back,imprint(reader))
 else{
  const ghost=old.cloneNode(true) as HTMLElement
  ghost.style.transform='scaleX(-1)'
  ghost.style.opacity='.055'
  mount(back,ghost)
 }
 const gloss=layer(back,'foldLight')
 const cut=(top:number,bottom:number,left:boolean)=>'polygon('+
  (left?'0 0,'+top+'px 0,'+bottom+'px 100%,0 100%':top+'px 0,100% 0,100% 100%,'+bottom+'px 100%')+')'
 const radius=Math.min(135,width*.21)
 for(const band of [gloss,shadow]){
  band.style.width=radius*2+'px'
  band.style.height=h*2+'px'
  band.style.top=-h*.5+'px'
  band.style.left=-radius+'px'
 }
 return play(stage,single?590:780,p=>{
  const t=ease(p)
  const a=width*(1-t)
  const bow=Math.min(width*.22,h*.19)*Math.sin(Math.PI*t)
  const top=a+bow,bottom=a-bow
  const slope=(top-bottom)/h
  const angle=Math.atan(dir*slope)
  const main=spine+dir*(top+bottom)/2
  const backAxis=w-main
  still.style.clipPath=cut(spine+dir*top,spine+dir*bottom,!reverse)
  back.style.clipPath=cut(w-spine-dir*top,w-spine-dir*bottom,!reverse)
  back.style.transform='translate('+main+'px,'+h/2+'px) rotate('+(angle*2)+'rad) translate('+(-backAxis)+'px,'+(-h/2)+'px)'
  const strength=Math.sin(Math.PI*t)**.6
  gloss.style.transform='translateX('+backAxis+'px) rotate('+(-angle)+'rad) scaleX('+dir+')'
  shadow.style.transform='translateX('+main+'px) rotate('+angle+'rad) scaleX('+dir+')'
  shadow.style.opacity=gloss.style.opacity=String(strength)
  curl.style.filter='drop-shadow('+(dir*strength*6)+'px 3px '+(strength*10)+'px rgba(46,28,6,'+strength*.4+'))'
 },done)
}
