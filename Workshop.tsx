import type {Plant} from './garden'

export function StudyArt({plant,cell,watering=false}:{plant:Plant,cell:number,watering?:boolean}){
 if(plant.plate>=6)return <span className="studyArt treeCell" style={{
  backgroundImage:'url("assets/study-'+plant.plate+'.webp")',
  backgroundPosition:(cell%3)*50+'% '+Math.floor(cell/3)*50+'%'
 }}/>
 return <span className="studyArt" style={{
  backgroundImage:'url("assets/'+(watering?'watering':'study-'+plant.plate)+'.webp")',
  backgroundPosition:(cell%3)*50+'% '+(cell<3?0:100)+'%'
 }}/>
}

function Leaf({x,y,a,s=1}:{x:number,y:number,a:number,s?:number}){
 return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
  <path d="M0 0 Q26 -41 78 0 Q28 40 0 0" fill="#748349" stroke="#465734"/>
  <path d="M0 0H72 M22 0l18 -11 M22 0l18 11 M43 0l12 -7 M43 0l12 7" stroke="#e5dca3" fill="none"/>
 </g>
}
function Stem({d,w=5}:{d:string,w?:number}){
 return <path d={d} stroke="#556234" fill="none" strokeLinecap="round" strokeWidth={w}/>
}
function Tomato({step}:{step:number}){
 const [cx,cy]=[[85,168],[152,121],[281,99]][step]
 return <>
  <Stem d="M210 300 Q220 175 206 35" w={10}/>
  <Stem d="M213 228 Q152 190 72 161 M213 228 Q180 135 147 104 M210 114Q263 58 309 112"/>
  {[[87,168,192],[119,180,230],[120,180,148],[169,145,196],[160,126,232],[156,119,283],[208,67,210],[208,47,336]].map(([x,y,a],i)=><Leaf key={i} x={x} y={y} a={a} s={i<3?.85:.68}/>)}
  {[250,282,312].map((x,i)=><g key={x} transform={'translate('+x+' '+[100,94,117][i]+')'}>
   <path fill="#e7a72c" stroke="#97621d" d="M0 -18L5 -6L18 -5L7 3L12 17L0 8L-12 17L-7 3L-18 -5L-5 -6Z"/>
  </g>)}
  <circle cx={cx} cy={cy} r={step===1?51:56} fill="none" stroke="#963e25" strokeDasharray="5 4" strokeWidth="2.5"/>
 </>
}
function Basil({step}:{step:number}){
 return <>
  <Stem d="M180 290 V170" w={9}/>
  {[-1,1].map(sign=><g key={sign} transform={'translate(180 0) scale('+sign+' 1)'}>
   <Leaf x={0} y={198} a={-14} s={1.83}/>
   <Leaf x={0} y={258} a={9} s={1.42}/>
   {step===0&&<Leaf x={0} y={99} a={-31} s={1.15}/>}
   {step===2?<><Stem d="M0 196 Q49 144 68 83"/><Leaf x={58} y={110} a={-16}/><Leaf x={58} y={110} a={-119} s={.78}/><Leaf x={68} y={83} a={-65} s={.8}/></>:<Leaf x={2} y={195} a={-55} s={.38}/>}
  </g>)}
  {step===0&&<><Stem d="M180 177V54" w={7}/><Leaf x={180} y={66} a={-65} s={.63}/></>}
  {step<2&&<path d="M135 169H225" stroke="#943728" strokeWidth="3" strokeDasharray="5 4"/>}
 </>
}
function Disc({step}:{step:number}){
 const band=[108,70,30][step]
 return <g transform="translate(180 157)">
  {Array.from({length:36},(_,i)=><ellipse key={i} transform={'rotate('+i*10+')'} rx={11} ry={38} cy={-116} fill="#e5ac32" stroke="#ae601e"/>)}
  <circle r="119" fill="#533721"/>
  {Array.from({length:470},(_,i)=>{
    const r=5.3*Math.sqrt(i),angle=i*2.39996
    return <circle key={i} cx={r*Math.cos(angle)} cy={r*Math.sin(angle)} r={4.1}
      fill={r<band-10?'#382619':r<band+4?'#ffc135':r<band+17?'#fff1b1':'#986535'}/>
  })}
 </g>
}
function Depth({step}:{step:number}){
 return <>
  <path fill="#99643a33" d="M15 153H345V308H15Z"/>
  <g transform={'translate(0 '+(step-1)*34+')'}>
   {[-1,1].map(sign=><g key={sign} transform={'translate(180 151) scale('+sign+' 1)'}>
    <Stem d="M0 0Q15 -61 72 -64 M0 0L12 -60"/>
    <Leaf x={65} y={-65} a={-30} s={1.07}/><Leaf x={65} y={-63} a={15} s={1.07}/><Leaf x={65} y={-65} a={-88} s={.58}/>
    <Leaf x={10} y={-51} a={-57} s={.81}/>
    {[0,1,2,3].map(i=><g key={i} transform={'rotate('+(-14*i)+')'} stroke="#87552c" fill="none">
     <path strokeWidth="2.5" d="M0 0q-14 22 2 48t-3 76"/>
     <path d="M1 48l21 16m-15 9l-20 27M-3 38l-20 9"/>
    </g>)}
   </g>)}
   <ellipse cx="180" cy="151" rx="16" ry="13" fill="#975c28"/>
  </g>
  <path d="M15 153H345" stroke="#774020" strokeDasharray="9 4" strokeWidth="3"/>
 </>
}

export function Workshop({plant,step}:{plant:Plant,step:number}){
 if(plant.plate>=6)return <TreePractice wide={plant.plate===6} step={step}/>
 if(plant.plate===2)return <div className="comparison">
  <div><StudyArt plant={plant} cell={2}/>Male</div><div><StudyArt plant={plant} cell={3}/>Female</div>
 </div>
 if(plant.plate===3)return <div className="climate">
  <StudyArt plant={plant} cell={step===0?2:step===1?0:4}/>
  <div>{['Spring','Summer','Autumn','Winter'].map((s,i)=><span key={s} className={i===(step===0?1:0)?'seasonMark':''}>{s}</span>)}</div>
 </div>
 return <svg viewBox="0 0 360 320" aria-hidden="true">
  {plant.plate===0?<Tomato step={step}/>:plant.plate===1?<Basil step={step}/>:plant.plate===4?<Disc step={step}/>:<Depth step={step}/>}
 </svg>
}

function Spray({x,y,rotation=0,young=false}:{x:number,y:number,rotation?:number,young?:boolean}){
 return <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
  <path d="M0 0Q-2 -22 0 -50" stroke="#505c27" fill="none" strokeWidth="1.6"/>
  {Array.from({length:6},(_,n)=>[-1,1].map(s=>
   <ellipse key={s+':'+n} transform={`translate(0 ${-6-n*7}) scale(${s} 1) rotate(-28)`} cx="9" rx={10-n*.65} ry="3.8" fill={young?'#87a542':n%2?'#516d33':'#6e863a'}/>))}
 </g>
}

function TreePractice({wide,step}:{wide:boolean,step:number}){
 const wood='#755036'
 return <svg viewBox="0 0 360 320" aria-hidden="true">
  <g fill="none" stroke={wood} strokeLinecap="round">
   <path d={wide?'M180 273Q168 234 183 182':'M116 273C60 209 184 204 133 144Q107 105 148 72'} strokeWidth="19"/>
   <path d={wide?'M181 189Q136 118 57 149M181 189Q225 123 304 149M182 189L180 107':'M121 218Q171 177 229 182L239 182M135 145L61 136M121 116L203 97'} strokeWidth="8"/>
   <path d={wide?'M125 147L94 108M245 145L262 107M180 125L142 94M181 121L213 95':'M227 183Q244 158 243 138M108 216L53 197'} strokeWidth="5"/>
   {!step&&<path d={wide?'M180 110V48':'M237 182L305 184'} strokeWidth="4"/>}
   {step===2&&<path d={wide?'M179 112Q161 85 132 88M180 109Q197 88 225 87':'M243 140Q231 103 281 97'} strokeWidth="4"/>}
  </g>
  {(wide?[[58,149,-54],[58,149,0],[94,108,-35],[94,108,12],[142,94,-15],[213,95,10],[262,107,31],[305,149,5],[305,149,56]]:[[53,197,-52],[61,136,-40],[61,136,21],[148,72,-10],[148,72,40],[203,97,40],[243,138,-19],[243,138,56]]).map(([x,y,a],i)=><Spray key={i} x={x} y={y} rotation={a}/>)}
  {!step&&<Spray x={wide?180:305} y={wide?49:184} rotation={wide?0:68}/>}
  {step===2&&(wide?<><Spray x={132} y={88} rotation={-52} young/><Spray x={225} y={87} rotation={51} young/></>:<Spray x={281} y={97} rotation={32} young/>)}
  {wide&&<path d="M9 137Q180 -55 350 137" stroke="#845637" fill="none" strokeDasharray="4 5" strokeWidth="2"/>}
  {!step&&<path d={wide?'M162 105L198 98':'M240 167L245 201'} stroke="#b43119" strokeWidth="3" strokeDasharray="6 3"/>}
  <path d="M48 266H300L283 296H65Z" fill={wide?'#486862':'#85533c'}/>
  <path d="M42 265H306" stroke="#533d2e" strokeWidth="6"/>
 </svg>
}
