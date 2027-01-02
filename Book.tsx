import {garden} from './garden'
import {BotanicalPlate,GardenSpread} from './GardenSpread'
import {hinge,fold,imprint} from './paperMotion'
import {useState,useRef,useEffect,useLayoutEffect} from 'react'
import {flushSync} from 'react-dom'
import {journal} from './study'
import {pages,indexOf,hashOf,pageAt} from './pages'
import {Studies,Training} from './Tree'
import {Inspect,Notes,Tips,Resources,SiteGuide} from './Shared'
import {Breeze} from './Breeze'
import './book.css'

const key='maple.bookmark'
const chapters=[{title:'Japanese Maple',start:indexOf('cover')},...garden.map(p=>({title:p.name,start:indexOf(p.slug)}))]
const cache=new Map<string,Promise<HTMLImageElement>>()
function load(name:string){
 const cached=cache.get(name)
 if(cached)return cached
 const image=new Image()
 image.src='assets/'+name+'.webp'
 const ready=image.decode().then(()=>image).catch(error=>{
  cache.delete(name)
  throw error
 })
 cache.set(name,ready)
 return ready
}
function warm(names:string[]){
 for(const name of names)void load(name).catch(()=>{/* retry on navigation */})
}
function bookmark(){
 try{
  const stored=localStorage.getItem(key)||''
  // Earlier versions saved a page number.
  const legacy=['contents','cover','origins','seed','anatomy','seasons','bonsai','care','observation','sources']
  const id=/^\d+$/.test(stored)?legacy[Number(stored)]:stored
  const n=pages.findIndex(page=>page.id===id)
  return pages[n]?n:0
 }catch{return 0}
}
function ChapterIndex({start,turn}:{start:number,turn:(n:number)=>void}){
 const end=chapters.find(chapter=>chapter.start>start)?.start??pages.length
 return <nav className="chapterIndex" aria-label="Chapter sections">
  {pages.slice(start+1,end).map(({id,title},i)=>{
   const target=start+i+1
   return <button key={id} onClick={()=>turn(target)}>
    {title}<span/><i>{String(target*2+1).padStart(2,'0')}</i>
   </button>
  })}
 </nav>
}
function Spread({page,turn}:{page:number,turn:(n:number)=>void}){
 const plant=garden.find(p=>p.slug===pages[page].id.split('/')[0])
 if(plant){
  const start=indexOf(plant.slug)
  if(page===start)return <div className="folio opener gardenOpener">
   <div className="chapterIntro">
    <div><small>Chapter {chapters.findIndex(c=>c.start===start)+1}</small><h1>{plant.name}</h1><i>{plant.latin}</i></div>
    <ChapterIndex start={start} turn={turn}/>
   </div>
   <div className="treePlate"><BotanicalPlate plant={plant}/><button onClick={()=>turn(start+1)}>{plant.scope} →</button></div>
  </div>
  return <GardenSpread plant={plant} section={page-start} back={()=>turn(0)}/>
 }
 switch(pages[page].id){
 case 'contents':return <div className="folio contents"><div className="frontispiece"><img src="assets/branch.webp" alt="Japanese maple twig and winged fruits"/><i>Acer palmatum</i></div>
  <div><small>{journal}</small><h2>Contents</h2>{chapters.map(({title,start},i)=><button key={title} onClick={()=>turn(start)}>Chapter {i+1} · {title}<span/><i>{String(start*2+1).padStart(2,'0')}</i></button>)}</div></div>
 case 'cover':return <div className="folio opener">
  <div className="chapterIntro">
   <div><small>Chapter 1</small><h1>Japanese Maple</h1><i>Acer palmatum</i></div>
   <ChapterIndex start={page} turn={turn}/>
  </div>
  <div className="treePlate"><div className="specimen"><img src="assets/maple.webp" alt="Japanese maple bonsai"/><img className="crown" src="assets/maple.webp" alt=""/></div><button onClick={()=>turn(indexOf('anatomy'))}>Meet the maple</button></div></div>
 case 'origins':return <SiteGuide/>
 case 'seed':case 'seasons':case 'care':return <div className="folio plates"><h2>{pages[page].title}</h2><Studies sheet={pages[page].id==='seed'?'growth':pages[page].id==='seasons'?'seasons':'care'}/></div>
 case 'anatomy':return <Inspect/>
 case 'bonsai':return <Training/>
 case 'observation':return <div className="folio observing"><div><h2>Watering</h2><Tips/></div><div><h2>Brown leaf edges?</h2><p>Sun, wind and drought can scorch leaves. If the soil is wet, check drainage and provide afternoon shade before adding water.</p>
  <nav className="evidence">
   <a href="https://www.rhs.org.uk/plants/acer/japanese-maples/growing-guide" target="_blank" rel="noreferrer">RHS · Watering ↗</a>
   <a href="https://www.bonsaiempire.com/tree-species/deciduous/maple" target="_blank" rel="noreferrer">Bonsai care ↗</a>
   <a href="https://plants.ces.ncsu.edu/plants/acer-palmatum/" target="_blank" rel="noreferrer">Leaf scorch ↗</a>
  </nav></div></div>
 default:return <div className="folio end"><Notes/><div><Resources/><button onClick={()=>turn(0)}>Return to contents ↑</button></div></div>
 }
}

const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
export function Book(){
 const [attempt,retry]=useState(0)
 const [loading,status]=useState('Preparing the book')
 const [failed,fail]=useState(false)
 useEffect(()=>{
  let live=true
  Promise.all(['desk','binding'].map(load)).then(()=>{
   if(!live)return
   status('')
   warm(['branch',...chapters.map(c=>pages[c.start].art)])
  }).catch(()=>{if(live)fail(true)})
  return ()=>{live=false}
 },[attempt])
 const [page,setPage]=useState(-1)
 const [saved,save]=useState(bookmark)
 const [opening,setOpening]=useState(false)
 const [closed,setClosed]=useState(false)
 const paper=useRef<HTMLDivElement>(null), fx=useRef<HTMLDivElement>(null)
 const busy=useRef(false)
 const flips=useRef(new Map<HTMLElement,()=>void>())
 function clearFlips(){
  for(const [sheet,stop] of flips.current){
   stop()
   sheet.remove()
  }
  flips.current.clear()
 }
 const desk=useRef<HTMLDivElement>(null),reader=useRef<HTMLDivElement>(null)
 const active=page>=0
 const chapter=chapters.reduce((current,next)=>next.start<=page?next:current,chapters[0])

 function remember(n:number){
  if(n>0){save(n);try{localStorage.setItem(key,pages[n].id)}catch{/* session only */}}
 }
 async function prepare(n:number){
  busy.current=true
  const name=pages[n].art
  if(name==='garden')warm([pages[n+1].art,'watering'])
  if(n>0&&n<chapters[1].start)warm(pages.slice(1,chapters[1].start).map(p=>p.art).filter(Boolean))
  const timer=setTimeout(()=>status('Preparing the page'),120)
  try{
   if(name)await load(name)
   return true
  }catch{
   fail(true)
   busy.current=false
   return false
  }finally{
   clearTimeout(timer)
   status('')
  }
 }
 function record(n:number){
  if(location.hash!==hashOf(n))history.pushState(null,'',hashOf(n))
 }
 const later=()=>setTimeout(()=>sync.current())
 async function open(n:number,add=true){
  if(busy.current||!await prepare(n))return
  if(add)record(n)
  flushSync(()=>{setPage(n);setOpening(true)})
  const finish=()=>{
   remember(n)
   flushSync(()=>setOpening(false))
   busy.current=false
   paper.current?.focus({preventScroll:true})
   later()
  }
  if(reduced())finish()
  else hinge(fx.current!,reader.current!,desk.current!,false,finish)
 }
 function close(add=true){
  if(busy.current)return
  if(add)record(-1)
  clearFlips()
  busy.current=true
  flushSync(()=>setClosed(true))
  const finish=()=>{
   flushSync(()=>{setPage(-1);setClosed(false)})
   busy.current=false
   desk.current?.querySelector('button')?.focus()
   later()
  }
  if(reduced())finish()
  else hinge(fx.current!,reader.current!,desk.current!,true,finish)
 }
 async function turn(n:number,add=true){
  if(busy.current||n===page||document.querySelector('dialog[open]'))return
  if(n<0||n>=pages.length)return
  if(!await prepare(n))return
  const previous=reduced()?null:imprint(reader.current!)
  if(add)record(n)
  flushSync(()=>setPage(n))
  remember(n)
  paper.current!.focus({preventScroll:true})
  busy.current=false
  if(previous){
   const sheet=document.createElement('div')
   sheet.className='turnSheet'
   fx.current!.append(sheet)
   const stop=fold(sheet,previous,reader.current!,n<page,()=>{
    sheet.remove()
    flips.current.delete(sheet)
   })
   flips.current.set(sheet,stop)
  }
  later()
 }
 const sync=useRef(()=>{})
 sync.current=()=>{
  if(loading||failed||busy.current)return
  const target=pageAt(location.hash)
  // Rewrite an old address to its current form.
  if(target>=0&&location.hash!==hashOf(target))history.replaceState(null,'',hashOf(target))
  if(target===page)return
  document.querySelectorAll<HTMLDialogElement>('dialog[open]').forEach(d=>d.close())
  if(target<0)close(false)
  else if(page<0)open(target,false)
  else turn(target,false)
 }
 useEffect(()=>{
  const move=()=>sync.current()
  addEventListener('popstate',move)
  return ()=>removeEventListener('popstate',move)
 },[])
 // A shared or refreshed address opens once the cover art is ready.
 useEffect(()=>{if(!loading)sync.current()},[loading])
 const swipe=useRef<{x:number,y:number}|null>(null)
 useLayoutEffect(()=>{
  const area=paper.current
  const spread=area?.querySelector<HTMLElement>(':scope > .folio,:scope > .spread')
  if(!area||!spread)return
  // Measure again after reflow: reducing type can also remove wrapped lines.
  function fit(){
   if(!area||!spread||!area.clientHeight)return
   const limit=Math.floor(area.getBoundingClientRect().height)
   const fits=(percent:number)=>{
    spread.style.zoom=String(percent/100)
    return spread.getBoundingClientRect().height<=limit &&
     spread.scrollWidth<=spread.clientWidth+1
   }
   area.classList.remove('scrolls')
   if(!fits(100)){
    let low=85,high=100
    if(!fits(low)){
     area.classList.add('scrolls')
     spread.style.zoom='1'
    }else{
    while(high-low>1){
     const mid=Math.floor((high+low)/2)
     if(fits(mid))low=mid
     else high=mid
    }
    spread.style.zoom=String(low/100)
    }
   }
   const dialog=spread.querySelector('dialog[open]')
   if(dialog instanceof HTMLDialogElement){
    dialog.style.zoom='1'
    for(let i=0;i<5 && dialog.scrollHeight>dialog.clientHeight;i++){
     dialog.style.zoom=String(Number(dialog.style.zoom)*dialog.clientHeight/dialog.scrollHeight*.98)
    }
   }
  }
  fit()
  const size=new ResizeObserver(fit)
  size.observe(area)
  const changes=new MutationObserver(fit)
  changes.observe(spread,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open']})
  area.addEventListener('load',fit,true)
  return ()=>{
   size.disconnect()
   changes.disconnect()
   area.removeEventListener('load',fit,true)
  }
 },[page])
 useLayoutEffect(()=>{
  document.body.classList.add('bookMode')
  return ()=>{clearFlips();document.body.classList.remove('bookMode')}
 },[])
 useEffect(()=>{

  function keys(e:KeyboardEvent){
   if(failed||!active||document.querySelector('dialog[open]')||e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement)return
   if(e.key==='Escape')close()
   const scrolls=paper.current?.classList.contains('scrolls')
   if(e.key==='ArrowRight'||(!scrolls&&e.key==='PageDown'))turn(page+1)
   if(e.key==='ArrowLeft'||(!scrolls&&e.key==='PageUp'))turn(page-1)
  }
  addEventListener('keydown',keys)
  return ()=>removeEventListener('keydown',keys)
 },[page,failed])
 return <div className={'library '+(active?'opened ':'')+(opening?'opening ':'')+(closed?'closing':'')}>
  {active&&<div className="reader" inert={failed} ref={reader}
   onTouchStart={e=>{
    const skip=e.touches.length>1||(visualViewport?.scale??1)>1.05||(e.target as Element).closest('dialog,textarea,input,label')
    swipe.current=skip?null:{x:e.touches[0].clientX,y:e.touches[0].clientY}
   }}
   onTouchEnd={e=>{
    const from=swipe.current
    swipe.current=null
    if(!from)return
    const dx=e.changedTouches[0].clientX-from.x,dy=e.changedTouches[0].clientY-from.y
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)turn(page+(dx<0?1:-1))
   }}>
   <div className="running">
    <div className="bookTabs" role="group" aria-label="Book navigation">
     <button title="Chapter index" aria-label="Chapter index" onClick={()=>turn(chapter.start)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18C1 6 13 8 20 3c1 11-3 18-13 15M3 22l12-12m-5 5v-4m0 4h4"/></svg>
     </button>
     <button title="All chapters" aria-label="All chapters" onClick={()=>turn(0)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11"/></svg>
     </button>
     <button title="Close book" aria-label="Close book" onClick={()=>close()}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18L18 6"/></svg>
     </button>
    </div>
    <i>{pages[page].title}</i>
   </div>
   <div ref={paper} key={page} className="paper" tabIndex={-1} aria-label={pages[page].title}
   >
    {!opening&&!closed&&<Breeze/>}<Spread page={page} turn={turn}/>
   </div>
   {page>0&&<button className="edgeTurn left" aria-label="Previous page" onClick={()=>turn(page-1)}/>}
   {page<pages.length-1&&<button className="edgeTurn right" aria-label="Next page" onClick={()=>turn(page+1)}/>}
   <div className="foot" aria-live="polite"><i>{page*2+1}</i><i>{page*2+2}</i></div>
  </div>}
  <div className="motionStage" inert ref={fx}/>
  {(!active||opening||closed)&&<div className="case" ref={desk} inert={active||!!loading||failed}>
   <button className="binding" aria-label="Open chapter index" onClick={()=>open(0)}>
    <span className="stamp"><strong>{journal}</strong><span>A botanical journal</span></span>
   </button>
   {saved>0&&<button className="ribbon" title={'Resume · '+pages[saved].title} aria-label={'Resume reading at '+pages[saved].title} onClick={()=>open(saved)}/>}
  </div>}
  {(loading||failed)&&<div className="bookLoader" role="status">
   {failed?<button onClick={()=>{fail(false);if(loading)retry(attempt+1)}}>Illustration unavailable · {loading?'Retry':'Return to book'}</button>:<><span/>{loading}</>}
  </div>}
 </div>
}
