import {initializeAccount} from './account.js?build=1706'
async function boot(){
 try{
  if(!await initializeAccount())return
  globalThis.gravityBoot?.stage('MODULES')
  await import('./app.js?build=1706')
 }catch{globalThis.gravityBoot?.fail('MODULES')}
}
void boot()
