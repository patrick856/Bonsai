import {useState} from 'react'
import {anatomy,refs} from './study'

export function SiteGuide(){
 return <div className="folio field guide">
  <div className="figurePage"><small>Japanese maple · Garden planting</small>
   <h2>Find a sheltered spot</h2>
   <p>Choose light shade away from drying winds and large tree roots. For pots, turn the page.</p>
   <img className="valley" src="assets/valley.webp" alt="A maple sheltered beside a mountain valley"/>
  </div>
  <div className="reading">
   <section><h3>Prepare the hole</h3><p>In Britain, plant in autumn or winter. Soak the soil around the roots. Dig two to three times as wide as this root ball and just as deep.</p></section>
   <section><h3>Keep the trunk clear</h3><p>Remove the pot. Loosen crowded roots. Keep the wide base of the trunk level with the ground. Refill and water thoroughly.</p></section>
   <section><h3>Protect the roots</h3><p>Spread bark over the soil, leaving 10 cm clear around the trunk. Check for dry roots in summer.</p></section>
   <div className="evidence"><a href={refs[3][1]} target="_blank" rel="noreferrer">RHS · Maples ↗</a><a href={refs[6][1]} target="_blank" rel="noreferrer">RHS · Planting trees ↗</a></div>
  </div>
 </div>
}
export function Inspect(){
 return <div className="folio field guide">
  <div className="figurePage"><small>Japanese maple</small><h2>Meet the maple</h2>
   <p>Follow the leaf stalk down to the twig. Then look for the buds and the pair of pink wings.</p>
   <div className="plate"><img src="assets/branch.webp" alt="Maple leaves, buds on the twig and two winged fruits"/>
   {[[40,22],[59,18],[45,58]].map(([x,y],i)=><span className="pin" key={i} style={{left:x+'%',top:y+'%'}}>{i+1}</span>)}</div>
  </div>
  <div className="reading">{anatomy.map(([name,text],i)=><section key={name}><h3>{i+1} · {name}</h3><p>{text}</p></section>)}
   <div className="evidence"><a href={refs[1][1]} target="_blank" rel="noreferrer">NC State · Japanese maple ↗</a></div>
  </div></div>
}

export function Notes(){
 const [notes,edit]=useState(()=>{try{return localStorage.getItem('acer.notes')||''}catch{return ''}})
 const [status,say]=useState('')
 return <div className="notes"><h2>Field notes</h2>
 <article><p>Mark three buds on a sunny twig and three in shade. Each week, count how many have opened.</p>
 <label>My observations in this browser<textarea rows={3} value={notes} placeholder="Date, weather, buds open on each twig…" onChange={e=>{edit(e.target.value);try{localStorage.setItem('acer.notes',e.target.value);say('Saved in this browser')}catch{say('Storage unavailable. Copy your notes before leaving.')}}}/></label><small role="status">{status}</small></article></div>
}
export function Tips(){
 return <>
 <div className="tips">
 <div><h3>Garden soil</h3>Check daily for the first week. When the root ball begins to dry, soak it and the surrounding soil slowly. Later in the first summer, a deep soak once a week may be enough in dry UK weather.</div>
 <div><h3>Patio pot</h3>Check each morning in heat. If the mix is drying, water until the pot drains. If damp, wait. A hot spell can mean watering daily.</div>
 <div><h3>Shallow bonsai pot</h3>Check daily in the growing season and again on hot afternoons. Water thoroughly when the top starts drying. Small pots can need two drinks a day.</div>
 </div></>
}
export function Resources(){
 return <><div className="sources">{refs.map(([name,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</div>
 <div className="bar"><i>Generated art. Growth and pruning are illustrative.</i></div></>
}
