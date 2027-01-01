import {useState} from 'react'
import {anatomy,refs} from './study'
export function Inspect(){
 const [selected,set]=useState(0)
 const options=anatomy
 return <div className="spread">
 <div className="plate"><img loading="lazy" src={'assets/branch.png'} alt={'Two maple leaves, buds and a pair of winged fruits'}/>
 {[[40,22],[59,18],[45,58]].map(([x,y],i)=><button className="pin" key={i} style={{left:x+'%',top:y+'%'}} aria-label={options[i][0]} aria-pressed={selected===i} onClick={()=>set(i)}>{i+1}</button>)}</div>
 <article><h2>Anatomy</h2><p className="question">Look closely at the first true leaves. Where do their veins meet?</p><div className="choices">{options.map(([name],i)=><button key={name} aria-pressed={selected===i} onClick={()=>set(i)}>{i+1+' · '}{name}</button>)}</div>
 <h3>{options[selected][0]}</h3><p aria-live="polite">{options[selected][1]}</p></article></div>
}
export function Notes(){
 const [notes,edit]=useState(()=>{try{return localStorage.getItem('acer.notes')||''}catch{return ''}})
 const [status,say]=useState('')
 return <details className="notes"><summary>Try it yourself · Which buds open first?</summary>
 <article><p>Pick two twigs on the same maple, one sunny and one shaded. Mark three buds on each. Every week, count how many have opened. What changes first?</p>
 <label>My observations · saved only in this browser<textarea rows={3} value={notes} placeholder="Date, weather, buds open on each twig…" onChange={e=>{edit(e.target.value);try{localStorage.setItem('acer.notes',e.target.value);say('Saved in this browser')}catch{say('Storage unavailable. Copy your notes before leaving.')}}}/></label><small role="status">{status}</small></article></details>
}
export function Tips(){
 return <>
 <div className="tips">
 <div><h3>In a pot</h3>Feel just below the surface. Water as the mix starts to dry. Check more often during hot weather.</div>
 <div><h3>In the ground</h3>Choose sheltered, well-drained soil. Water in dry spells while roots establish. Keep mulch away from the trunk.</div>
 <div><h3>Crisp edges?</h3>Check for strong sun, wind and dry soil. If the mix is already wet, check drainage before watering again.</div>
 </div></>
}
export function Resources(){
 return <><div className="sources">{refs.map(([name,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</div>
 <div className="bar"><i>Illustrations generated for this chapter. Growth stages and pruning are schematic.</i><a href="#cover">Back to cover ↑</a></div></>
}
