import React,{useState,useRef} from 'react'

// Files in src/media/<project id>/ are displayed in numeric order.
const files=import.meta.glob('./media/*/*',{eager:true,query:'?url',import:'default'})
export default function Gallery({project:p}){
 const [index,setIndex]=useState(0)
 const [expanded,expand]=useState(false)
 const dialog=useRef(null)
 const frame=useRef(null)
 const items=Object.entries(files).filter(([path])=>path.startsWith('./media/'+p.id+'/')&&/\.(png|jpe?g|webp|gif|mp4|webm)$/i.test(path))
 .sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true}))
 .map(([path,url],i)=>({url,video:/\.(mp4|webm)$/i.test(path),label:p.captions?.[i] || path.split('/').pop().replace(/\.[^.]+$/,'').replace(/[-_]/g,' ')}))
 if(!items.length)return null
 const item=items[index]
 function step(delta){setIndex(i=>(i+delta+items.length)%items.length)}
 function content(large){
  return <div className="gallery-body">
   <div className="gallery-head"><strong>{item.label}</strong>
    {items.length>1&&<>
     <button aria-label="Previous media" onClick={()=>step(-1)}>‹</button>
     <span aria-live="polite">{index+1} / {items.length}</span>
     <button aria-label="Next media" onClick={()=>step(1)}>›</button>
    </>}
    <button onClick={()=>{if(large)dialog.current.close()
     else {frame.current.querySelector('video')?.pause();expand(true);dialog.current.showModal()}}}>{large?'Close':'Expand'}</button>
   </div>
   {item.video?
    <video key={index} controls playsInline poster={items[1]?.url} preload="metadata" aria-label={item.label} src={item.url}/>:
    <img key={index} loading="lazy" src={item.url} alt={p.name+' — '+item.label}/>}
  </div>
 }
 return <div className="gallery" ref={frame} onKeyDown={e=>{
  if(e.target.matches('video,input'))return
  if(e.key==='ArrowLeft')step(-1)
  if(e.key==='ArrowRight')step(1)
 }}>
  {content(false)}
  <dialog ref={dialog} aria-label={p.name} onClose={()=>expand(false)}>{expanded&&content(true)}</dialog>
 </div>
}
