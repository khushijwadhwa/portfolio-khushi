import Gallery from './Gallery'
import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {site,projects,experience,research,education,leadership,certifications} from './content'
import './styles/fonts.css'
import './desktop.css'

const sections=['About','Experience','Projects','Research','Certifications','Leadership','Education','Contact']
const dockSections=sections.filter(name=>name!=='Leadership')
const paths = {
  mail: 'M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM3 7l8 6q1 .75 2 0l8-6',
  external: 'M6 18 18 6M7 6h11v11',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M5 19 19 5',
  pin: 'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  left: 'M20 12H4m7-7-7 7 7 7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  expand: 'M5 9l7 7 7-7'
}
function Icon({name}){
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
function Links(){
 return <div className="links">
   <a href={'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(site.email)} target="_blank" rel="noopener noreferrer"><Icon name="mail"/>Email</a>
   <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<Icon name="external"/></a>
   <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub<Icon name="external"/></a>
   <a href="./resume.pdf" download target="_blank" rel="noopener">Resume<Icon name="download"/></a>
 </div>
}
function Bar({label,children}){
 return <div className="bar"><span aria-hidden="true"><i/><i/><i/></span>{label}{children}</div>
}
function Section({i,title,children}){
 return <section id={sections[i]}><Bar label={sections[i]}/><h2>{title||sections[i]}</h2>{children}</section>
}
const glyphs=[
 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v1',
 'M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 13v3',
 'M4 5h6l2 2h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20',
 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4',
 'M7 3h10v6a5 5 0 0 1-10 0zM7 5H2q0 7 6 7M17 5h5q0 7-6 7M12 14v7m-5 0h10',
 'M1 9l11-6 11 6-11 6zM6 12v5q6 5 12 0v-5M22 10v7',paths.mail]
function Dock(){
 const [active,set]=useState('')
 React.useLayoutEffect(()=>{
  const blocks=[...document.querySelectorAll('main section')]
  const dock=document.querySelector('nav')
  const icons=[...dock.querySelectorAll('a')]
  const motion=matchMedia('(prefers-reduced-motion: no-preference)')
  const ready=new Set()
  let frame=0
  function update(){
   frame=0
   // Read untransformed positions so scaling never changes the scroll thresholds.
   const tops=blocks.map(el=>el.offsetTop-scrollY)
   const end=innerHeight+scrollY>=document.documentElement.scrollHeight-3
   const edge=dock.getBoundingClientRect().top
   const distance=Math.min(400,edge*.48)
   set(end?'Contact':dockSections[tops.findLastIndex(y=>y<innerHeight*.42)])
   blocks.forEach((el,i)=>{
    const t=motion.matches&&!end?Math.min(1,Math.max(0,(edge-tops[i])/distance)):1
    // Re-arm only after the window has returned to the dock.
    if(t===0)ready.add(i)
    if(t>=.12 && ready.delete(i) && motion.matches && tops[i]>0){
     icons[i].querySelector('svg').classList.add('launch')
    }
    const progress=t*t*(3-2*t)
    const value=progress.toFixed(4)
    if(el.style.getPropertyValue('--reveal')!==value)el.style.setProperty('--reveal',value)
   })
  }
  function schedule(){
   if(!frame)frame=requestAnimationFrame(update)
  }
  function measure(){
   const origins=icons.map((icon,i)=>{
    const rect=icon.getBoundingClientRect()
    return rect.left+rect.width/2-blocks[i].offsetLeft
   })
   blocks.forEach((el,i)=>el.style.setProperty('--origin',origins[i]+'px'))
   schedule()
  }
  const observer=new ResizeObserver(measure)
  observer.observe(document.querySelector('main'))
  observer.observe(dock)
  measure()
  update()
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',measure)
  motion.addEventListener('change',schedule)
  return ()=>{
   observer.disconnect()
   cancelAnimationFrame(frame)
   window.removeEventListener('scroll',update)
   window.removeEventListener('resize',measure)
   motion.removeEventListener('change',schedule)
  }
 },[])
 return <nav aria-label="Portfolio sections">{dockSections.map(s=>{const i=sections.indexOf(s);return <a key={s} href={'#'+s} aria-current={s===active?'location':undefined} style={{'--tint':['#ee9e16','#2087ea','#786be9','#de4596','#e64845','#129762','#ef701e','#9944d3'][i]}}>
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" onAnimationEnd={e=>e.currentTarget.classList.remove("launch")} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={glyphs[i]}/></svg>{s}</a>})}</nav>
}
function CertificateCard({cert}){
 const preview=React.useRef(null)
 return <article className="credential">
  <div className="issuer">
   <svg viewBox={cert.mark} aria-hidden="true" overflow="hidden">
    <image href={cert.image} width={cert.size[0]} height={cert.size[1]}/>
   </svg>
   {cert.date&&<small>{cert.date}</small>}
  </div>
  <h3>{cert.title}</h3>
  <div>{cert.org}</div>
  <button aria-haspopup="dialog" onClick={()=>preview.current.showModal()}>
   View certificate <Icon name="external"/>
  </button>
  <dialog ref={preview} aria-label={cert.title} onClick={event=>{
   if(event.target===event.currentTarget)preview.current.close()
  }}>
   <div className="certificate-tools">
    <a href={cert.pdf} target="_blank" rel="noopener">
     Open PDF <Icon name="external"/>
    </a>
    <button onClick={()=>preview.current.close()}>Close <Icon name="close"/></button>
   </div>
   <img loading="lazy" src={cert.image} alt={cert.title+' — '+cert.org}/>
  </dialog>
 </article>
}
function Study(){
 const [dark,toggle]=useState(false)
 return <div className={dark?'book dark':'book'}>
 <Dock/>
 <main id="Top">
 <div className="desk">
 <div className="hero">
 <Bar>
  <button className="theme" role="switch" aria-label="Dark mode" aria-checked={dark}
    title={dark?'Switch to light mode':'Switch to dark mode'} onClick={()=>toggle(!dark)}>
    <Icon name="sun"/><Icon name="moon"/>
  </button>
 </Bar>
 <em>[ Computer Engineering · SPIT ]</em>
 <strong>portfolio</strong>
 <a className="enter" href="#About">Khushi Wadhwa <Icon name="right"/></a>
 </div>
 <a className="shortcut one" href="./resume.pdf" download target="_blank" rel="noopener">Resume</a>
 <a className="shortcut two" href="#Projects">Projects</a>
 <a className="photo" href="#About"><img src="./photos/khushi.jpg" alt="Khushi Wadhwa"/></a>
 <span className="stars" aria-hidden="true">★</span>
 </div>
 <section id="About"><Bar label="About"/><div className="intro">
 <div className="location"><Icon name="pin"/>{site.location}</div>
 <h1>Khushi Wadhwa</h1>
 <p>I’m a final-year Computer Engineering student at SPIT, Mumbai, with an interest in technology, business, and strategy. I’ve worked on projects ranging from AR-based indoor navigation to payment fraud detection. Beyond coding, I enjoy connecting with people, leading initiatives, and exploring how technology can solve real-world problems.</p>
 <Links/></div>
 <figure><img className="portrait" src="./photos/khushi.jpg" alt="Khushi Wadhwa"/>
</figure></section>
 <Section i={1}>
  {experience.map(job=><article key={job.role}>
    <div className="job-head">
     <div className={job.wideLogo?"job-logo wide":"job-logo"} aria-hidden="true">
      <img src={job.logo} alt=""/>
     </div>
     <div><h3>{job.role}</h3><div>{job.organisation}</div></div>
     <div className="job-meta"><div>{job.period}</div><div>{job.location}</div></div>
    </div>
    <div className="job-body">
     <div className="job-copy">
      {job.summary&&<p>{job.summary}</p>}
      <ul>{job.bullets.map(b=><li key={b}>{b}</li>)}</ul>
     </div>
     {job.letter&&<a className="job-letter" href={job.letter.url} target="_blank" rel="noopener">
      <img src={job.letter.preview} alt=""/>
      <strong>{job.letter.title}</strong><span>Open PDF <Icon name="external"/></span>
     </a>}
    </div>
  </article>)}
 </Section>
 <Section i={2}>
  {['Selected Work','Also Built'].map((label,index)=><div key={label}>
   <h3>{label}</h3>
   {projects.filter(p=>Boolean(p.selected)===(index===0)).map(p=>
    <details key={p.id} onToggle={e=>{if(!e.currentTarget.open)e.currentTarget.querySelector('video')?.pause()}}>
     <summary><strong>{p.name}</strong><small>{p.category}</small><Icon name="expand"/></summary>
     <p>{p.description}</p>
     {p.demo&&<a className="demo-link" href={p.demo} target="_blank" rel="noopener noreferrer">Open live app <Icon name="external"/></a>}
     <Gallery project={p}/>
     {p.approach&&<p><strong>Technical approach</strong><br/>{p.approach}</p>}
     <p>{p.stack.join(' · ')}</p>
     {p.outcome&&<strong>{p.outcome}</strong>}
    </details>)}
  </div>)}
 </Section>
 <Section i={3}>
  {research.map(r=><article key={r.title}>
   <small>Co-author · Accepted for oral presentation</small>
   <h3>{r.title}</h3>
   <strong>{r.venue}</strong>
   <div>{r.date}</div>
   <div className="paper-content">
    <div>
     <p>{r.summary}</p><p>{r.result}</p>
     <a href={r.paper} target="_blank" rel="noopener" className="demo-link">Read paper (PDF) <Icon name="external"/></a>

    </div>
    <a href={r.certificate} target="_blank" rel="noopener" className="job-letter">
     <img src={r.preview} alt="Khushi Wadhwa’s AI-SIIS 2026 certificate"/>
     <strong>IEEE AISIIS 2026 CERTIFICATE</strong><span>Open PDF <Icon name="external"/></span>
    </a>
   </div>
  </article>)}
 </Section>
 <Section i={4}>
  <div className="credentials">{certifications.map(c=><CertificateCard key={c.title} cert={c}/>)}</div>
 </Section>
 {/* Achievements & Leadership paused. Restore this block and its dock entry together.
 <Section i={5} title="Achievements & Leadership"><div className="rail" aria-label="Leadership highlights" tabIndex={0}>{leadership.map(x=><article key={x.title}><small>{x.period}</small><h3>{x.title}</h3>{x.text}</article>)}</div>
 <div className="arrows">{[-1,1].map(d=><button key={d} aria-label={d<0?'Previous achievement':'Next achievement'} onClick={e=>{const rail=e.currentTarget.parentElement.previousElementSibling;rail.scrollBy({left:d*(rail.firstChild.offsetWidth+26)})}}><Icon name={d<0?'left':'right'}/></button>)}</div></Section>
 */}
 <Section i={6}>{education.map(e=><article className="timeline" key={e.title}><small>{e.meta}</small><h3>{e.title}</h3>{e.detail}</article>)}</Section>
 <Section i={7} title="Get in touch"><Links/>
  <a href="#Top">Back to top <Icon name="up"/></a></Section>
 </main>
 </div>
}
createRoot(document.getElementById('root')).render(<Study/>)
