import fs from 'node:fs'
import path from 'node:path'

// Enforce the same artwork format in development assets and the offline reader.
for(const root of ['public','dist']){
 for(const name of fs.readdirSync(root,{recursive:true})){
  const asset=path.join(root,name)
  if(/\.(png|jpe?g|apng|gif|avif|bmp|tiff?|svg|heic|ico|jfif)$/i.test(name))
   throw new Error('Convert this picture to WebP before publishing: '+asset)
  if(!/\.webp$/i.test(name))continue
  const bytes=fs.readFileSync(asset)
  if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')
   throw new Error('Invalid WebP file: '+asset)
 }
}
const file='dist/index.html'
const html=fs.readFileSync(file,'utf8').replace(/type="module" crossorigin src=/g,'defer src=').replace('stylesheet" crossorigin','stylesheet"')
fs.writeFileSync(file,html)
