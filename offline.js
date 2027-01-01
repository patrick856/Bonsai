import fs from 'node:fs'
const file='dist/index.html'
const html=fs.readFileSync(file,'utf8').replace(/type="module" crossorigin src=/g,'defer src=').replace('stylesheet" crossorigin','stylesheet"')
fs.writeFileSync(file,html)
