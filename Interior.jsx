import React from 'react'
import {Mail,MapPin} from 'lucide-react'
import projects from './projects.json'

export function Process(){
 return <section className="wrap section process">
 <small>Cómo trabajamos</small><h2>Decisiones claras en cada etapa</h2>
 <div className="grid">
 <article><h3>Evaluación del sitio</h3><p>Revisamos el consumo, la infraestructura disponible y las condiciones de acceso para identificar las restricciones del proyecto.</p></article>
 <article><h3>Definición del alcance</h3><p>Comparamos alternativas y acordamos qué equipos, actividades y entregables debe incluir la propuesta.</p></article>
 <article><h3>Ejecución y seguimiento</h3><p>Coordinamos el montaje con la operación del cliente y revisamos el avance de obra frente al diseño acordado.</p></article>
 </div></section>
}

export function About(){
 return <>
 <section id="nosotros" className="wrap split section"><div><small>Quiénes somos</small>
 <h1>Ingeniería eléctrica con experiencia en campo</h1>
 <p>CV Ingeniería S.A.S. es una empresa colombiana con más de 15 años de experiencia en el sector eléctrico. Diseñamos, construimos y supervisamos instalaciones eléctricas y sistemas de generación solar.</p>
 <p>Trabajamos con quienes administran sedes empresariales, oficinas y espacios de uso comunitario. Nuestro punto de partida es entender cómo funciona cada sede y qué necesita para mantener su operación.</p>
 <a className="link" href="/proyectos/">Conocer nuestras obras</a></div>
 <img src="/oficina.png" alt="Placa de CV Ingeniería en la oficina"/></section>
 <section className="expertise commitments"><div className="wrap expertise-layout"><div><small>Nuestros compromisos</small><h2>Lo que cuidamos en cada obra</h2></div>
 <div>{[['Seguridad','Consideramos los accesos, el manejo de equipos y las condiciones de trabajo en cubierta desde la planeación.'],['Calidad técnica','Contrastamos los equipos y el montaje con las especificaciones definidas para la instalación.'],['Uso eficiente de la energía','Evaluamos cómo aprovechar la infraestructura existente y cuándo conviene incorporar generación solar.']].map(([title,body])=><div className="service-row" key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
 <Process/></>
}

const needs=[
 'Para una obra nueva, una ampliación o la incorporación de paneles solares.',
 'Cuando ya hay un diseño y se requiere coordinar materiales, equipos y trabajos en sitio.',
 'Para instalaciones en operación que requieren revisión o presentan fallas recurrentes.',
 'Cuando el propietario necesita comprobar la calidad y el avance de una obra contratada.',
 'Antes de ampliar la capacidad eléctrica o decidir si una cubierta es apta para generación solar.',
 'Cuando hay varias opciones técnicas y necesitas comparar su alcance antes de invertir.'
]
export function Services({services}){
 return <><section id="servicios"><div className="wrap section">
 <small>Servicios</small><h1>Ingeniería para cada etapa del proyecto</h1>
 <p className="intro">Puedes contratar una evaluación puntual o solicitar acompañamiento desde el diseño hasta la puesta en operación. Elige el servicio que mejor describe tu necesidad.</p>
 <div className="grid catalog">{services.map(([Icon,name,copy],i)=><article key={name}>
 <Icon size={30}/><h2>{name}</h2><p>{copy}</p><p>{needs[i]}</p>
 <a className="link" href={'/contacto/?servicio='+encodeURIComponent(name)}>Consultar sobre {name.toLowerCase()}</a>
 </article>)}</div></div></section>
 <section className="wrap section faq"><small>Preguntas frecuentes</small><h2>Antes de cotizar</h2>
 {[
 ['¿Cómo sé si puedo instalar paneles solares?', 'Para una primera evaluación, comparte el municipio, una factura reciente de energía y fotos de la cubierta. El consumo diurno, las sombras y el espacio útil ayudan a determinar qué alternativa estudiar.'],
 ['¿Qué influye en el costo de la instalación?', 'El alcance depende de la potencia requerida, el tipo de cubierta, el acceso para el montaje y las adecuaciones eléctricas necesarias. Con estos datos podemos preparar una propuesta para tu sede.'],
 ['¿Qué diferencia hay entre construcción e interventoría?', 'La construcción comprende la ejecución de la obra. La interventoría revisa para el contratante que la ejecución corresponda a los diseños y al alcance acordado.']
 ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></>
}

const cases={
 'malvinas-fondo-blanco':['Una cubierta deportiva de gran superficie','La estructura de la cancha ofrece espacio para los paneles sobre el área de juego. El sistema conecta los módulos de la cubierta con los inversores y los tableros del cuarto eléctrico.','Cubierta metálica','Cuarto eléctrico'],
 'sopetran-fondo-blanco':['Montaje en una sede urbana','El traslado de módulos hasta el techo fue parte central de la obra. Una vez en cubierta, el equipo distribuyó los paneles en las dos pendientes del techo e instaló el tablero eléctrico.','Izaje de módulos','Montaje en dos pendientes'],
 'yaguara-antes-despues':['De la teja de barro a la generación solar','La ficha compara la cubierta original con el arreglo fotovoltaico instalado. En el interior de la sede se integraron el inversor, las canalizaciones y los dispositivos de protección.','Cubierta de teja','Conversión y protección']
}
export function Projects(){
 const id=new URLSearchParams(location.search).get('obra')
 const i=Math.max(0,projects.findIndex(p=>p.file===id))
 const p=projects[i]
 const sheet='/proyecto-'+p.file+'.png'
 const [heading,body,...tags]=cases[p.file] || ['Alcance del proyecto',p.description]
 return <section className="wrap section portfolio"><small>Proyectos destacados</small><h1>Energía solar en Colombia</h1>
 <p className="intro">Explora cómo cambia el montaje de un sistema fotovoltaico según la arquitectura y el uso de cada espacio.</p>
 <div className="tabs">{projects.map(item=><a key={item.file} aria-current={item===p?'page':undefined} href={'?obra='+item.file}>{item.location.split(',')[0]}</a>)}</div>
 <div className="split project"><a href={sheet} target="_blank" rel="noreferrer"><img src={p.file!=='malvinas-fondo-blanco'?sheet:'/cancha.png'} alt={'Ampliar ficha de '+p.location}/></a>
 <div><span><MapPin size={18}/>{p.location}</span><h3>{p.title}</h3><p>{p.description}</p><a className="link" href={sheet} target="_blank" rel="noreferrer">Ver ficha completa</a></div></div>
 <div className="case"><small>Detalle de obra</small><h2>{heading}</h2><p>{body}</p><div>{tags.join('  ·  ')}</div></div>
 </section>
}

export function Contact({services}){
 const email='info@cv-ingenieros.com'
 const service=new URLSearchParams(location.search).get('servicio')
 function prepare(event){
   event.preventDefault()
   const data=new FormData(event.currentTarget)
   const subject='Solicitud de cotización — '+data.get('service')
   const body=['Municipio: '+data.get('place'),data.get('message')].join('\n\n')
   location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }
 return <section id="contacto"><div className="wrap section split">
 <div><small>Contacto</small><h1>Cuéntanos qué necesitas</h1><p>Indica dónde se realizará la obra y en qué etapa se encuentra. Si tienes planos, fotos o una factura de energía, puedes adjuntarlos al correo antes de enviarlo.</p>
 <a className="direct" href={'mailto:'+email}><Mail/>{email}</a></div>
 <form onSubmit={prepare}><label>Servicio<select name="service" defaultValue={service||''} required><option value="" disabled>Selecciona un servicio</option>{services.map(([,name])=><option key={name}>{name}</option>)}<option>Necesito orientación</option></select></label>
 <label>Municipio y departamento<input name="place" required maxLength={90} placeholder="Ej. Sopetrán, Antioquia"/></label>
 <label>Descripción del proyecto<textarea name="message" required maxLength={650} rows={4} placeholder="¿Qué quieres instalar, revisar o mejorar?"/></label>
 <button className="btn">Preparar correo</button><div>Se abrirá tu aplicación de correo para revisar y enviar la solicitud.</div></form></div></section>
}
