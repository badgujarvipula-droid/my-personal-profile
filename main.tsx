import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowDown,ArrowUpRight,ArrowRight,Download,Menu,X,MapPin,BriefcaseBusiness,FileText,Factory,Waves,Layers,SlidersHorizontal,Droplets,GraduationCap,Award,FlaskConical,Plus,ChevronRight,Mail,ArrowUp} from 'lucide-react'
import {projects,roles,stages} from './data'
import './style.css'
import pdf from './assets/Vipula_Badgujar_Environmental_Engineer.pdf?inline'
import portrait from './assets/vipula.jpeg?inline'
const nav=['About','Projects','Experience','Skills','Education']
const linkedin='https://www.linkedin.com/in/vipula-badgujarsmu'
const stats=[[BriefcaseBusiness,'3+ years','Industrial water engineering'],[FileText,'100+','Technical proposals developed'],[Factory,'8–10','Awarded EPC projects supported']] as const
const icons=[Layers,Waves,Droplets,SlidersHorizontal]
function Resume(){return <a className="btn outline" download="Vipula_Badgujar_Environmental_Engineer.pdf" href={pdf}><Download size={18}/>Download resume</a>}
function App(){
 const [menu,setMenu]=useState(false),[filter,setFilter]=useState('All'),[stage,setStage]=useState(0)
 const [hash,setHash]=useState(location.hash.slice(1))
 const dialog=useRef<HTMLDialogElement>(null)
 const project=projects.find(p=>p[0]===hash)
 const quick=hash==='snapshot'
 useEffect(()=>{function update(){setHash(location.hash.slice(1));setMenu(false)}
 window.addEventListener('hashchange',update)
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
 return ()=>window.removeEventListener('hashchange',update)},[])
 useEffect(()=>{const d=dialog.current!
 if(project||quick){d.showModal();d.scrollTop=0}else d.close()
 },[hash])
 function close(){history.replaceState(null,'',location.pathname+location.search);setHash('')}
 const selected=stages[stage]
 return <>
 <header onKeyDown={e=>{if(e.key==='Escape')setMenu(false)}}><div className="wrap bar">
 <a href="#top" aria-label="Vipula Badgujar home" className="logo">VB <span>/</span> <small>ENV SP</small></a>
 <nav className={menu?'open':''}>{nav.map(n=><a key={n} onClick={()=>setMenu(false)} href={'#'+n.toLowerCase()}>{n}</a>)}</nav>
 <a className="btn" href="#contact">Contact me <ArrowUpRight size={17}/></a>
 <button className="hamb" aria-label="Navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
 </div></header>
 <main id="top" onClick={()=>setMenu(false)}>
 <section className="hero"><div className="wrap intro">
 <div className="copy"><div className="eyebrow">Environmental Engineer <i/> <MapPin size={15}/> Dallas, TX</div>
 <h1>Vipula Badgujar</h1><h2>Industrial water &amp; wastewater treatment</h2>
 <p>I design treatment systems for industrial water reuse, weighing water quality, equipment needs and lifetime cost.</p>
 <div className="actions"><a className="btn" href="#projects">View projects <ArrowDown size={18}/></a><Resume/></div></div>
 <div className="portrait"><svg viewBox="0 0 760 440" aria-hidden="true">{Array.from({length:24},(_,i)=><path key={i} d={`M0 ${340+i*4} C 180 ${400-i*6} 360 ${50+i*17} 760 ${80+i*8}`} fill="none" stroke="#8acbc3" strokeWidth=".8"/>)}</svg>
 <img src={portrait} alt="Vipula Badgujar" width="420" height="420"/></div></div></section>
 <div className="band"><div className="wrap stats">{stats.map(([Icon,n,label])=><div key={label}><Icon/><div><strong>{n}</strong>{label}</div></div>)}</div></div>
 <section id="about" className="wrap about"><div><small>About me</small><h2>From process design to commissioning</h2></div>
 <div><p>At Thermax in Pune, I worked on industrial water projects from the first treatment proposal through equipment selection, commissioning support and handover. I’m especially interested in how a design choice affects the cost of operating a plant.</p><p>In Dallas, I applied the same lifecycle approach to park maintenance equipment while studying environmental engineering at Southern Methodist University.</p><a className="link" href="#snapshot">Recruiter quick view <ArrowUpRight/></a></div></section>
 <section id="projects" className="tint"><div className="wrap pad"><small>Portfolio</small><h2>Selected engineering projects</h2>
 <div className="filters">{['All',...new Set(projects.map(p=>p[4]))].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
 <div className="grid">{projects.map(([id,company,title,size,category],i)=>filter==='All'||category===filter?<a className={'card '+(!i?'featured':'')} key={id} href={'#'+id}>
 <small>{company}</small><h3>{title}</h3><b>{size}</b>
 {!i&&<p>Two recommendations I made for piping and tank selection became part of the project design.</p>}
 <span className="link">View case study <ArrowUpRight/></span>
 {!i&&<svg viewBox="0 0 320 190" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M0 92H45V28H180V50M45 92V158H180V136M220 92H300l-9-8m9 8-9 8M180 28H270V65M180 158H270V119"/>{[28,92,158].map(y=><g key={y} transform={'translate(63 '+y+')'}><rect y="-17" width="146" height="34" rx="17" fill="#10394a"/>{[18,30,42,54,66,78,90,102,114,126].map(x=><path key={x} d={'M'+x+' -11v22'}/>)}</g>)}<circle cx="270" cy="92" r="23"/><path d="M253 77l39 15-39 15Z"/></svg>}</a>:null)}</div></div></section>
 <section className="wrap pad" id="experience"><small>Career timeline</small><h2>Professional experience</h2>
 {roles.map(([company,title,date,place,body,id])=><details key={title}><summary><b>{company}</b><span>{title}</span><time>{date}</time><Plus/></summary><div><b>{place}</b><p>{body}</p><a className="link" href={'#'+id}>Explore work <ArrowRight/></a></div></details>)}</section>
 <section id="skills" className="tint"><div className="wrap pad"><small>Technical skills</small><h2>Inside the treatment process</h2>
 <p>Explore a typical treatment sequence. After reverse osmosis, the concentrate can go to evaporation for further recovery.</p>
 <div className="steps">{stages.map(([s],i)=>{const Icon=icons[i];return <button key={s} aria-pressed={stage===i} onClick={()=>setStage(i)}><Icon/>{s}<ChevronRight/></button>})}</div>
 <div className="result" aria-live="polite"><p>{selected[1]}</p><a className="link" href={'#'+selected[2]}>See related work <ArrowRight/></a></div>
 <div className="grid skills"><div><h3>Process &amp; cost engineering</h3><p>Water and mass balances, equipment sizing, EDI projections with Evoqua Ionpure, Excel cost estimates, CAPEX and OPEX comparisons.</p></div><div><h3>Engineering delivery</h3><p>Process flow diagrams, P&amp;IDs, equipment datasheets, bills of quantities, Autodesk Revit, vendor reviews and procurement support.</p></div></div></div></section>
 <section id="research" className="band"><div className="wrap pad"><small><FlaskConical size={18}/> Thermax Research &amp; Development</small><h2>Membrane fouling and recovery</h2><p>I tested how feed solids affected tubular ultrafiltration membranes and evaluated chemical cleaning protocols to restore flow.</p>
 <div className="stats">{[['90.9%','Experimental flux recovery'],['10 LMH','Experimental critical flux'],['<25 mg/L','Permeate total solids']].map(([n,t])=><div key={n}><div><strong>{n}</strong>{t}</div></div>)}</div></div></section>
 <section className="wrap pad grid credentials" id="education"><div><small><GraduationCap/> Academic background</small><h2>Education</h2>
 <h3>Southern Methodist University</h3><p>M.S. in Environmental Engineering<br/>GPA 3.90/4.00 · Expected December 2026</p>
 <h3>Vellore Institute of Technology</h3><p>M.Tech. in Energy &amp; Environmental Engineering · 2020</p>
 <h3>Savitribai Phule Pune University</h3><p>B.E. in Civil Engineering · 2018</p></div>
 <div><small><Award/> Professional milestones</small><h2>Credentials &amp; recognition</h2><h3>Envision Sustainability Professional</h3><p>ENV SP · Institute for Sustainable Infrastructure · April 2026</p><h3>Q1 Performer</h3><p>Thermax Limited · FY 2023–24</p><h3>Professional affiliations</h3><p>AWWA/TAWWA member and 2026 Student Mentorship Program participant, WEF/WEAT member and SMU ASCE member.</p></div></section>
 </main>
 <footer id="contact" className="band"><div className="wrap pad"><small>Dallas, Texas</small><h2>Get in touch</h2><div className="actions"><a href="mailto:vbadgujar@smu.edu"><Mail/> vbadgujar@smu.edu</a><a href={linkedin}>LinkedIn <ArrowUpRight/></a><Resume/><a href="#top">Back to top <ArrowUp/></a></div></div></footer>
 <dialog ref={dialog} aria-labelledby="heading" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}><article><button className="close" aria-label="Close" onClick={close}><X/></button>
 {project?<><small>{project[1]}</small><h2 id="heading">{project[2]}</h2><b>{project[3]}</b>{['Engineering challenge','My contribution','Outcome'].map((t,i)=><div key={t}><h3>{t}</h3><p>{project[i+5]}</p></div>)}<b>{project[8]}</b></>:quick?<><small>Dallas, Texas · ENV SP</small><h2 id="heading">Vipula Badgujar</h2><h3>Environmental Engineer</h3><p>3+ years in industrial water and wastewater engineering. Experience with water reuse, desalination, ultrapure water and zero liquid discharge.</p><p>100+ technical proposals at Thermax. Supported 8–10 awarded EPC projects. Developed a five-year equipment planning framework for the City of Dallas.</p><p>SMU · M.S. Environmental Engineering · Expected December 2026 · GPA 3.90/4.00</p><div className="actions"><Resume/><a href="mailto:vbadgujar@smu.edu">Email Vipula ↗</a></div></>:null}</article></dialog>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)

