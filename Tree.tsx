import {useRef, useState} from 'react'
import {plates,refs} from './study'

type Sheet = keyof typeof plates
function Picture({sheet, index}:{sheet:Sheet,index:number}) {
  // The care sheet has a slightly higher dividing line than the others.
  const split = sheet === 'care' ? 47 : 50
  const start = index < 2 ? 0 : split
  const height = index < 2 ? split : 100 - split
  return <span className="picture">
    <img src={'assets/'+sheet+'.webp'} loading="lazy" alt={plates[sheet][index][2]}
      style={{left:index%2 ? '-100%' : '0',top:(-100*start/height)+'%',height:(10000/height)+'%'}}/>
  </span>
}

export function Studies({sheet}:{sheet:Sheet}) {
  const items=plates[sheet]
  const [active,select]=useState(0)
  const modal=useRef<HTMLDialogElement>(null)
  const move=(by:number)=>select(i=>(i+by+items.length)%items.length)
  return <>
    <div className="lead">
      <i>{sheet==='care'?'Use these steps for a patio pot. Shallow bonsai pots need different care.':sheet==='growth'?'Seeds can grow into different-looking trees. If you bought a young maple, go straight to planting.':'This example follows a UK garden. Watch your own buds and local frost dates.'}</i>

    </div>
    <ol className={'studies '+sheet}>
      {items.map(([title,caption],i)=><li key={title}>
        <button aria-label={'Enlarge '+title} onClick={()=>{select(i);modal.current?.showModal()}}>
          <Picture sheet={sheet} index={i}/>
          <span className="caption"><em>0{i+1}</em>{title}</span>
        </button>
        <p>{caption}</p>
      </li>)}
    </ol><div className="legend">Tap a picture to enlarge it · <a href={refs[3][1]} target="_blank" rel="noreferrer">RHS growing guide ↗</a></div>
    <dialog className="detail" ref={modal} aria-label="Enlarged illustration"
      onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
      <div className="bar"><small>Acer palmatum · 0{active+1} / 04</small><button onClick={()=>modal.current?.close()}>Close ×</button></div>
      <div aria-live="polite">
        <Picture sheet={sheet} index={active}/>
        <h3>{items[active][0]}</h3>
        <p>{items[active][1]}</p><i>{items[active][3]}</i>
      </div>
      <div className="bar"><button onClick={()=>move(-1)}>← Previous</button><button onClick={()=>move(1)}>Next →</button></div>
    </dialog>
  </>
}

// Clip at the fork so that the right shoot pivots precisely where it joins the trunk.
const limbs=[
  'polygon(0 0,30% 0,30% 26%,47.7% 54.6%,47.7% 57%,0 57%)',
  'polygon(30% 0,70% 0,70% 26%,50.4% 53.2%,47.7% 53.2%,30% 26%)',
  'polygon(70% 0,100% 0,100% 57%,51.3% 57%,51.3% 52%,70% 26%)'
]
const names=['Left','Upright','Right']
type Shape={cut:number[],angle:number}
const initial:Shape={cut:[],angle:0}
export function Training(){
  const [history,save]=useState([initial])
  const {cut,angle}=history[history.length-1]
  const targets=['Raise','Level','Lower']
  const change=(shape:Shape)=>save([...history,shape])
  return <div className="spread training">
    <div className="trainer" role="img" aria-label={'Training maple. Remaining shoots: '+names.filter((_,i)=>!cut.includes(i)).join(', ')+(!cut.includes(2)?'. Right shoot at '+angle+' degrees from original.':'')}>
      <img src="assets/training.webp" alt="" loading="lazy" style={{clipPath:'polygon(0 57%,47.7% 57%,47.7% 53.1%,51.3% 53.1%,51.3% 57%,100% 57%,100% 100%,0 100%)'}}/>
      {limbs.map((clipPath,i)=><img key={i} src="assets/training.webp" alt="" loading="lazy"
        style={{clipPath,opacity:cut.includes(i)?0:1,transform:'rotate('+(i===2?angle:0)+'deg)'}}/>)}
    </div>
    <article>
      <h2>Shape a bonsai</h2>
      <p>Try cutting the upright shoot in this drawing. Watch how the outline changes, then undo the cut. Leave your real tree untouched.</p>
      <small>Remove a shoot</small>
      <div className="choices">{names.map((name,i)=><button key={i} disabled={cut.includes(i)||cut.length===2} onClick={()=>change({cut:[...cut,i],angle})}>Cut {name.toLowerCase()}</button>)}</div>
      <small>Move the right shoot</small>
      <div className="choices">{[-11,0,14].map((a,i)=><button key={a} disabled={cut.includes(2)} aria-pressed={angle===a} onClick={()=>{if(angle!==a)change({cut,angle:a})}}>{i===1?'Original':targets[i]}</button>)}</div>
      <p className="result" aria-live="polite">{cut.length===2?'Only one shoot remains. Undo a cut to restore a fuller shape.':cut.includes(1)?'The two side shoots now make a lower, wider outline.':cut.length?'The tree is still as tall, but one side is lighter. Undo to restore the shoot.':angle?'Look at the gap between the trunk and the right shoot.':'On a real bonsai, leave weak growth alone. Pruning depends on health and season.'}</p>
      <button disabled={history.length===1} onClick={()=>save(history.slice(0,-1))}>Undo</button>　<button onClick={()=>save([initial])}>Reset tree</button>
      <a className="bonsaiSource" href={refs[5][1]} target="_blank" rel="noreferrer">Bonsai care ↗</a>
    </article>
  </div>
}
