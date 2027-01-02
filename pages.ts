import {garden} from './garden'
// The one list that drives contents, page numbers, links and bookmarks.
// Ids are permanent: saved bookmarks and shared links depend on them.
const maplePages = [
 {id:'contents', title:'Contents', art:'branch'},
 {id:'cover', title:'Japanese Maple', art:'maple'},
 {id:'anatomy', title:'Meet the maple', art:'branch'},
 {id:'seed', title:'Growing from seed', art:'growth'},
 {id:'origins', title:'Planting in the ground', art:'valley'},
 {id:'care', title:'Planting in a pot', art:'care'},
 {id:'observation', title:'Watering & brown leaves', art:''},
 {id:'seasons', title:'Care through the year', art:'seasons'},
 {id:'bonsai', title:'Practise shaping a bonsai', art:'training'},
 {id:'sources', title:'Field notes & sources', art:''}
] as const

export const pages:{id:string,title:string,art:string}[]=[...maplePages,...garden.flatMap(p=>
 [
  {id:p.slug,title:p.name,art:p.plate>=6?'study-'+p.plate:'garden'},
  ...p.lessons.map(({id,title})=>({id:p.slug+'/'+id,title,art:id==='watering'&&p.plate<6?'watering':id==='amount'?'':'study-'+p.plate})),
  {id:p.slug+'/notes',title:'Field notes & sources',art:''}
 ]
)]
export type PageId = typeof pages[number]['id']
export const indexOf = (id:PageId) => pages.findIndex(page=>page.id===id)

const plant = '#/plants/acer-palmatum'
export function hashOf(n:number){
 if(n<0)return '#/'
 const {id}=pages[n]
 if(n>=maplePages.length)return '#/plants/'+id
 return id==='contents'?'#/contents':id==='cover'?plant:plant+'/'+id
}

// Addresses used by the earlier scrolling version.
const old:Record<string,PageId> = {'#cover':'cover','#s0':'origins','#s1':'seed','#s2':'anatomy','#s3':'seasons','#s4':'bonsai','#s5':'care','#s6':'sources'}

// -1 is the closed book.
export function pageAt(hash:string){
 if(old[hash])return indexOf(old[hash])
 return pages.findIndex((_,n)=>hashOf(n)===hash)
}
