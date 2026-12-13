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
function App(){
 const [open,toggle]=React.useState(false)
 const [selected,select]=React.useState(0)
 const [title,location,description,file]=projects[selected]
 const sheet='/proyecto-'+file+'.png'
 return <>
 <header><div className="wrap bar">
 <a href="#inicio" onClick={()=>toggle(false)}><img src="/logo.png" width="112" alt="CV Ingeniería S.A.S."/></a>
 <button className="menu" aria-label="Menú" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 <nav className={open?'visible':''} onClick={()=>toggle(false)}><a href="#nosotros">Quiénes somos</a><a href="#servicios">Servicios</a><a href="#proyectos">Proyectos</a><a className="btn" href="#contacto">Contáctanos</a></nav>
 </div></header>
 <main id="inicio"><section className="hero"><div className="wrap">
 <small>CV Ingeniería S.A.S. · Colombia</small>
 <h1>Ingeniería eléctrica<br/>que conecta<br/><em>el futuro</em></h1>
 <p>Diseñamos y construimos instalaciones eléctricas y sistemas solares fotovoltaicos en Colombia.</p>
 <div className="actions"><a className="btn" href="#contacto">Cotizar un proyecto</a><a className="outline" href="#proyectos">Ver proyectos</a></div>
 </div></section>
 <section id="nosotros" className="wrap split section"><div><small>Quiénes somos</small><h2>Ingeniería en campo</h2><p>Somos una empresa colombiana con más de 10 años de experiencia en el sector eléctrico. Acompañamos a nuestros clientes desde los estudios iniciales hasta el montaje y mantenimiento de sus instalaciones.</p><p>En cada obra cuidamos la seguridad del equipo, la calidad del montaje y el uso eficiente de la energía.</p></div><img loading="lazy" src="/equipo.png" alt="Técnicos de CV Ingeniería con sus equipos de trabajo"/></section>
 <section id="servicios"><div className="wrap section"><small>Servicios</small><h2>¿Qué necesita tu proyecto?</h2><div className="grid">{services.map(([Icon,name,copy])=><article key={name}><Icon size={30}/><h3>{name}</h3><p>{copy}</p></article>)}</div></div></section>
 <section id="proyectos" className="wrap section"><small>Proyectos destacados</small><h2>Energía solar en Colombia</h2>
 <div className="tabs">{projects.map(([,place],i)=><button key={place} aria-pressed={i===selected} onClick={()=>select(i)}>{place.split(',')[0]}</button>)}</div>
 <div className="split project" aria-live="polite"><a href={sheet} target="_blank" rel="noreferrer"><img loading="lazy" src={selected?sheet:'/cancha.png'} alt={'Ampliar ficha de '+location}/></a><div><span><MapPin size={18}/>{location}</span><h3>{title}</h3><p>{description}</p><a className="link" href={sheet} target="_blank" rel="noreferrer">Ver ficha completa</a></div></div></section>
 <section id="contacto"><div className="wrap section"><small>Contacto</small><h2>¿Tienes un proyecto en mente?</h2><p>Cuéntanos dónde está tu proyecto y qué necesitas. Nuestro equipo te orientará.</p><a className="btn" href={'mailto:'+email+'?subject=Consulta%20de%20proyecto'}><Mail size={20}/>{email}</a></div></section></main>
 <footer className="wrap">© {new Date().getFullYear()} CV Ingeniería S.A.S. · Colombia <a href="#inicio">Volver al inicio</a></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)
