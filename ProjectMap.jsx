import React, {useState} from 'react'
import {MapPin} from 'lucide-react'
import projects from './projects.json'

export default function ProjectMap(){
  const [selected,select] = useState(projects[0])
  return <section className="coverage" aria-labelledby="coverage-title">
    <div className="wrap coverage-layout">
      <div className="map-copy">
        <small>Presencia en Colombia</small>
        <h2 id="coverage-title">Nuestros proyectos en el mapa</h2>
        <p>Elige un municipio para conocer la instalación fotovoltaica que realizamos allí.</p>
        <div className="places">
          {projects.map(p=><button key={p.file} aria-pressed={selected===p} onClick={()=>select(p)}>{p.location.split(',')[0]}</button>)}
        </div>
      </div>
      <div className="country" role="group" aria-label="Mapa de Colombia por municipio">
        {projects.map(p=><button key={p.file} className="point" aria-label={p.location}
          aria-pressed={selected===p} onClick={()=>select(p)}
          style={{left:(p.lon+83)*24/500*100+'%',top:(14-p.lat)*23/450*100+'%'}}>
          <b>{p.location.split(',')[0]}</b>
        </button>)}
      </div>
      <div key={selected.file} className="map-info" aria-live="polite">
        <span><MapPin size={18}/>{selected.location}</span>
        <h3>{selected.title}</h3>
        <p>{selected.description}</p>
        <a className="link" href={'/proyecto-'+selected.file+'.png'} target="_blank" rel="noreferrer">Ver ficha del proyecto</a>
      </div>
    </div>
  </section>
}

