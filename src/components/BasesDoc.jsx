// Página de bases con formato de documento (#bases-es y #bases-en).
// Es la misma página que se imprime a PDF con "pnpm pdf".
import { useEffect } from 'react'
import { basesDoc } from '../data/bases.js'
import { descargasBases } from '../data/torneo.js'
import { Bloque, Rico } from './Bloque.jsx'

export default function BasesDoc({ idioma = 'es' }) {
  const d = basesDoc[idioma] ?? basesDoc.es
  const otro = idioma === 'es' ? 'en' : 'es'
  const pdf = descargasBases.find((x) => x.idioma === idioma)?.pdf

  useEffect(() => {
    const antes = document.title
    document.title = d.tituloPagina
    document.documentElement.lang = d.idioma
    window.scrollTo(0, 0)
    return () => { document.title = antes; document.documentElement.lang = 'es' }
  }, [d])

  return (
    <div className="doc">
      <nav className="doc__barra">
        <a href="#bases">← {d.ui.volver}</a>
        <span>
          <a href={`#bases-${otro}`}>{d.ui.otroIdioma}</a>
          {pdf && <a className="btn btn--peq" href={pdf} download>{d.ui.descargar}</a>}
        </span>
      </nav>

      <header className="doc__portada">
        <div className="doc__marco">
          <p className="doc__sobre">{d.portada.sobretitulo} · {d.portada.fecha}</p>
          <img src="img/equipo-guerreros-titulo.jpg" alt="" />
          <h1>{d.portada.titulo}</h1>
          <p className="doc__edicion">{d.portada.edicion}</p>
          <div className="doc__orla" aria-hidden="true"><span>✦</span></div>
          <div className="doc__datos">
            <p>{d.portada.fecha}</p>
            <p>{d.portada.lugar}</p>
          </div>
          <p className="doc__contacto">{d.portada.contacto}</p>
          {d.portada.version && <p className="doc__version">{d.portada.version}</p>}
        </div>
      </header>

      <main className="doc__cuerpo">
        <section className="doc__apertura">
          <blockquote className="doc__cita">{d.cita.map((l, i) => <p key={i}>{i === 0 ? '“' : ''}{l}{i === d.cita.length - 1 ? '”' : ''}</p>)}</blockquote>
          <div className="doc__orla" aria-hidden="true"><span>✦</span></div>
          <h2>{d.intro.titulo}</h2>
          {d.intro.parrafos.map((p, i) => <p key={i}><Rico texto={p} /></p>)}
          <nav className="doc__indice">
            <h3>{d.ui.indice}</h3>
            <ol>{d.secciones.map((s) => <li key={s.id}><a href={`#bases-${idioma}`} onClick={(e) => { e.preventDefault(); document.getElementById(`doc-${s.id}`)?.scrollIntoView({ behavior: 'smooth' }) }}>{s.titulo}</a></li>)}</ol>
          </nav>
        </section>

        {d.secciones.map((s) => (
          <section key={s.id} id={`doc-${s.id}`} className={`doc__seccion${s.mismaPagina ? ' doc__seccion--sigue' : ''}`}>
            <h2>{s.titulo}</h2>
            {s.contenido.map((b, j) => <Bloque key={j} b={b} />)}
          </section>
        ))}
      </main>
      <footer className="doc__pie">{d.ui.pie}</footer>
    </div>
  )
}
