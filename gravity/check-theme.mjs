import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const raw=file=>readFileSync(file,'utf8')
for(const file of readdirSync('.',{recursive:true})){
 if(file.startsWith("vendor/"))continue
 if(!/\.(css|js|html|svg)$/.test(file)||['theme.js','tokens.css','assets/topo-crete-alpine-v3-01.svg','assets/fork.svg','assets/shock.svg','assets/ridge.svg'].includes(file))continue
 const code=raw(file).replace('<meta name="theme-color" content="#111313">','')
 const hits=code.match(/(?:#|%23)[a-f\d]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/ig)
 assert(!hits,file+' · couleurs hors référentiel '+hits)
}
const svg=raw('assets/topo-crete-alpine-v3-01.svg')
const paths=[...svg.matchAll(/<path [^>]+>/g)]
assert(paths.length)
paths.forEach(([p],i)=>{
 assert(/[zZ]"/.test(p))
 assert(p.includes('stroke-width="'+(i%4===3?'2.1':'0.85')+'"'))
})
console.log('Couleurs centralisées · '+paths.length+' courbes fermées · alternance 3/1')
