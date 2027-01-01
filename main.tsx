import {useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {journal,sections} from './study'
import {Studies,Training} from './Tree'
import {Breeze} from './Breeze'
import {Flight} from './Flight'
import './style.css'
import './scroll.css'

import {Book} from './Book'
import {Inspect,Notes,Tips,Resources} from './Shared'
function App(){
 const menu=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
 const update=()=>document.getElementById('cover')!.style.setProperty('--offset',Math.min(scrollY*.09,90)+'px')
 addEventListener('scroll',update,{passive:true})
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
 return ()=>removeEventListener('scroll',update)
 },[])
 return <>
 <Breeze/>
 <header><a href="#cover">{journal}</a><i/><button onClick={()=>menu.current?.showModal()}>Index <span/></button></header>
 <dialog ref={menu} aria-label="Chapter index"><button onClick={()=>menu.current?.close()}>Close ×</button>
 <nav onClick={()=>menu.current?.close()}><a href="#cover"><i>Japanese Maple</i></a>{sections.map((name,i)=><a key={name} href={'#s'+i}><small>0{i+1}</small> {name}</a>)}</nav></dialog>
 <section id="cover">
 <div className="title"><small>Chapter 01</small><h1>Japanese<br/>Maple</h1><i>Acer palmatum</i></div>
 <div className="specimen"><img src="assets/maple.png" alt="An illustrated Japanese maple trained as bonsai, with green foliage, moss and exposed roots"/><img className="crown" src="assets/maple.png" alt=""/><a href="#s2">Fig. 01</a></div>
 <a href="#s0" className="start">Unroll the chapter<span>↓</span></a></section>
 <div className="scroll">
   <Flight/>
   <section id="s0">
     <h2>Origins</h2>
     <article><p>Before the shallow pot and the pruning shears, there was a tree in the mountains.</p>
     <p>The Japanese maple grows wild in southwestern Korea and central and southern Japan. It belongs to the soapberry family, <i>Sapindaceae</i>.</p>
     <p>Follow a winged fruit as it spins away from the canopy.</p></article>
   </section>
   <section id="s1"><h2>From seed to tree</h2><Studies sheet="growth"/></section>
   <section id="s2"><Inspect/></section>
   <section id="s3"><h2>The passing seasons</h2><Studies sheet="seasons"/><Notes/></section>
   <section id="s4"><Training/></section>
   <section id="s5"><h2>Growing &amp; care</h2><Studies sheet="care"/><Tips/></section>
   <section id="s6"><h2>Resources</h2><Resources/></section>
 </div>
 </>
}
function Site(){
 const [scroll,setScroll]=useState(!!location.hash)
 useEffect(()=>{
  const sync=()=>setScroll(!!location.hash)
  addEventListener('hashchange',sync)
  return ()=>removeEventListener('hashchange',sync)
 },[])
 return scroll?<App/>:<Book/>
}
createRoot(document.getElementById('root')!).render(<Site/>)
