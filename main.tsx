import {useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {journal,sections,anatomy,care,refs} from './study'
import {Source,Tree} from './Tree'
import './style.css'

function Inspect({plant=false}:{plant?:boolean}){
 const [selected,set]=useState(0)
 const options=plant?anatomy:care
 return <div className="spread">
 <div className="plate"><img loading="lazy" src={plant?'assets/branch.png':'assets/maple.png'} alt={plant?'Two maple leaves, buds and a pair of winged fruits':'Maple growing in a shallow container'}/>
 {plant&&[[40,22],[59,18],[45,58]].map(([x,y],i)=><button className="pin" key={i} style={{left:x+'%',top:y+'%'}} aria-label={options[i][0]} aria-pressed={selected===i} onClick={()=>set(i)}>{i+1}</button>)}</div>
 <article><div className="choices">{options.map(([name],i)=><button key={name} aria-pressed={selected===i} onClick={()=>set(i)}>{plant?i+1+' · ':''}{name}</button>)}</div>
 <h3>{options[selected][0]}</h3><p aria-live="polite">{options[selected][1]}</p><Source id={plant?1:3}/></article></div>
}
function Notes(){
 const [notes,edit]=useState(()=>{try{return localStorage.getItem('acer.notes')||''}catch{return ''}})
 const [status,say]=useState('')
 return <><article><h3>When do buds open?</h3><p>Choose two similar twigs on the same maple, one sunny and one shaded. Mark three buds on each. Once a week, count how many show an unfolded leaf. Record the date, weather and counts. Which twig opened first?</p>
 <p>Repeat on other trees before drawing conclusions. Light, temperature and the position of each twig can all influence your observations.</p>
 <label>Observation log<textarea rows={5} value={notes} placeholder="Date, conditions, sunny twig, shaded twig…" onChange={e=>{edit(e.target.value);try{localStorage.setItem('acer.notes',e.target.value);say('Saved in this browser')}catch{say('Local storage unavailable. Copy your notes before leaving.')}}}/></label><small role="status">{status}</small></article>
 <article><h3>Further reading</h3>{refs.map((_,i)=><Source key={i} id={i}/>)}<p><small>Artwork generated for this journal. Growth, seasonal change and training diagrams are schematic.</small></p><a href="#cover">Back to cover ↑</a></article></>
}
function App(){
 const menu=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
 const update=()=>document.documentElement.style.setProperty('--offset',Math.min(scrollY*.09,90)+'px')
 addEventListener('scroll',update,{passive:true})
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
 return ()=>removeEventListener('scroll',update)
 },[])
 return <>
 <header><a href="#cover">{journal}</a><button onClick={()=>menu.current?.showModal()}>Index <span/></button></header>
 <dialog ref={menu} aria-label="Chapter index"><button onClick={()=>menu.current?.close()}>Close ×</button>
 <nav onClick={()=>menu.current?.close()}><a href="#cover"><i>Japanese Maple</i></a>{sections.map((name,i)=><a key={name} href={'#s'+i}><small>0{i+1}</small> {name}</a>)}</nav></dialog>
 <section id="cover">
 <div className="title"><small>Chapter 01</small><h1>Japanese<br/>Maple</h1><i>Acer palmatum</i></div>
 <div className="specimen"><img src="assets/maple.png" alt="An illustrated Japanese maple trained as bonsai, with green foliage, moss and exposed roots"/><a href="#s2">Fig. 01</a></div>
 <a href="#s0" className="start">Scroll to explore<span>↓</span></a></section>
 {sections.map((name,i)=><section key={name} id={'s'+i}>
 <div className="heading"><small>0{i+1} / {i===0?'Biogeography':i===6?'Observation':'Acer palmatum'}</small><h2>{name}</h2></div>
 {i===0?<article><p>A maple can fit on a bench or spread above a garden path. Both forms belong to the same species. The difference lies in how the tree grows and how we guide it.</p>
 <p><i>Acer palmatum</i> belongs to the soapberry family, Sapindaceae. Its native range spans southwestern Korea and central and southern Japan, in temperate East Asia.</p><Source id={0}/></article>:
 i===2?<Inspect plant/>:i===5?<Inspect/>:i===6?<div className="spread"><Notes/></div>:<Tree mode={i===1?'grow':i===3?'season':'train'}/>}
 </section>)}</>
}
createRoot(document.getElementById('root')!).render(<App/>)
