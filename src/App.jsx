import { useCallback, useEffect, useState } from 'react'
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
  UI_TEXT,
} from './data/faunaData'
import './App.css'

function PeruFlag() {
  return (
    <svg className="flag-svg" viewBox="0 0 18 12" aria-hidden="true">
      <rect width="6" height="12" x="0" y="0" fill="#D91023" />
      <rect width="6" height="12" x="6" y="0" fill="#FFFFFF" />
      <rect width="6" height="12" x="12" y="0" fill="#D91023" />
    </svg>
  )
}

function UsaFlag() {
  return (
    <svg className="flag-svg" viewBox="0 0 18 12" aria-hidden="true">
      <rect width="18" height="12" fill="#FFFFFF" />
      <rect width="18" height="1.7" y="0" fill="#B22234" />
      <rect width="18" height="1.7" y="3.4" fill="#B22234" />
      <rect width="18" height="1.7" y="6.8" fill="#B22234" />
      <rect width="18" height="1.8" y="10.2" fill="#B22234" />
      <rect width="8" height="6.8" x="0" y="0" fill="#3C3B6E" />
    </svg>
  )
}

function formatExactAddress(data) {
  const addr = data?.address
  if (!addr) {
    return data?.display_name ?? ''
  }

  const street = [addr.road, addr.house_number].filter(Boolean).join(' ')
  const area = addr.neighbourhood || addr.suburb || addr.quarter || addr.hamlet
  const city = addr.city || addr.town || addr.village || addr.municipality
  const region = addr.state || addr.region

  const parts = [street, area, city, region].filter(Boolean)
  if (parts.length > 0) {
    return parts.join(', ')
  }
  return data.display_name ?? ''
}

function App() {
  const [lang, setLang] = useState('es')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const [caseTypeIndex, setCaseTypeIndex] = useState(0)
  const [speciesDesc, setSpeciesDesc] = useState('')
  const [locationDesc, setLocationDesc] = useState('')
  const [extraNotes, setExtraNotes] = useState('')
  const [gpsStatus, setGpsStatus] = useState('idle')
  const [gpsFeedback, setGpsFeedback] = useState('')

  const [selectedCenterId, setSelectedCenterId] = useState(null)

  const t = UI_TEXT[lang]
  const categories = SPECIES_CATEGORIES[lang]
  const gallery = TRAFFICKING_GALLERY[lang]
  const problemCards = PROBLEM_CARDS[lang]
  const legal = LEGAL_FRAMEWORK[lang]
  const speciesList = SPECIES_LIST[lang]
  const preventionCitizens = PREVENTION_CITIZENS[lang]
  const preventionTourists = PREVENTION_TOURISTS[lang]
  const rescueCenters = RESCUE_CENTERS[lang]
  const officialChannels = OFFICIAL_CHANNELS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'es' ? 'en' : 'es'))
  }

  const filteredSpecies = speciesList.filter((item) => {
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
    rescueCenters.find((center) => center.id === selectedCenterId) ?? null

  const handleSelectCenter = useCallback((centerId) => {
    setSelectedCenterId((prev) => (prev === centerId ? prev : centerId))
  }, [])

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setGpsFeedback(t.help.gpsUnsupported)
      return
    }

    setGpsStatus('loading')
    setGpsFeedback('')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=${lang}`,
          )
          if (!response.ok) {
            throw new Error('Reverse geocoding failed')
          }
          const data = await response.json()
          const exactAddress = formatExactAddress(data)
          if (exactAddress) {
            setLocationDesc(exactAddress)
            setGpsStatus('ready')
          } else {
            setGpsStatus('idle')
            setGpsFeedback(t.help.gpsNoAddress)
          }
        } catch {
          setGpsStatus('idle')
          setGpsFeedback(t.help.gpsNoAddress)
        }
      },
      () => {
        setGpsStatus('idle')
        setGpsFeedback(t.help.gpsDenied)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault()
    const selectedCaseType = t.help.caseTypes[caseTypeIndex] ?? t.help.caseTypes[0]
    const message = [
      '*REPORTE ANÓNIMO - FAUNAVIVA LORETO*',
      `• Situación: ${selectedCaseType}`,
      `• Especie / Descripción: ${speciesDesc.trim() || 'No especificada'}`,
      `• Ubicación en Loreto: ${locationDesc.trim() || 'No especificada'}`,
      extraNotes.trim() ? `• Detalles adicionales: ${extraNotes.trim()}` : null,
      '(Se recomienda adjuntar foto o video de evidencia al enviar a Alerta SERFOR)',
    ]
      .filter(Boolean)
      .join('\n')

    const whatsappUrl = `https://wa.me/51947588269?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const gpsButtonText =
    gpsStatus === 'loading'
      ? t.help.gpsLoading
      : gpsStatus === 'ready'
        ? t.help.gpsReady
        : t.help.gpsBtn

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
            <a href="#problema">{t.nav.problem}</a>
            <a href="#identificar">{t.nav.species}</a>
            <a href="#marco-legal">{t.nav.legal}</a>
            <a href="#prevenir">{t.nav.prevent}</a>
            <a href="#ayudar">{t.nav.help}</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-toggle nav-desktop-lang"
              onClick={toggleLanguage}
              aria-label="Traductor Español / Inglés"
              title="Traductor Esp-Eng"
            >
              <span className="lang-label">{t.nav.translatorLabel}</span>
              <PeruFlag />
              <span className={`lang-code ${lang === 'es' ? 'active' : ''}`}>Esp</span>
              <span className="lang-sep">-</span>
              <span className={`lang-code ${lang === 'en' ? 'active' : ''}`}>Eng</span>
              <UsaFlag />
            </button>

            <a href="#reportar" className="btn btn-alert btn-sm nav-desktop-cta">
              {t.nav.alertBtn}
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
            {t.nav.mobileProblem}
          </a>
          <a href="#identificar" onClick={() => setMenuOpen(false)}>
            {t.nav.mobileSpecies}
          </a>
          <a href="#marco-legal" onClick={() => setMenuOpen(false)}>
            {t.nav.mobileLegal}
          </a>
          <a href="#prevenir" onClick={() => setMenuOpen(false)}>
            {t.nav.mobilePrevent}
          </a>
          <a href="#ayudar" onClick={() => setMenuOpen(false)}>
            {t.nav.mobileHelp}
          </a>
          <a href="#reportar" onClick={() => setMenuOpen(false)}>
            {t.nav.mobileAlert}
          </a>
          <button
            type="button"
            className="lang-toggle lang-toggle--mobile"
            onClick={toggleLanguage}
            aria-label="Traductor Español / Inglés"
          >
            <span className="lang-label">{t.nav.translatorLabel}</span>
            <PeruFlag />
            <span className={`lang-code ${lang === 'es' ? 'active' : ''}`}>Esp</span>
            <span className="lang-sep">-</span>
            <span className={`lang-code ${lang === 'en' ? 'active' : ''}`}>Eng</span>
            <UsaFlag />
          </button>
        </nav>
      </header>

      <main>
        {/* 1. Portada (Hero Section) */}
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div>
              <span className="badge-pill">{t.hero.badge}</span>
              <h1>{t.hero.title}</h1>
              <p className="hero-lead">{t.hero.lead}</p>
              <div className="hero-actions">
                <a href="#ayudar" className="btn btn-primary">
                  {t.hero.ctaPrimary}
                </a>
                <a href="#reportar" className="btn btn-alert">
                  {t.hero.ctaAlert}
                </a>
              </div>
            </div>

            <figure className="hero-photo-card">
              <img src="/images/rescate-cautiverio.jpg" alt={t.hero.photoAlt} />
              <figcaption className="hero-photo-caption">
                <strong>{t.hero.photoTitle}</strong>
                <p>{t.hero.photoDesc}</p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 2. El Problema en Loreto */}
        <section id="problema" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">{t.problem.eyebrow}</span>
              <h2>{t.problem.title}</h2>
              <p>{t.problem.subtitle}</p>
            </div>

            <div className="grid-3 gallery-grid">
              {gallery.map((item) => (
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
              {problemCards.map((card) => (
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
              <span className="eyebrow">{t.species.eyebrow}</span>
              <h2>{t.species.title}</h2>
              <p>{t.species.subtitle}</p>
            </div>

            <div className="species-controls">
              <div className="filter-bar" role="tablist" aria-label="Filtrar por grupo de fauna">
                {categories.map((category) => (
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
                placeholder={t.species.searchPlaceholder}
                aria-label={t.species.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {filteredSpecies.length === 0 ? (
              <div className="card empty-state">{t.species.empty}</div>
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
                        <strong>{t.species.whyNotPetLabel}</strong> {species.whyNotPet}
                      </p>

                      <p className="species-role">
                        🌱 {t.species.roleLabel} {species.ecologicalRole}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Marco Legal Unificado */}
        <section id="marco-legal" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">{legal.eyebrow}</span>
              <h2>{legal.title}</h2>
              <p>{legal.subtitle}</p>
            </div>

            <div className="grid-3">
              {legal.laws.map((law) => (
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
              <span className="eyebrow">{t.prevention.eyebrow}</span>
              <h2>{t.prevention.title}</h2>
              <p>{t.prevention.subtitle}</p>
            </div>

            <div className="grid-2">
              <article className="card prevention-card earth-accent">
                <h3>{t.prevention.citizensTitle}</h3>
                <ul className="check-list">
                  {preventionCitizens.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </article>

              <article className="card prevention-card">
                <h3>{t.prevention.touristsTitle}</h3>
                <ul className="check-list">
                  {preventionTourists.map((tip) => (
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
              <span className="eyebrow">{t.help.eyebrow}</span>
              <h2>{t.help.title}</h2>
              <p>{t.help.subtitle}</p>
            </div>

            {/* Formulario horizontal arriba */}
            <div className="card horizontal-form-card" id="reportar">
              <div className="horizontal-form-head">
                <h3>{t.help.formTitle}</h3>
                <p className="muted">{t.help.formSubtitle}</p>
              </div>

              <form onSubmit={handleWhatsAppSubmit}>
                <div className="horizontal-form-grid">
                  <div className="field-group">
                    <label htmlFor="case-type">{t.help.caseTypeLabel}</label>
                    <select
                      id="case-type"
                      value={caseTypeIndex}
                      onChange={(e) => setCaseTypeIndex(Number(e.target.value))}
                    >
                      {t.help.caseTypes.map((optionText, idx) => (
                        <option key={optionText} value={idx}>
                          {optionText}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="species-desc">{t.help.speciesLabel}</label>
                    <input
                      id="species-desc"
                      type="text"
                      required
                      placeholder={t.help.speciesPlaceholder}
                      value={speciesDesc}
                      onChange={(e) => setSpeciesDesc(e.target.value)}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="location-desc">{t.help.locationLabel}</label>
                    <div className="location-row">
                      <input
                        id="location-desc"
                        type="text"
                        required
                        placeholder={t.help.locationPlaceholder}
                        value={locationDesc}
                        onChange={(e) => setLocationDesc(e.target.value)}
                      />
                      <button type="button" className="btn btn-outline btn-sm" onClick={handleUseGps}>
                        {gpsButtonText}
                      </button>
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="extra-notes">{t.help.notesLabel}</label>
                    <input
                      id="extra-notes"
                      type="text"
                      placeholder={t.help.notesPlaceholder}
                      value={extraNotes}
                      onChange={(e) => setExtraNotes(e.target.value)}
                    />
                  </div>
                </div>

                <div className="horizontal-form-actions">
                  <button type="submit" className="btn btn-alert">
                    {t.help.submitBtn}
                  </button>
                </div>

                {gpsFeedback && <p className="feedback-msg">{gpsFeedback}</p>}
              </form>
            </div>

            {/* Debajo del formulario horizontal: 2 columnas */}
            <div className="support-columns">
              {/* Columna izquierda: Canales oficiales de denuncia */}
              <div className="card directory-card">
                <h3>{t.help.channelsTitle}</h3>
                <p className="muted">{t.help.channelsSubtitle}</p>

                <div className="channel-list">
                  {officialChannels.map((channel) => (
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
                <h3>{t.help.centersTitle}</h3>
                <p className="muted">{t.help.centersSubtitle}</p>

                <div className="centers-selector" role="list" aria-label="Centros en Loreto">
                  {rescueCenters.map((center) => (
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
                  <p className="map-hint">{t.help.mapHint}</p>
                )}

                <LoretoMap
                  locations={rescueCenters}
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
            <p>{t.footer.desc}</p>
          </div>

          <div>
            <h4>{t.footer.linksTitle}</h4>
            <ul>
              <li>
                <a href="#problema">{t.nav.mobileProblem}</a>
              </li>
              <li>
                <a href="#identificar">{t.nav.mobileSpecies}</a>
              </li>
              <li>
                <a href="#marco-legal">{t.nav.legal}</a>
              </li>
              <li>
                <a href="#prevenir">{t.nav.prevent}</a>
              </li>
              <li>
                <a href="#reportar">{t.nav.alertBtn}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.emergencyTitle}</h4>
            <ul>
              <li>Alerta SERFOR (WhatsApp): 947 588 269</li>
              <li>GERFOR Loreto: +51 929 970 825</li>
              <li>Policía Nacional / Ecológica: 105</li>
              <li>Web: appweb.serfor.gob.pe/alertaserfor</li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>{t.footer.copyright}</p>
        </div>
      </footer>

      <a href="#reportar" className="btn btn-alert btn-sm floating-alert">
        {t.floatingReport}
      </a>
    </>
  )
}

export default App
