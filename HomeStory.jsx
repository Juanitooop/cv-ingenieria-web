import React, {useState} from 'react'
import {Plus, Minus} from 'lucide-react'

export default function HomeStory({services}){
  const [active,setActive] = useState(0)
  return <>
    <section className="wrap story" aria-labelledby="story-title">
      <div className="story-photo"><img loading="lazy" src="/equipo.png" alt="Equipo de CV Ingeniería durante una jornada de trabajo en campo"/></div>
      <div>
        <small>Nuestra trayectoria</small>
        <h2 id="story-title">Más de <strong>15 años</strong> aportando al desarrollo energético del país</h2>
        <p>En CV Ingeniería S.A.S. integramos el diseño eléctrico, la construcción y la supervisión de obras. Analizamos la demanda de energía y la infraestructura de cada sede para definir qué adecuaciones requiere y evaluar el potencial de generación solar.</p>
        <a className="link" href="/nosotros/">Conoce a CV Ingeniería</a>
      </div>
    </section>
    <section className="expertise" aria-labelledby="expertise-title">
      <div className="wrap expertise-layout">
        <div><small>Servicios de ingeniería</small>
          <h2 id="expertise-title">De los primeros estudios al mantenimiento</h2>
          <p>Explora cómo podemos acompañarte en cada etapa de tu proyecto eléctrico.</p>
          <a className="outline" href="/servicios/">Ver todos los servicios</a>
        </div>
        <div>{services.map(([Icon,name,copy],i)=>{
          const expanded=active===i
          return <div className="service-row" key={name}>
            <h3><button aria-expanded={expanded} aria-controls={'detail-'+i} onClick={()=>setActive(expanded?null:i)}>
              <Icon aria-hidden="true"/>{name}{expanded?<Minus aria-hidden="true"/>:<Plus aria-hidden="true"/>}
            </button></h3>
            <p id={'detail-'+i} hidden={!expanded}>{copy}</p>
          </div>
        })}</div>
      </div>
    </section>
  </>
}
