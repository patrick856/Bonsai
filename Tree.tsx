import {useRef, useState} from 'react'
import {plates} from './study'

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
      <i>{sheet==='care'?'Below the branches, the roots need space. Start with a young maple in its nursery pot.':sheet==='growth'?'Inside each winged fruit is the beginning of a tree.':'Watch the branches disappear beneath the leaves and emerge again.'}</i>

    </div>
    <ol className={'studies '+sheet}>
      {items.map(([title,caption],i)=><li key={title}>
        <button aria-label={'Enlarge '+title} onClick={()=>{select(i);modal.current?.showModal()}}>
          <Picture sheet={sheet} index={i}/>
          <span className="caption"><em>0{i+1}</em>{title}</span>
        </button>
        <p>{caption}</p>
      </li>)}
    </ol><div className="legend">{sheet==='growth'?'Details shown at different scales · ':''}Select a study to enlarge</div>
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
      <h2>The art of bonsai</h2>
      <p>Winter reveals the structure a grower works with. Which shoot sets the height? Try a cut on this practice tree.</p>
      <div className="choices">{names.map((name,i)=><button key={i} disabled={cut.includes(i)||cut.length===2} onClick={()=>change({cut:[...cut,i],angle})}>Cut {name.toLowerCase()}</button>)}</div>
      <small>Right branch</small>
      <div className="choices">{[-11,0,14].map((a,i)=><button key={a} disabled={cut.includes(2)} aria-pressed={angle===a} onClick={()=>{if(angle!==a)change({cut,angle:a})}}>{i===1?'Original':targets[i]}</button>)}</div>
      <p className="result" aria-live="polite">{cut.length===2?'Only one shoot remains. Undo a cut to restore a fuller crown.':cut.includes(1)?'The two side shoots now define a lower, wider crown.':cut.length?'Removing a side shoot changes the balance, but the top stays just as high.':angle?'Follow the space between the trunk and the right shoot as its angle changes.':'This is a study of shape. Real pruning depends on the tree’s health and the season.'}</p>
      <button disabled={history.length===1} onClick={()=>save(history.slice(0,-1))}>Undo</button>　<button onClick={()=>save([initial])}>Reset tree</button>
    </article>
  </div>
}
