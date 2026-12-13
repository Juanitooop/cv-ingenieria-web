import React from 'react'
import {createRoot} from 'react-dom/client'
import {Sun,HardHat,Settings,ClipboardCheck,ChartColumn,MessagesSquare,Menu,X} from 'lucide-react'

const services = [
 [Sun,'Diseño eléctrico','Diseñamos sistemas eléctricos y fotovoltaicos según el consumo, el espacio disponible y las condiciones del sitio.'],
 [HardHat,'Construcción','Ejecutamos el montaje de instalaciones eléctricas, desde las canalizaciones y tableros hasta los módulos solares.'],
 [Settings,'Mantenimiento','Revisamos las instalaciones e identificamos acciones para conservar el rendimiento de los equipos.'],
 [ClipboardCheck,'Interventoría','Supervisamos la ejecución de las obras y contrastamos el avance con los diseños y las especificaciones del proyecto.'],
 [ChartColumn,'Estudios y análisis','Evaluamos las condiciones técnicas de tu instalación para orientar decisiones de inversión y mejora.'],
 [MessagesSquare,'Consultoría','Comparamos alternativas de suministro y generación para que elijas una solución viable para tu operación.']
]
import {About,Services,Projects,Contact,Process} from './Interior.jsx'
import HomeStory from './HomeStory.jsx'
import ProjectMap from './ProjectMap.jsx'

import {pages, url} from './pages.js'

const route = window.location.pathname.split('/')[1]
const page = Object.hasOwn(pages, route) ? route : 'inicio'
const legacy = window.location.hash.slice(1)
if (page === 'inicio' && Object.hasOwn(pages, legacy)) window.location.replace(url(legacy))

function App(){
 const [open,toggle]=React.useState(false)
 return <>
 <header><div className="wrap bar">
 <a href="/" onClick={()=>toggle(false)}><img src="/logo.png" width="112" alt="CV Ingeniería S.A.S."/></a>
 <button className="menu" aria-label="Menú" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 <nav aria-label="Principal" className={open?'visible':''} onClick={()=>toggle(false)}>
 {Object.entries(pages).map(([key,label]) =>
   <a key={key} href={url(key)} aria-current={page===key?'page':undefined}
      className={key==='contacto'?'btn':''}>{label}</a>)}
 </nav>
 </div></header>
 <main>
 {page === 'inicio' && <section className="hero"><div className="wrap">
 <small>CV Ingeniería S.A.S. · Colombia</small>
 <h1>Ingeniería eléctrica<br/>que conecta<br/><em>el futuro</em></h1>
 <p>Diseñamos y construimos instalaciones eléctricas y sistemas solares fotovoltaicos en Colombia.</p>
 <div className="actions"><a className="btn" href="/contacto/">Cotizar un proyecto</a><a className="outline" href="/proyectos/">Ver proyectos</a></div>
 </div></section>}
 {page === 'inicio' && <><HomeStory services={services}/><Process/><ProjectMap/></>}
 {page === 'nosotros' && <About/>}
 {page === 'servicios' && <Services services={services}/>}
 {page === 'proyectos' && <Projects/>}
 {page === 'contacto' && <Contact services={services}/>}
 {page !== 'contacto' && <section className="home-cta"><div className="wrap"><h2>¿Tienes un proyecto en mente?</h2><a className="btn" href="/contacto/">Solicitar cotización</a></div></section>}</main>
 <footer className="wrap">© {new Date().getFullYear()} CV Ingeniería S.A.S. · Colombia <a href="/">Volver al inicio</a></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)
