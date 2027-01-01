import {hinge,fold,imprint} from './paperMotion'
import {useState,useRef,useEffect,useLayoutEffect} from 'react'
import {flushSync} from 'react-dom'
import {journal,sections} from './study'
import {Studies,Training} from './Tree'
import {Inspect,Notes,Tips,Resources} from './Shared'
import {Breeze} from './Breeze'
import './book.css'

const titles=['Contents','Japanese Maple',...sections.slice(0,6),'Care & observation','Resources']
const key='maple.bookmark'
const illustrations=['branch','maple','valley','growth','branch','seasons','training','care']
const chapters=[{title:titles[1],start:1}]
const cache=new Map<string,Promise<HTMLImageElement>>()
function load(name:string){
 const cached=cache.get(name)
 if(cached)return cached
 const image=new Image()
 image.src='assets/'+name+'.png'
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
 try{const n=Number(localStorage.getItem(key));return titles[n]?n:0}catch{return 0}
}
function ChapterIndex({start,turn}:{start:number,turn:(n:number)=>void}){
 const end=chapters.find(chapter=>chapter.start>start)?.start??titles.length
 return <nav className="chapterIndex" aria-label="Chapter sections">
  {titles.slice(start+1,end).map((title,i)=>{
   const target=start+i+1
   return <button key={target} onClick={()=>turn(target)}>
    {title}<span/><i>{String(target*2+1).padStart(2,'0')}</i>
   </button>
  })}
 </nav>
}
function Spread({page,turn}:{page:number,turn:(n:number)=>void}){
 switch(page){
 case 0:return <div className="folio contents"><div className="frontispiece"><img src="assets/branch.png" alt="Japanese maple twig and winged fruits"/><i>Acer palmatum</i></div>
  <div><small>{journal}</small><h2>Contents</h2>{chapters.map(({title,start},i)=><button key={title} onClick={()=>turn(start)}>Chapter {i+1} · {title}<span/><i>{String(start*2+1).padStart(2,'0')}</i></button>)}</div></div>
 case 1:return <div className="folio opener">
  <div className="chapterIntro">
   <div><small>Chapter I</small><h1>Japanese Maple</h1><i>Acer palmatum</i></div>
   <ChapterIndex start={page} turn={turn}/>
  </div>
  <div className="treePlate"><div className="specimen"><img src="assets/maple.png" alt="Japanese maple bonsai"/><img className="crown" src="assets/maple.png" alt=""/></div><button onClick={()=>turn(4)}>Fig. 01 · Explore the specimen</button></div></div>
 case 2:return <div className="folio origins"><div><small>East Asia</small><h2>Origins</h2><p>Before the shallow pot and the pruning shears, there was a tree in the mountains.</p>
 <p>The Japanese maple grows wild in southwestern Korea and central and southern Japan. It belongs to the soapberry family, <i>Sapindaceae</i>.</p></div>
 <div><img src="assets/valley.png" alt="A maple above a misty mountain valley"/><i>Follow a winged fruit as it spins away from the canopy.</i></div></div>
 case 3:case 5:case 7:return <div className="folio plates"><h2>{titles[page]}</h2><Studies sheet={page===3?'growth':page===5?'seasons':'care'}/></div>
 case 4:return <Inspect/>
 case 6:return <Training/>
 case 8:return <div className="folio observing"><div><h2>After planting</h2><Tips/></div><div><h2>Observation</h2><Notes/></div></div>
 default:return <div className="folio end"><div><small>Chapter I</small><h2>Resources</h2><i>Japanese maple</i></div><div><Resources/><button onClick={()=>turn(0)}>Return to contents ↑</button></div></div>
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
   warm(['branch',...chapters.map(c=>illustrations[c.start])])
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
  if(n>0){save(n);try{localStorage.setItem(key,String(n))}catch{/* session only */}}
 }
 async function prepare(n:number){
  busy.current=true
  const name=illustrations[n]
  if(n>0)warm(illustrations.slice(1))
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
 async function open(n:number){
  if(busy.current||!await prepare(n))return
  flushSync(()=>{setPage(n);setOpening(true)})
  const finish=()=>{
   remember(n)
   flushSync(()=>setOpening(false))
   busy.current=false
   paper.current?.focus({preventScroll:true})
  }
  if(reduced())finish()
  else hinge(fx.current!,reader.current!,desk.current!,false,finish)
 }
 function close(){
  if(busy.current)return
  clearFlips()
  busy.current=true
  flushSync(()=>setClosed(true))
  const finish=()=>{
   flushSync(()=>{setPage(-1);setClosed(false)})
   busy.current=false
   desk.current?.querySelector('button')?.focus()
  }
  if(reduced())finish()
  else hinge(fx.current!,reader.current!,desk.current!,true,finish)
 }
 async function turn(n:number){
  if(busy.current||n===page||document.querySelector('dialog[open]'))return
  if(n<0||n>=titles.length)return
  if(!await prepare(n))return
  const previous=reduced()?null:imprint(reader.current!)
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
 }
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
   if(!fits(100)){
    let low=1,high=100
    while(high-low>1){
     const mid=Math.floor((high+low)/2)
     if(fits(mid))low=mid
     else high=mid
    }
    spread.style.zoom=String(low/100)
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
   if(failed||!active||document.querySelector('dialog[open]')||e.target instanceof HTMLTextAreaElement)return
   if(e.key==='Escape')close()
   if(e.key==='ArrowRight'||e.key==='PageDown')turn(page+1)
   if(e.key==='ArrowLeft'||e.key==='PageUp')turn(page-1)
  }
  addEventListener('keydown',keys)
  return ()=>removeEventListener('keydown',keys)
 },[page,failed])
 return <div className={'library '+(active?'opened ':'')+(opening?'opening ':'')+(closed?'closing':'')}>
  {active&&<div className="reader" inert={failed} ref={reader}>
   <div className="running">
    <div className="bookTabs" role="group" aria-label="Book navigation">
     <button title="Chapter index" aria-label="Chapter index" onClick={()=>turn(chapter.start)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18C1 6 13 8 20 3c1 11-3 18-13 15M3 22l12-12m-5 5v-4m0 4h4"/></svg>
     </button>
     <button title="All chapters" aria-label="All chapters" onClick={()=>turn(0)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11"/></svg>
     </button>
     <button title="Close book" aria-label="Close book" onClick={close}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18L18 6"/></svg>
     </button>
    </div>
    <i>{titles[page]}</i>
   </div>
   <div ref={paper} key={page} className="paper" tabIndex={-1} aria-label={titles[page]}
   >
    {!opening&&!closed&&<Breeze/>}<Spread page={page} turn={turn}/>
   </div>
   {page>0&&<button className="edgeTurn left" aria-label="Previous page" onClick={()=>turn(page-1)}/>}
   {page<titles.length-1&&<button className="edgeTurn right" aria-label="Next page" onClick={()=>turn(page+1)}/>}
   <div className="foot" aria-live="polite"><i>{page*2+1}</i><i>{page*2+2}</i></div>
  </div>}
  <div className="motionStage" inert ref={fx}/>
  {(!active||opening||closed)&&<div className="case" ref={desk} inert={active||!!loading||failed}>
   <button className="binding" aria-label="Open chapter index" onClick={()=>open(0)}>
    <span className="stamp"><strong>{journal}</strong><span>A botanical journal</span></span>
   </button>
   {saved>0&&<button className="ribbon" title={'Resume · '+titles[saved]} aria-label={'Resume reading at '+titles[saved]} onClick={()=>open(saved)}/>}
  </div>}
  {(loading||failed)&&<div className="bookLoader" role="status">
   {failed?<button onClick={()=>{fail(false);if(loading)retry(attempt+1)}}>Illustration unavailable · {loading?'Retry':'Return to book'}</button>:<><span/>{loading}</>}
  </div>}
 </div>
}
