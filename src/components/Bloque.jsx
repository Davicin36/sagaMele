// Piezas compartidas por la portada y la página de bases.

// Convierte **negrita** en <strong>
export function Rico({ texto }) {
  const partes = String(texto).split(/(\*\*[^*]+\*\*)/g)
  return partes.map((p, i) =>
    p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>,
  )
}

// Pinta un bloque de contenido de las bases (ver tipos en src/data/bases.js)
export function Bloque({ b }) {
  if (b.p) return <p><Rico texto={b.p} /></p>
  if (b.h) return <h4 className="subtitulo">{b.h}</h4>
  if (b.lista) return <ul className="lista">{b.lista.map((x, i) => <li key={i}><Rico texto={x} /></li>)}</ul>
  if (b.nota) return <aside className="nota nota--peq"><p><Rico texto={b.nota} /></p></aside>
  if (b.tabla) return (
    <figure className="tabla">
      <div className="tabla__scroll">
        <table>
          <thead><tr>{b.tabla.columnas.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {b.tabla.filas.map((f, i) => (
              <tr key={i}>{f.map((c, j) => (
                <td key={j}>{b.tabla.etiquetas && j === 0
                  ? <span className={`insignia insignia--${i}`}>{c}</span>
                  : <Rico texto={c} />}</td>
              ))}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.tabla.pie && <figcaption><Rico texto={b.tabla.pie} /></figcaption>}
    </figure>
  )
  if (b.persona) return (
    <article className="persona">
      <img src={b.persona.img} alt="" loading="lazy" />
      <div>
        <h4>{b.persona.nombre}</h4>
        <p className="persona__rol">{b.persona.rol}</p>
        <p><Rico texto={b.persona.bio} /></p>
      </div>
    </article>
  )
  if (b.medallas) return (
    <div className="medallas">
      {b.medallas.map((m, i) => (
        <div key={m.nombre} className="medalla">
          <span className={`medalla__disco medalla__disco--${i}`}>{m.nombre}</span>
          <b>{m.puntos}</b>
        </div>
      ))}
    </div>
  )
  if (b.caja) return (
    <aside className="caja">
      {b.caja.img && <img src={b.caja.img} alt="" loading="lazy" />}
      <div>
        <h4>{b.caja.titulo}</h4>
        {b.caja.contenido.map((x, i) => <Bloque key={i} b={x} />)}
      </div>
    </aside>
  )
  if (b.cierre) return (
    <div className="cierre">
      <p className="cierre__titulo">{b.cierre.titulo}</p>
      <p><Rico texto={b.cierre.texto} /></p>
    </div>
  )
  if (b.enlaces) return (
    <p className="enlaces">
      {b.enlaces.map((e) => {
        const externo = /^https?:/.test(e.url)
        return <a key={e.url + e.texto} className="btn btn--peq btn--fantasma" href={e.url} {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}>{e.texto}</a>
      })}
    </p>
  )
  return null
}
