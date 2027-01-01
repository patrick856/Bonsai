// The one list that drives contents, page numbers, links and bookmarks.
// Ids are permanent: saved bookmarks and shared links depend on them.
export const pages = [
 {id:'contents', title:'Contents', art:'branch'},
 {id:'cover', title:'Japanese Maple', art:'maple'},
 {id:'origins', title:'Origins', art:'valley'},
 {id:'seed', title:'From seed to tree', art:'growth'},
 {id:'anatomy', title:'Anatomy', art:'branch'},
 {id:'seasons', title:'The passing seasons', art:'seasons'},
 {id:'bonsai', title:'The art of bonsai', art:'training'},
 {id:'care', title:'Growing & care', art:'care'},
 {id:'observation', title:'Care & observation', art:''},
 {id:'sources', title:'Resources', art:''}
] as const

export type PageId = typeof pages[number]['id']
export const indexOf = (id:PageId) => pages.findIndex(page=>page.id===id)

const plant = '#/plants/acer-palmatum'
export function hashOf(n:number){
 if(n<0)return '#/'
 const {id}=pages[n]
 return id==='contents'?'#/contents':id==='cover'?plant:plant+'/'+id
}

// Addresses used by the earlier scrolling version.
const old:Record<string,PageId> = {'#cover':'cover','#s0':'origins','#s1':'seed','#s2':'anatomy','#s3':'seasons','#s4':'bonsai','#s5':'care','#s6':'sources'}

// -1 is the closed book.
export function pageAt(hash:string){
 if(old[hash])return indexOf(old[hash])
 return pages.findIndex((_,n)=>hashOf(n)===hash)
}
