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
function bookmark(){
 try{const n=Number(localStorage.getItem(key));return titles[n]?n:0}catch{return 0}
}
function Spread({page,turn}:{page:number,turn:(n:number)=>void}){
 switch(page){
 case 0:return <div className="folio contents"><div className="frontispiece"><img src="assets/branch.png" alt="Japanese maple twig and winged fruits"/><i>Acer palmatum</i></div>
  <div><small>Chapter I</small><h2>Contents</h2>{titles.slice(1).map((title,i)=><button key={title} onClick={()=>turn(i+1)}>{title}<span/><i>{String(i*2+3).padStart(2,'0')}</i></button>)}</div></div>
 case 1:return <div className="folio opener"><div><small>Chapter I</small><h1>Japanese<br/>Maple</h1><i>Acer palmatum</i></div><div className="treePlate"><div className="specimen"><img src="assets/maple.png" alt="Japanese maple bonsai"/><img className="crown" src="assets/maple.png" alt=""/></div><button onClick={()=>turn(4)}>Fig. 01 · Explore the specimen</button></div></div>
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
 const [page,setPage]=useState(-1)
 const [saved,save]=useState(bookmark)
 const [opening,setOpening]=useState(false)
 const [closed,setClosed]=useState(false)
 const paper=useRef<HTMLDivElement>(null), fx=useRef<HTMLDivElement>(null)
 const busy=useRef(false)
 const desk=useRef<HTMLDivElement>(null),reader=useRef<HTMLDivElement>(null)
 const active=page>=0

 function remember(n:number){
  if(n>0){save(n);try{localStorage.setItem(key,String(n))}catch{/* session only */}}
 }
 function open(n:number){
  if(busy.current)return
  busy.current=true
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
 function turn(n:number){
  if(busy.current||n===page||document.querySelector('dialog[open]'))return
  if(n<0||n>=titles.length){close();return}
  const previous=reduced()?null:imprint(reader.current!)
  flushSync(()=>setPage(n))
  remember(n)
  paper.current!.focus({preventScroll:true})
  if(!previous)return
  busy.current=true
  fold(fx.current!,previous,reader.current!,n<page,()=>{busy.current=false})
 }
 useLayoutEffect(()=>{
  document.body.classList.add('bookMode')
  return ()=>document.body.classList.remove('bookMode')
 },[])
 useEffect(()=>{

  function keys(e:KeyboardEvent){
   if(!active||document.querySelector('dialog[open]')||e.target instanceof HTMLTextAreaElement)return
   if(e.key==='Escape')close()
   if(e.key==='ArrowRight'||e.key==='PageDown')turn(page+1)
   if(e.key==='ArrowLeft'||e.key==='PageUp')turn(page-1)
  }
  addEventListener('keydown',keys)
  return ()=>removeEventListener('keydown',keys)
 },[page])
 return <div className={'library '+(active?'opened ':'')+(opening?'opening ':'')+(closed?'closing':'')}>
  {active&&<div className="reader" ref={reader}>
   <div className="running"><button onClick={close}>‹ Close book</button><i>{titles[page]}</i><button onClick={()=>turn(0)}>Contents</button></div>
   <div ref={paper} key={page} className="paper" tabIndex={-1} aria-label={titles[page]}
   >
    {!opening&&!closed&&<Breeze/>}<Spread page={page} turn={turn}/>
   </div>
   <button className="edgeTurn left" aria-label={page?"Previous page":"Close book"} onClick={()=>turn(page-1)}/>
   <button className="edgeTurn right" aria-label={page===titles.length-1?"Close book":"Next page"} onClick={()=>turn(page+1)}/>
   <div className="foot"><button onClick={()=>turn(page-1)}>← {page?'Previous':'Close'}</button>
   <i aria-live="polite">{page*2+1}　·　{page*2+2}</i>
   <button onClick={()=>turn(page+1)}>{page===titles.length-1?'Close book':'Next'} →</button></div>
  </div>}
  <div className="motionStage" inert ref={fx}/>
  {(!active||opening||closed)&&<div className="case" ref={desk} inert={active}>
   <div className="binding">
    <div className="stamp"><h1>{journal}</h1><span>A botanical journal</span></div>
    <div className="actions">
     <button onClick={()=>open(saved||1)}>{saved?'Continue reading':'Open the book'}</button>
     <button onClick={()=>open(0)}>Contents</button>
     {saved>1&&<button onClick={()=>open(1)}>Start again</button>}
    </div>
   </div>
  </div>}
 </div>
}
