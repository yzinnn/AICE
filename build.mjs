import fs from 'node:fs'
const assets={}
for(const f of ['index.html','app.js','questions.js','style.css']) assets['/'+f]=[fs.readFileSync('client/'+f,'utf8'),f.endsWith('js')?'text/javascript':f.endsWith('css')?'text/css':'text/html']
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+fs.readFileSync('worker.mjs','utf8'))
