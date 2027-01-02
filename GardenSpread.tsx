import {StudyArt,Workshop} from './Workshop'
import {useState,useRef} from 'react'
import type {Plant} from './garden'

export function BotanicalPlate({plant}:{plant:Plant}){
 const {plate,name}=plant
 if(plate>=6)return <div className="treePortrait" role="img" aria-label={name+' as a mature bonsai'}><StudyArt plant={plant} cell={0}/></div>
 return <div className="gardenArt" role="img" aria-label={'Watercolour of '+name} style={{
  backgroundPosition:(plate%3)*50+'% '+(plate<3?0:100)+'%',
  backgroundSize:'300% '+(plate<3?213.333:188.235)+'%',
  aspectRatio:plate<3?'512/480':'512/544'
 }}/>
}


function Evidence({plant,refs}:{plant:Plant,refs?:number[]}){
 return <nav className="evidence" aria-label="Growing references">{(refs??plant.sources.map((_,i)=>i)).map(i=>{
  const [publisher,topic,url]=plant.sources[i]
  return <a key={url} href={url} target="_blank" rel="noreferrer">{refs && plant.plate>=6 ? topic : publisher+' · '+topic} ↗</a>
 })}</nav>
}

function Notes({plant:p,back}:{plant:Plant,back:()=>void}){
 const key='garden.notes.'+p.slug
 const [note,edit]=useState(()=>{try{return localStorage.getItem(key)||''}catch{return ''}})
 const [status,say]=useState('')
 return <div className="folio field journalPage">
  <div><small>{p.name}</small><h2>Field notes</h2><p>{p.study}</p>
   <textarea rows={3} aria-label={p.name+' observations'} placeholder="Date, conditions and observations" value={note} onChange={e=>{
    edit(e.target.value)
    try{localStorage.setItem(key,e.target.value);say('Saved in this browser')}catch{say('Storage unavailable. Copy your notes before leaving.')}
   }}/><i role="status">{status||'Notes stay in this browser.'}</i></div>
  <div><h2>References</h2><Evidence plant={p}/>
   <p><i>Illustrations generated for this chapter. Diagrams are schematic.</i></p><button onClick={back}>Return to contents ↑</button></div>
 </div>
}

function BedWater(){
 const [area,changeArea]=useState('1')
 const [rain,changeRain]=useState('10')
 const litres=(25-Number(rain))*Number(area)
 const valid=Number(area)>0 && rain!=='' && Number(rain)>=0 && Number.isFinite(litres)
 return <div className="bedWater">
  <label>Bed area (m²)<input type="number" min="0.01" step="any" value={area} onChange={e=>changeArea(e.target.value)}/></label>
  <label>Weekly rain (mm)<input type="number" min="0" step="any" value={rain} onChange={e=>changeRain(e.target.value)}/></label>
  <output aria-live="polite">{!valid?'Check the area and rainfall.':litres<=0?'Target met. Check the soil.':
   (litres<0.1?'Under 0.1':Number(litres.toFixed(1)))+' L this week for the whole bed'}</output>
 </div>
}

export function GardenSpread({plant:p,section,back}:{plant:Plant,section:number,back:()=>void}){
 const [step,set]=useState(0)
 const zoom=useRef<HTMLDialogElement>(null)
 const lesson=p.lessons[section-1]
 if(!lesson)return <Notes plant={p} back={back}/>
 const {title,figure,caption,intro,passages,refs}=lesson
 const practice=lesson.id==='workshop'
 const measure=lesson.id==='amount'
 const art=<StudyArt plant={p} cell={figure} watering={lesson.id==='watering'}/>
 const actions=[
  ['Highlight the side shoot','Highlight the flower cluster','Highlight the leaf'],
  ['Show the cut','Show new growth','Show the original stem'],
  [],
  ['Show spring pruning','Show summer pruning'],
  ['Show the next ring','Show the centre opening','Show the first ring'],
  ['Lower to soil level','Lower below the soil','Raise above the soil'],
  ['Pinch the high tip','Show side growth','Restore the tip'],
  ['Trim beyond the fork','Show the new curve','Restore the branch']
 ][p.plate]
 const demo=practice&&actions.length>0
 const stage=p.plate===3?['Britain','Colorado and Illinois'][step]:passages[step][0]
 return <div className="folio field guide">
  <div className="figurePage">
   <small>{p.name} · {String(section).padStart(2,'0')}</small>
   <h2>{title}</h2>
   <p>{intro}</p>
   {measure?<BedWater/>:practice?<div className="diagram" role="img" aria-label={caption+(demo?' '+stage:'')}><Workshop plant={p} step={step}/></div>:
    <button className="studyZoom" aria-label={'Enlarge illustration. '+caption} onClick={()=>zoom.current?.showModal()}>{art}</button>}
   {demo&&<div className="demoControl"><i aria-live="polite">{stage}</i>
    <button onClick={()=>set((step+1)%actions.length)}>{actions[step]} →</button></div>}
   {!practice&&!measure&&<dialog className="plateDialog" ref={zoom} aria-label={caption} onClick={()=>zoom.current?.close()}>
    {art}<p>{caption}</p><button>Close illustration ×</button>
   </dialog>}
  </div>
  <div className="reading">
   {passages.map(([label,body])=><section key={label}><h3>{label}</h3><p>{body}</p></section>)}
   <Evidence plant={p} refs={refs}/>
  </div>
 </div>
}
