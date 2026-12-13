import React from 'react'
import {createRoot} from 'react-dom/client'
import {Mail,MapPin,Sun,HardHat,Settings,ClipboardCheck,ChartColumn,MessagesSquare,Menu,X} from 'lucide-react'

const services = [
 [Sun,'Diseño eléctrico','Diseñamos sistemas eléctricos y fotovoltaicos según el consumo, el espacio disponible y las condiciones del sitio.'],
 [HardHat,'Construcción','Ejecutamos el montaje de instalaciones eléctricas, desde las canalizaciones y tableros hasta los módulos solares.'],
 [Settings,'Mantenimiento','Revisamos las instalaciones e identificamos acciones para conservar el rendimiento de los equipos.'],
 [ClipboardCheck,'Interventoría','Supervisamos la ejecución de las obras y contrastamos el avance con los diseños y las especificaciones del proyecto.'],
 [ChartColumn,'Estudios y análisis','Evaluamos las condiciones técnicas de tu instalación para orientar decisiones de inversión y mejora.'],
 [MessagesSquare,'Consultoría','Comparamos alternativas de suministro y generación para que elijas una solución viable para tu operación.']
]
const projects = [
 ['Cancha Las Malvinas','Barranquilla, Atlántico','Generación solar sobre la cubierta de una cancha deportiva e integración de equipos de conversión y protección.','malvinas-fondo-blanco'],
 ['Banco Agrario de Colombia','Sopetrán, Antioquia','Izaje e instalación de módulos solares sobre cubierta y montaje del tablero eléctrico.','sopetran-fondo-blanco'],
 ['Banco Agrario de Colombia','Yaguará, Huila','Instalación de paneles sobre teja de barro, conexión del inversor y montaje de protecciones eléctricas.','yaguara-antes-despues']
]
const email='info@cv-ingenieros.com'
import {pages, url} from './pages.js'

const route = window.location.pathname.split('/')[1]
const page = Object.hasOwn(pages, route) ? route : 'inicio'
const legacy = window.location.hash.slice(1)
if (page === 'inicio' && Object.hasOwn(pages, legacy)) window.location.replace(url(legacy))

function App(){
 const [open,toggle]=React.useState(false)
 const [selected,select]=React.useState(0)
 const [title,location,description,file]=projects[selected]
 const sheet='/proyecto-'+file+'.png'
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
 {page === 'nosotros' && <section id="nosotros" className="wrap split section"><div><small>Quiénes somos</small><h1>Ingeniería en campo</h1><p>Somos una empresa colombiana con más de 10 años de experiencia en el sector eléctrico. Acompañamos a nuestros clientes desde los estudios iniciales hasta el montaje y mantenimiento de sus instalaciones.</p><p>En cada obra cuidamos la seguridad del equipo, la calidad del montaje y el uso eficiente de la energía.</p></div><img loading="lazy" src="/equipo.png" alt="Técnicos de CV Ingeniería con sus equipos de trabajo"/></section>}
 {page === 'servicios' && <section id="servicios"><div className="wrap section"><small>Servicios</small><h1>¿Qué necesita tu proyecto?</h1><div className="grid">{services.map(([Icon,name,copy])=><article key={name}><Icon size={30}/><h3>{name}</h3><p>{copy}</p></article>)}</div></div></section>}
 {page === 'proyectos' && <section id="proyectos" className="wrap section"><small>Proyectos destacados</small><h1>Energía solar en Colombia</h1>
 <div className="tabs">{projects.map(([,place],i)=><button key={place} aria-pressed={i===selected} onClick={()=>select(i)}>{place.split(',')[0]}</button>)}</div>
 <div className="split project" aria-live="polite"><a href={sheet} target="_blank" rel="noreferrer"><img loading="lazy" src={selected?sheet:'/cancha.png'} alt={'Ampliar ficha de '+location}/></a><div><span><MapPin size={18}/>{location}</span><h3>{title}</h3><p>{description}</p><a className="link" href={sheet} target="_blank" rel="noreferrer">Ver ficha completa</a></div></div></section>}
 {page === 'contacto' && <section id="contacto"><div className="wrap section"><small>Contacto</small><h1>¿Tienes un proyecto en mente?</h1><p>Cuéntanos dónde está tu proyecto y qué necesitas. Nuestro equipo te orientará.</p><a className="btn" href={'mailto:'+email+'?subject=Consulta%20de%20proyecto'}><Mail size={20}/>{email}</a></div></section>}</main>
 <footer className="wrap">© {new Date().getFullYear()} CV Ingeniería S.A.S. · Colombia <a href="/">Volver al inicio</a></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)
