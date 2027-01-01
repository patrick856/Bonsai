import {useState} from 'react'
import {growth,seasons,refs} from './study'

function Limb({level,length,season,seed,age}:{level:number,length:number,season:number,seed:number,age:number}){
 const width=level*level*.46
 const tilt=Math.sin(seed*17)*length*.14
 const leafScale=age===2?1.6:age===3?1.25:1
 return <g>
 <path d={`M${-width/2},0 Q${tilt*2-width*.6},${-length*.55} ${tilt-width*.32},${-length} l${width*.64},0 Q${tilt*2+width*.42},${-length*.55} ${width/2},0`} fill={level>2?'#5a4434':'#72533b'}/>
 <g transform={`translate(${tilt} ${-length+1})`}>
 {level>1?[-1,1,0].map((side,i)=><g key={i} transform={`rotate(${side*(32+12*Math.sin(seed+i))+6*Math.cos(seed)})`}>
 <Limb level={level-1} length={length*(side ? .69 : .8)} season={season} seed={seed*3+i} age={age}/>
 </g>):[-1,1].map(side=><g key={side} transform={`rotate(${side*(55+30*Math.sin(seed))}) scale(${leafScale})`}>
 <path d="M0 0V-5" stroke="#783828" strokeWidth=".8"/>
 <path className="leaf" style={{opacity:season===3?0:.74+.18*Math.sin(seed),fill:[seed%3?'#a8a253':'#ae603e',seed%2?'#596a34':'#88904b',['#bb5429','#c88b32','#9b3824'][seed%3]][season]}} d="M0 -4 -11 -6 -6 -9 -17 -16 -7 -13 -12 -25 -3 -17 0 -32 3 -17 12 -25 7 -13 17 -16 6 -9 11 -6Z"/>
 </g>)}
 </g></g>
}
export function Source({id}:{id:number}){
 return <a className="source" href={refs[id][1]} target="_blank" rel="noreferrer">{refs[id][0]} ↗</a>
}
export function Tree({mode}:{mode:'grow'|'season'|'train'}){
 const [step,set]=useState(mode==='grow'?2:1)
 const [cuts,cut]=useState<number[]>([])
 const [angle,bend]=useState(0)
 const train=mode==='train', grow=mode==='grow'
 const age=grow?step:4, season=mode==='season'?step:1
 const data=grow?growth:seasons
 return <div className="spread">
 <div className="diagram">
 <svg viewBox="0 0 520 460" role="img" aria-label={train?'Illustrative maple with two side branches and an upright shoot':data[step][0]+' schematic'}>
 <defs><linearGradient id="earth" x2="0" y2="1"><stop stopColor="#c4a477" stopOpacity=".46"/><stop offset="1" stopColor="#c4a477" stopOpacity="0"/></linearGradient></defs>
 <g transform="translate(260 326)">
 <path d="M-232 0 Q-110 -4 0 0 T232 0V128H-232Z" fill="url(#earth)"/>
 <path d="M-232 0 Q-110 -4 0 0 T232 0" fill="none" stroke="#977555"/>
 {age>0&&<g transform={`scale(${age/4})`}>
 {Array.from({length:age===1?1:17},(_,i)=><g key={i} transform={`rotate(${i%2?i*5:-i*5}) scale(${1+.28*Math.sin(i)})`} stroke="#755138" fill="none">
 <path d="M0 0 Q-9 22 4 43 T-2 96" strokeWidth="2"/>
 <path d="M2 41q22 12 26 35m-23-17q-21 3-25 24M-3 20l-19 18" strokeWidth=".9"/>
 </g>)}</g>}
 {age<2?<ellipse cy="2" rx="12" ry="7" fill="#835137"/>:
 train?<><path d="M0 0 Q-24 -66 0 -125" fill="none" stroke="#5a4434" strokeWidth="14"/>
 {[-46,0,46].map((a,i)=>!cuts.includes(i)&&<g key={i} transform={`translate(0 -122) rotate(${a+(i===2?angle:0)})`}><Limb level={4} length={53} seed={4+i} age={4} season={1}/></g>)}</>:
 <Limb level={age+1} length={[0,0,32,60,82][age]} seed={4} season={season} age={age}/>}
 </g></svg>
 <small>{train?'Training study · illustrative only':grow?'Growth stages · not to scale':'Seasonal study · one example'}</small></div>
 <article>{train?<><h3>Shape a crown</h3><p>Imagine a low, spreading canopy. Try removing the upright shoot, then adjust the right branch to change the silhouette.</p>
 <div className="choices">{['Left','Upright','Right'].map((n,i)=><button key={n} disabled={cuts.includes(i)||cuts.length===2} onClick={()=>cut([...cuts,i])}>Cut {n.toLowerCase()}</button>)}</div>
 <label>Right branch angle <input type="range" min="-20" max="25" disabled={cuts.includes(2)} value={angle} onChange={e=>bend(+e.target.value)}/></label>
 <p aria-live="polite">{cuts.length===2?'Only one leader remains. Compare the lost foliage with the original crown.':cuts.includes(1)?'The remaining limbs now form a wider, lower crown.':cuts.length?'Removing a side limb shifts the visual weight to the opposite side.':'On a real tree, consider health and season before pruning. Check training wire often as branches thicken.'}</p>
 <button disabled={!cuts.length} onClick={()=>cut(cuts.slice(0,-1))}>Undo cut</button> <button onClick={()=>{cut([]);bend(0)}}>Reset</button><Source id={4}/></>:<>
 <h3>{data[step][0]}</h3><p aria-live="polite">{data[step][1]}</p>
 <input aria-label={grow?'Growth stage':'Season'} aria-valuetext={data[step][0]} type="range" min="0" max={data.length-1} value={step} onChange={e=>set(+e.target.value)}/>
 <div className="choices">{data.map(([name],i)=><button key={name} aria-pressed={i===step} onClick={()=>set(i)}>{name}</button>)}</div>
 <Source id={grow?2:3}/></>}</article></div>
}

