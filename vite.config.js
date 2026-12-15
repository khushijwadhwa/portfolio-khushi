import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {readFileSync,writeFileSync} from 'node:fs'

export default defineConfig({
 base:'./',
 plugins:[react(),{
  name:'offline-preview',
  apply:'build',
  closeBundle(){
   const html=readFileSync('dist/index.html','utf8')
   const script=html.match(/src="(\.\/assets\/[^"]+\.js)"/)[1]
   const offline=script.replace('.js','.offline.js')
   writeFileSync('dist/'+offline,readFileSync('dist/'+script,'utf8').replaceAll('import.meta.url','document.currentScript.src'))
   writeFileSync('dist/local.html',html.replace(script,offline).replace('type="module" crossorigin','defer').replace('stylesheet" crossorigin','stylesheet"'))
  }
 }]
})
