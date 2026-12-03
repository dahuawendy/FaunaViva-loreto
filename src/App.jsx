import { useCallback, useState } from 'react'
import LoretoMap from './components/LoretoMap'
import {
  LEGAL_FRAMEWORK,
  OFFICIAL_CHANNELS,
  PREVENTION_CITIZENS,
  PREVENTION_TOURISTS,
  PROBLEM_CARDS,
  RESCUE_CENTERS,
  SPECIES_CATEGORIES,
  SPECIES_LIST,
  TRAFFICKING_GALLERY,
} from './data/faunaData'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const [caseType, setCaseType] = useState('Venta ilegal en mercado o vía pública')
  const [speciesDesc, setSpeciesDesc] = useState('')
  const [locationDesc, setLocationDesc] = useState('')
  const [extraNotes, setExtraNotes] = useState('')
  const [gpsStatus, setGpsStatus] = useState('GPS')
  const [copyFeedback, setCopyFeedback] = useState('')

  const [selectedCenterId, setSelectedCenterId] = useState(null)

  const filteredSpecies = SPECIES_LIST.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory
    const query = searchTerm.trim().toLowerCase()
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.scientific.toLowerCase().includes(query) ||
      item.whyNotPet.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  const selectedCenter =
    RESCUE_CENTERS.find((center) => center.id === selectedCenterId) ?? null

  const handleSelectCenter = useCallback((centerId) => {
    setSelectedCenterId((prev) => (prev === centerId ? prev : centerId))
  }, [])

  const buildReportMessage = () =>
    [
      '*REPORTE ANÓNIMO - FAUNAVIVA LORETO*',
      `• Situación: ${caseType}`,
      `• Especie / Descripción: ${speciesDesc.trim() || 'No especificada'}`,
      `• Ubicación en Loreto: ${locationDesc.trim() || 'No especificada'}`,
      extraNotes.trim() ? `• Detalles adicionales: ${extraNotes.trim()}` : null,
      '(Se recomienda adjuntar foto o video de evidencia al enviar a Alerta SERFOR)',
    ]
      .filter(Boolean)
      .join('\n')

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setCopyFeedback('Tu navegador no admite geolocalización. Escribe la dirección manualmente.')
      return
    }
    setGpsStatus('...')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setLocationDesc(`GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)} (Loreto)`)
        setGpsStatus('Listo')
        setCopyFeedback('')
      },
      () => {
        setGpsStatus('GPS')
        setCopyFeedback('No se pudo obtener el GPS. Ingresa el distrito o referencia manualmente.')
      },
    )
  }

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault()
    const message = buildReportMessage()
    const whatsappUrl = `https://wa.me/51947588269?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyReport = async () => {
    if (!speciesDesc.trim() || !locationDesc.trim()) {
      setCopyFeedback('Completa al menos la especie y la ubicación antes de copiar el reporte.')
      return
    }
    try {
      await navigator.clipboard.writeText(buildReportMessage())
      setCopyFeedback('Texto copiado. Puedes pegarlo en la plataforma web oficial de SERFOR.')
    } catch {
      setCopyFeedback('No se pudo copiar automáticamente; usa el botón de envío a SERFOR.')
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrapper">
          <a href="#inicio" className="brand">
            <span className="brand-mark" aria-hidden="true">
              🌿
            </span>
            <span>
              FaunaViva <strong>Loreto</strong>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#problema">El Problema</a>
            <a href="#identificar">Especies</a>
            <a href="#marco-legal">Marco Legal</a>
            <a href="#prevenir">Prevención</a>
            <a href="#ayudar">Centros y Canales</a>
          </nav>

          <div className="nav-actions">
            <a href="#reportar" className="btn btn-alert btn-sm nav-desktop-cta">
              Alerta Anónima
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label="Abrir menú"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-label="Menú móvil">
          <a href="#problema" onClick={() => setMenuOpen(false)}>
            El Problema en Loreto
          </a>
          <a href="#identificar" onClick={() => setMenuOpen(false)}>
            Guía de Identificación
          </a>
          <a href="#marco-legal" onClick={() => setMenuOpen(false)}>
            Marco Legal en Perú
          </a>
          <a href="#prevenir" onClick={() => setMenuOpen(false)}>
            Prevención y Educación
          </a>
          <a href="#ayudar" onClick={() => setMenuOpen(false)}>
            Centros y Canales
          </a>
          <a href="#reportar" onClick={() => setMenuOpen(false)}>
            Reportar de forma anónima
          </a>
        </nav>
      </header>

      <main>
        {/* 1. Portada (Hero Section) */}
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div>
              <span className="badge-pill">Amazonía Peruana · Región Loreto</span>
              <h1>Tecnología que protege, conciencia que libera</h1>
              <p className="hero-lead">
                El tráfico ilegal de fauna silvestre amenaza la biodiversidad de Loreto y condena a
                aves, primates, tortugas y manatíes al cautiverio. Infórmate, reconoce las especies
                vulnerables y reporta de manera segura.
              </p>
              <div className="hero-actions">
                <a href="#ayudar" className="btn btn-primary">
                  Conoce cómo ayudar
                </a>
                <a href="#reportar" className="btn btn-alert">
                  Alerta / Reporte Anónimo
                </a>
              </div>
            </div>

            <figure className="hero-photo-card">
              <img
                src="/images/rescate-cautiverio.jpg"
                alt="Mono araña rescatado del tráfico ilegal de fauna silvestre en rehabilitación"
              />
              <figcaption className="hero-photo-caption">
                <strong>Rescatado del tráfico ilegal de fauna silvestre</strong>
                <p>
                  Cada denuncia anónima oportuna ayuda a rescatar especies amazónicas para
                  rehabilitarlas y proteger su hábitat.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 2. El Problema en Loreto */}
        <section id="problema" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Dar a conocer</span>
              <h2>La realidad del tráfico ilegal de fauna en Loreto</h2>
              <p>
                Detrás de cada animal vendido como mascota o exhibido ilegalmente existe captura
                clandestina, maltrato y pérdida irreversible para nuestros bosques amazónicos.
              </p>
            </div>

            <div className="grid-3 gallery-grid">
              {TRAFFICKING_GALLERY.map((item) => (
                <article key={item.id} className="card photo-card">
                  <div className="photo-card-media">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <span className="photo-badge">{item.badge}</span>
                  </div>
                  <div className="photo-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="grid-2">
              {PROBLEM_CARDS.map((card) => (
                <article key={card.id} className="card photo-card">
                  <div className="photo-card-media photo-card-media--tall">
                    <img src={card.image} alt={card.imageAlt} loading="lazy" />
                  </div>
                  <div className="photo-card-body">
                    <span className="stat-tag">{card.tag}</span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Guía de Identificación */}
        <section id="identificar" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Identificar</span>
              <h2>Guía de especies vulnerables en Loreto</h2>
              <p>
                Conoce qué especies sufren mayor presión por el comercio ilícito y por qué nunca
                deben vivir como mascotas.
              </p>
            </div>

            <div className="species-controls">
              <div className="filter-bar" role="tablist" aria-label="Filtrar por grupo de fauna">
                {SPECIES_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category.id}
                    className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className="search-box"
                placeholder="Buscar especie (ej. taricaya, loro)..."
                aria-label="Buscar especie"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {filteredSpecies.length === 0 ? (
              <div className="card empty-state">
                No se encontraron especies con ese filtro. Prueba limpiar la búsqueda.
              </div>
            ) : (
              <div className="grid-3">
                {filteredSpecies.map((species) => (
                  <article key={species.id} className="card species-card">
                    <div className="species-media">
                      <img src={species.image} alt={species.imageAlt} loading="lazy" />
                      <span
                        className={`status-badge ${
                          species.statusLevel === 'danger' ? 'status-danger' : 'status-warn'
                        }`}
                      >
                        {species.status}
                      </span>
                    </div>

                    <div className="species-body">
                      <h3>{species.name}</h3>
                      <p className="scientific-name">
                        {species.scientific} · {species.categoryLabel}
                      </p>

                      <p className="species-detail">
                        <strong>Por qué no es mascota:</strong> {species.whyNotPet}
                      </p>

                      <p className="species-role">🌱 Rol ecológico: {species.ecologicalRole}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Marco Legal Unificado (justo debajo de las cards de identificación de especies) */}
        <section id="marco-legal" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Protección Jurídica</span>
              <h2>{LEGAL_FRAMEWORK.title}</h2>
              <p>{LEGAL_FRAMEWORK.subtitle}</p>
            </div>

            <div className="grid-3">
              {LEGAL_FRAMEWORK.laws.map((law) => (
                <article key={law.badge} className="card legal-card">
                  <span className="legal-badge">{law.badge}</span>
                  <h3>{law.heading}</h3>
                  <p>{law.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Prevención y Educación */}
        <section id="prevenir" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Prevenir</span>
              <h2>Educación y buenas prácticas para ciudadanos y turistas</h2>
              <p>
                Acciones concretas y responsables para convivir con la biodiversidad amazónica de
                Loreto respetando la fauna silvestre y las tradiciones locales sostenibles.
              </p>
            </div>

            <div className="grid-2">
              <article className="card prevention-card earth-accent">
                <h3>Para ciudadanos de Loreto</h3>
                <ul className="check-list">
                  {PREVENTION_CITIZENS.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </article>

              <article className="card prevention-card">
                <h3>Para turistas y visitantes</h3>
                <ul className="check-list">
                  {PREVENTION_TOURISTS.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Solución Tecnológica */}
        <section id="ayudar" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Cómo ayudar mediante la web</span>
              <h2>Alerta anónima, canales oficiales y centros de rescate en Loreto</h2>
              <p>
                Reporta casos de venta ilegal, tenencia ilícita o animales silvestres en peligro y
                ubica los canales y centros autorizados en la región.
              </p>
            </div>

            {/* Formulario horizontal arriba */}
            <div className="card horizontal-form-card" id="reportar">
              <div className="horizontal-form-head">
                <h3>Alerta / Reporte Anónimo</h3>
                <p className="muted">
                  No solicitamos tu nombre ni DNI. Prepara tu reporte para enviarlo por mensaje a{' '}
                  <strong>Alerta SERFOR</strong>.
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit}>
                <div className="horizontal-form-grid">
                  <div className="field-group">
                    <label htmlFor="case-type">Tipo de situación</label>
                    <select
                      id="case-type"
                      value={caseType}
                      onChange={(e) => setCaseType(e.target.value)}
                    >
                      <option value="Venta ilegal en mercado o vía pública">
                        Venta ilegal en mercado o vía pública
                      </option>
                      <option value="Venta por redes sociales / internet">
                        Venta por redes sociales / internet
                      </option>
                      <option value="Tenencia ilegal en vivienda o local turístico">
                        Tenencia ilegal en vivienda o local turístico
                      </option>
                      <option value="Animal silvestre herido o desorientado">
                        Animal silvestre herido o desorientado
                      </option>
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="species-desc">Especie o descripción breve</label>
                    <input
                      id="species-desc"
                      type="text"
                      required
                      placeholder="Ej. 2 loros en jaula / mono pichico"
                      value={speciesDesc}
                      onChange={(e) => setSpeciesDesc(e.target.value)}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="location-desc">Ubicación en Loreto</label>
                    <div className="location-row">
                      <input
                        id="location-desc"
                        type="text"
                        required
                        placeholder="Ej. Mercado Belén, distrito..."
                        value={locationDesc}
                        onChange={(e) => setLocationDesc(e.target.value)}
                      />
                      <button type="button" className="btn btn-outline btn-sm" onClick={handleUseGps}>
                        {gpsStatus}
                      </button>
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="extra-notes">Detalles adicionales (opcional)</label>
                    <input
                      id="extra-notes"
                      type="text"
                      placeholder="Horario, puesto o referencia (adjunta foto en WA)"
                      value={extraNotes}
                      onChange={(e) => setExtraNotes(e.target.value)}
                    />
                  </div>
                </div>

                <div className="horizontal-form-actions">
                  <button type="submit" className="btn btn-alert">
                    ENVIAR A SERFOR 947 588 269
                  </button>
                  <button type="button" className="btn btn-outline" onClick={handleCopyReport}>
                    Copiar texto para plataforma web de SERFOR
                  </button>
                </div>

                {copyFeedback && <p className="feedback-msg">{copyFeedback}</p>}
              </form>
            </div>

            {/* Debajo del formulario horizontal: 2 columnas */}
            <div className="support-columns">
              {/* Columna izquierda: Canales oficiales de denuncia */}
              <div className="card directory-card">
                <h3>Canales oficiales de denuncia</h3>
                <p className="muted">
                  Comunícate directamente con las autoridades competentes en Loreto y a nivel
                  nacional.
                </p>

                <div className="channel-list">
                  {OFFICIAL_CHANNELS.map((channel) => (
                    <div key={channel.name} className="channel-item">
                      <strong>{channel.name}</strong>
                      <p>{channel.detail}</p>
                      <div className="channel-links">
                        <a href={channel.href} target="_blank" rel="noopener noreferrer">
                          {channel.linkLabel}
                        </a>
                        {channel.secondaryHref && (
                          <a href={channel.secondaryHref} target="_blank" rel="noopener noreferrer">
                            {channel.secondaryLabel}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Columna derecha: Directorio de centros de rescate + Mapa interactivo grande */}
              <div className="card directory-card">
                <h3>Directorio de centros de rescate y mapa en Loreto</h3>
                <p className="muted">
                  Haz clic en un centro del directorio para desplegar su información detallada y
                  ubicarlo exactamente en el mapa.
                </p>

                <div className="centers-selector" role="list" aria-label="Centros en Loreto">
                  {RESCUE_CENTERS.map((center) => (
                    <button
                      key={center.id}
                      type="button"
                      className={`center-choice-btn ${
                        selectedCenterId === center.id ? 'active' : ''
                      }`}
                      onClick={() => handleSelectCenter(center.id)}
                    >
                      <span className="center-choice-title">{center.name}</span>
                      <span className="center-choice-sub">{center.subtitle}</span>
                    </button>
                  ))}
                </div>

                {selectedCenter ? (
                  <div className="center-preview-card" aria-live="polite">
                    <div className="center-preview-head">
                      <h4>{selectedCenter.name}</h4>
                      <span className="center-type-pill">{selectedCenter.type}</span>
                    </div>
                    <p className="center-preview-address">📍 {selectedCenter.subtitle}</p>
                    <p className="muted">{selectedCenter.description}</p>
                    <ul className="center-preview-list">
                      {selectedCenter.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="map-hint">
                    Ningún centro seleccionado aún. Selecciona uno de los centros arriba (o toca un
                    marcador naranja en el mapa) para ver su ficha y ubicación exacta.
                  </p>
                )}

                <LoretoMap
                  locations={RESCUE_CENTERS}
                  selectedLocation={selectedCenter}
                  onSelectLocation={handleSelectCenter}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Pie de página */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h4>FaunaViva Loreto</h4>
            <p>
              Tecnología que protege, conciencia que libera. Plataforma educativa y ciudadana contra
              el tráfico ilegal de fauna silvestre en la región Loreto, Perú.
            </p>
          </div>

          <div>
            <h4>Enlaces rápidos</h4>
            <ul>
              <li>
                <a href="#problema">El Problema en Loreto</a>
              </li>
              <li>
                <a href="#identificar">Guía de Especies</a>
              </li>
              <li>
                <a href="#marco-legal">Marco Legal</a>
              </li>
              <li>
                <a href="#prevenir">Prevención</a>
              </li>
              <li>
                <a href="#reportar">Alerta Anónima</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Emergencia ambiental</h4>
            <ul>
              <li>Alerta SERFOR (WhatsApp): 947 588 269</li>
              <li>GERFOR Loreto: +51 929 970 825</li>
              <li>Policía Nacional / Ecológica: 105</li>
              <li>Denuncia Web: appweb.serfor.gob.pe/alertaserfor</li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© 2026 FaunaViva Loreto · Proyecto educativo y de impacto social para la Amazonía.</p>
        </div>
      </footer>

      <a href="#reportar" className="btn btn-alert btn-sm floating-alert">
        🚨 Reportar
      </a>
    </>
  )
}

export default App
