import { useEffect, useState } from 'react'
import {
  torneo, intro, epocas, video, videoVisible, horario, basesPublicadas, descargasBases, premios, warlordInvisible,
  organizadores, sede, noticias, noticiasVisibles, faq,
} from './data/torneo.js'
import { basesDoc } from './data/bases.js'
import { Bloque, Rico } from './components/Bloque.jsx'
import BasesDoc from './components/BasesDoc.jsx'

// Enlace de los botones de inscripción: sin bases, al formulario; con bases, a Gestión
// de Torneos si está abierta, y si no a la página de aviso
function enlaceInscripcion() {
  const i = torneo.inscripcion ?? {}
  const fuera = (href) => ({ href, target: '_blank', rel: 'noreferrer' })
  if (!basesPublicadas && i.formularioUrl) return fuera(i.formularioUrl)
  return i.abierta && i.url ? fuera(i.url) : { href: '#registro' }
}

const ocultasSinBases = ['horario', 'premios', 'faq']

const enlaces = [
  ['torneo', 'El torneo'],
  ['horario', 'Horario'],
  ['bases', 'Bases'],
  ['premios', 'Premios'],
  ['organizadores', 'Organización'],
  ['sede', 'Sede'],
  ['faq', 'FAQ'],
].filter(([id]) => basesPublicadas || !ocultasSinBases.includes(id))

function Nav() {
  const [abierto, setAbierto] = useState(false)
  const [scroll, setScroll] = useState(false)
  useEffect(() => {
    const f = () => setScroll(window.scrollY > 40)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`nav ${scroll ? 'nav--solida' : ''}`}>
      <a href="#inicio" className="nav__marca">
        <img src="img/logo-saga-espana.jpg" alt="SAGA España" />
        <span>Grand Melee</span>
      </a>
      <button className="nav__burger" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
        <span /><span /><span />
      </button>
      <nav className={abierto ? 'abierto' : ''}>
        {enlaces.map(([id, t]) => (
          <a key={id} href={`#${id}`} onClick={() => setAbierto(false)}>{t}</a>
        ))}
        <a className="btn btn--peq" {...enlaceInscripcion()} onClick={() => setAbierto(false)}>Inscríbete</a>
      </nav>
    </header>
  )
}

function CuentaAtras() {
  const objetivo = new Date(torneo.inicio).getTime()
  const [ahora, setAhora] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  let d = Math.max(0, objetivo - ahora)
  if (d === 0) return <p className="cuenta__fin">¡Que comience la batalla!</p>
  const dias = Math.floor(d / 864e5); d -= dias * 864e5
  const h = Math.floor(d / 36e5); d -= h * 36e5
  const m = Math.floor(d / 6e4); d -= m * 6e4
  const s = Math.floor(d / 1e3)
  return (
    <div className="cuenta" aria-label="Cuenta atrás">
      {[[dias, 'días'], [h, 'horas'], [m, 'min'], [s, 'seg']].map(([v, l]) => (
        <div key={l}><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__fondo" style={{ backgroundImage: 'url(img/equipo-guerreros.jpg)' }} />
      <div className="hero__contenido contenedor">
        <div className="hero__texto">
          <p className="sobretitulo">Torneo anual por equipos · {torneo.edicion}</p>
          <h1>
            <span className="h1__a">{torneo.nombre}</span>
            <span className="h1__b">SAGA</span>
            <span className="h1__c">España</span>
          </h1>
          <p className="hero__fecha">{torneo.fechasTexto}</p>
          <p className="hero__lugar">Goblintrader Central · Fuenlabrada (Madrid)</p>
          <CuentaAtras />
          <div className="hero__botones">
            <a className="btn" {...enlaceInscripcion()}>Inscribe a tu equipo</a>
            <a className="btn btn--fantasma" href="#bases">Leer las bases</a>
          </div>
        </div>
        <a className="hero__cartel" href="img/cartel.jpg" target="_blank" rel="noreferrer">
          <img src="img/cartel.jpg" alt="Cartel oficial Grand Melee SAGA España 2027" />
        </a>
      </div>
      <blockquote className="hero__lema">«{torneo.lema}»</blockquote>
    </section>
  )
}

function Datos() {
  return (
    <div className="datos contenedor">
      {torneo.datosClave.map((d) => (
        <div key={d.etiqueta} className="dato">
          <span>{d.etiqueta}</span>
          <b>{d.valor}</b>
        </div>
      ))}
    </div>
  )
}

function Titulo({ sobre, children }) {
  return (
    <div className="titulo">
      {sobre && <p className="sobretitulo">{sobre}</p>}
      <h2>{children}</h2>
      <div className="ornamento" aria-hidden="true"><span>✠</span></div>
    </div>
  )
}

function Torneo() {
  return (
    <section id="torneo" className="seccion">
      <div className="contenedor">
        <blockquote className="cita">«{intro.cita}»</blockquote>
        <Titulo sobre="La llamada a las armas">{intro.titulo}</Titulo>
        <div className="prosa centrada">
          {intro.parrafos.map((p, i) => <p key={i}><Rico texto={p} /></p>)}
        </div>
        <div className="epocas">
          {epocas.map((e) => (
            <article key={e.nombre} className="epoca">
              <div className="epoca__img" style={{ backgroundImage: `url(${e.img})` }} />
              <div className="epoca__cuerpo">
                <p className="sobretitulo">{e.arma}</p>
                <h3>{e.nombre}</h3>
                <p>{e.texto}</p>
                <ul className="etiquetas">{e.libros.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <p className="llamada">{intro.llamada}</p>
        <div className="centrado">
          <a className="btn" {...enlaceInscripcion()}>¡Inscríbete ahora!</a>
        </div>
      </div>
    </section>
  )
}

function Video() {
  return (
    <section className="seccion seccion--oscura">
      <div className="contenedor">
        <Titulo sobre="Tráiler">{video.titulo}</Titulo>
        <div className="video">
          <video controls preload="none" poster={video.poster} playsInline>
            <source src={video.src} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}

function Horario() {
  return (
    <section id="horario" className="seccion">
      <div className="contenedor">
        <Titulo sobre="Dos días de batalla">Horario</Titulo>
        <p className="centrado aviso">{horario.aviso}</p>
        <div className="dias">
          {horario.dias.map((d) => (
            <article key={d.dia} className="dia">
              <header><h3>{d.dia}</h3><span>{d.horas}</span></header>
              <ol>
                {d.eventos.map((e, i) => (
                  <li key={i}>
                    {e.franja && <span className="franja">{e.franja}</span>}
                    <span className="ev">{e.texto}</span>
                    {e.detalle && <span className="det">{e.detalle}</span>}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <aside className="nota">
          <h4>{horario.nota.titulo}</h4>
          <p><Rico texto={horario.nota.texto} /></p>
        </aside>
      </div>
    </section>
  )
}

// Botones de las bases: leer online y descargar el PDF, uno por idioma
function Descargas() {
  if (!descargasBases?.length) return null
  return (
    <div className="descargas">
      {descargasBases.map((d) => (
        <div key={d.idioma} className="descarga">
          <p className="descarga__titulo">{d.texto}</p>
          {d.pdf && <a className="btn btn--peq" href={d.pdf} download><span aria-hidden="true">⬇</span> PDF</a>}
        </div>
      ))}
    </div>
  )
}

function Bases() {
  return (
    <section id="bases" className="seccion seccion--pergamino">
      <div className="contenedor estrecho">
        <Titulo sobre="Reglamento">Bases del torneo</Titulo>
        {!basesPublicadas ? (
          <div className="proximamente">
            <p className="proximamente__titulo">Próximamente bases</p>
            <p>Estamos ultimando el reglamento del torneo. Muy pronto podréis consultarlo aquí.</p>
          </div>
        ) : <>
        <Descargas />
        {basesDoc.es.secciones.filter((s) => !s.soloDocumento).map((s, i) => (
          <details key={s.id} id={s.id} className="pliego" open={i === 0}>
            <summary>{s.titulo}</summary>
            <div className="pliego__cuerpo prosa">
              {s.contenido.map((b, j) => <Bloque key={j} b={b} />)}
            </div>
          </details>
        ))}
        </>}
      </div>
    </section>
  )
}

function Premios() {
  return (
    <section id="premios" className="seccion">
      <div className="contenedor">
        <Titulo sobre="Honor, fortuna y gloria eterna">Premios</Titulo>
        <p className="centrado aviso">{premios.intro}</p>
        <div className="premios">
          {premios.categorias.map((p) => (
            <article key={p.titulo} className="premio">
              <span className="premio__icono" aria-hidden="true">{p.icono}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
        <aside className="warlord">
          <img src="img/barbaro.jpg" alt="" />
          <div>
            <p className="sobretitulo">Actividad opcional</p>
            <h3>{warlordInvisible.titulo}</h3>
            {warlordInvisible.texto.map((t, i) => <p key={i}><Rico texto={t} /></p>)}
            <a className="btn btn--peq" href={`mailto:${warlordInvisible.email}?subject=Warlord%20Invisible`}>Apúntate por email</a>
          </div>
        </aside>
      </div>
    </section>
  )
}

function Organizadores() {
  const [real, setReal] = useState(false)
  return (
    <section id="organizadores" className="seccion seccion--oscura">
      <div className="contenedor">
        <Titulo sobre="Los que convocan a las huestes">{organizadores.titulo}</Titulo>
        <p className="centrado aviso">{organizadores.texto}</p>
        <figure className="grupo" onClick={() => setReal(!real)} title="Pulsa para ver la foto real">
          <img src={real ? organizadores.fotoReal : organizadores.fotoGrupo} alt="Equipo organizador" />
          <figcaption>{real ? 'Sin armadura (pulsa para volver al campo de batalla)' : 'Pulsa para verlos sin armadura'}</figcaption>
        </figure>
        <div className="miembros">
          {organizadores.miembros.map((m) => (
            <article key={m.nombre} className="miembro">
              <img src={m.img} alt={`Retrato de ${m.nombre}`} loading="lazy" />
              <div className="miembro__cuerpo">
                <h3>{m.nombre}</h3>
                {m.apodo && <p className="apodo">«{m.apodo}»</p>}
                <p className="rol">{m.rol}</p>
                <p>{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Sede() {
  return (
    <section id="sede" className="seccion">
      <div className="contenedor">
        <Titulo sobre="El campo de batalla">La sede</Titulo>
        <div className="sede">
          <div>
            <h3>{sede.nombre}</h3>
            <p className="direccion">{sede.direccion}</p>
            <a className="btn" href={sede.mapaUrl} target="_blank" rel="noreferrer">Cómo llegar</a>
          </div>
          <iframe title="Mapa de la sede" src={sede.mapaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  )
}

function Noticias() {
  const fmt = (f) => new Date(f + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <section id="noticias" className="seccion seccion--oscura">
      <div className="contenedor estrecho">
        <Titulo sobre="Pregones">Novedades</Titulo>
        {noticias.map((n) => (
          <article key={n.fecha + n.titulo} className="noticia">
            <time dateTime={n.fecha}>{fmt(n.fecha)}</time>
            <h3>{n.titulo}</h3>
            <p><Rico texto={n.texto} /></p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="seccion">
      <div className="contenedor estrecho">
        <Titulo sobre="Dudas">Preguntas frecuentes</Titulo>
        {faq.map((f) => (
          <details key={f.p} className="pliego">
            <summary>{f.p}</summary>
            <div className="pliego__cuerpo prosa"><p><Rico texto={f.r} /></p></div>
          </details>
        ))}
      </div>
    </section>
  )
}

function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__grid">
        <img src="img/logo-saga-espana.jpg" alt="SAGA España" />
        <div>
          <p className="pie__titulo">{torneo.nombre} {torneo.subtitulo} {torneo.edicion}</p>
          <p>{torneo.fechasTexto} · {sede.nombre}, Fuenlabrada (Madrid)</p>
          <p>Contacto: <a href={`mailto:${torneo.email}`}>{torneo.email}</a></p>
          <p>Torneo gestionado con <a href={torneo.gestionTorneosUrl} target="_blank" rel="noreferrer">Gestión de Torneos</a></p>
        </div>
      </div>
      <p className="pie__legal">SAGA es una marca de Studio Tomahawk. Web no oficial de la comunidad SAGA España.</p>
    </footer>
  )
}

function Registro() {
  const i = { titulo: 'Las inscripciones aún no están abiertas', parrafos: [], recordatorio: [], ...torneo.inscripcion }
  return (
    <section className="registro">
      <div className="hero__fondo" style={{ backgroundImage: 'url(img/equipo-guerreros.jpg)' }} />
      <div className="registro__caja contenedor estrecho">
        <img className="registro__escudo" src="img/logo-saga-espana.jpg" alt="SAGA España" />
        <p className="sobretitulo">Inscripción · {torneo.nombre} {torneo.edicion}</p>
        <h1>{i.titulo}</h1>
        <div className="ornamento" aria-hidden="true"><span>✠</span></div>
        <div className="prosa">
          {i.parrafos.map((p, n) => <p key={n}><Rico texto={p} /></p>)}
        </div>
        <aside className="nota">
          <h4>Cuando se abran, recuerda</h4>
          <ul className="lista">{i.recordatorio.map((r, n) => <li key={n}><Rico texto={r} /></li>)}</ul>
        </aside>
        <p className="registro__contacto">¿Dudas o buscas equipo? Escríbenos a <a href={`mailto:${torneo.email}`}>{torneo.email}</a></p>
        <div className="hero__botones registro__botones">
          <a className="btn" href="#inicio">Volver al inicio</a>
          <a className="btn btn--fantasma" href="#bases">Leer las bases</a>
        </div>
      </div>
    </section>
  )
}

function usePagina() {
  const leer = () => {
    const h = window.location.hash
    if (h === '#registro') return 'registro'
    if (h === '#bases-es' || h === '#bases-en') return h.slice(1)
    return 'inicio'
  }
  const [pagina, setPagina] = useState(leer)
  useEffect(() => {
    const f = () => {
      const nueva = leer()
      setPagina(nueva)
      if (nueva === 'registro') window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  // Al volver a la portada desde #registro, baja hasta la sección pedida
  useEffect(() => {
    if (pagina !== 'inicio') return
    const id = window.location.hash
    if (id.length > 1) document.querySelector(id)?.scrollIntoView()
  }, [pagina])
  return pagina
}

export default function App() {
  const pagina = usePagina()
  if (pagina === 'bases-es' || pagina === 'bases-en') {
    return <BasesDoc idioma={pagina.slice(-2)} />
  }
  if (pagina === 'registro') {
    return (
      <>
        <Nav />
        <main><Registro /></main>
        <Pie />
      </>
    )
  }
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Datos />
        <Torneo />
        {videoVisible && <Video />}
        {basesPublicadas && <Horario />}
        <Bases />
        {basesPublicadas && <Premios />}
        <Organizadores />
        <Sede />
        {noticiasVisibles && <Noticias />}
        {basesPublicadas && <Faq />}
      </main>
      <Pie />
    </>
  )
}
