import { useEffect, useState } from 'react'
import './App.css'

type Benefit = {
  title: string
  description: string
  icon: string
}

type PackageItem = {
  name: string
  sessions: string
  duration: string
  emphasis: string
  badge: string
}

type ServiceItem = {
  title: string
  description: string
  icon: string
}

type FAQItem = {
  question: string
  answer: string
}

type NavItem = {
  href: string
  label: string
}

const navItems: NavItem[] = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#instalaciones', label: 'Instalaciones' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
]

const benefits: Benefit[] = [
  {
    title: 'Ligereza digestiva y menor inflamación',
    description:
      'Una experiencia orientada a reducir la sensación de pesadez, apoyar la eliminación de residuos acumulados y recuperar comodidad corporal con una guía cercana.',
    icon: '✦',
  },
  {
    title: 'Recuperación en un entorno sereno',
    description:
      'Cabina privada, atmósfera relajante y atención enfocada en que cada persona se sienta acompañada antes, durante y después de la sesión.',
    icon: '◌',
  },
  {
    title: 'Protocolos higiénicos y trato discreto',
    description:
      'Material estéril, seguimiento personalizado y una comunicación clara para generar confianza desde el primer contacto.',
    icon: '✧',
  },
]

const packages: PackageItem[] = [
  {
    name: 'Sesión individual',
    sessions: '1 sesión',
    duration: '45 a 60 min',
    emphasis: 'Recomendada para una primera valoración o para iniciar un proceso de limpieza intestinal con acompañamiento profesional.',
    badge: 'Primera visita',
  },
  {
    name: 'Paquete bienestar',
    sessions: '3 sesiones',
    duration: 'Plan escalonado',
    emphasis: 'Pensado para dar continuidad al tratamiento con una frecuencia cómoda y una percepción de avance más constante.',
    badge: 'Más solicitado',
  },
  {
    name: 'Limpieza profunda',
    sessions: '5 sesiones',
    duration: 'Programa intensivo',
    emphasis: 'Alternativa integral para quienes buscan seguimiento más cercano dentro de un protocolo de mayor continuidad.',
    badge: 'Acompañamiento integral',
  },
]

const complementaryServices: ServiceItem[] = [
  {
    title: 'Presoterapia',
    description: 'Apoyo complementario para favorecer circulación, descanso y sensación de ligereza en piernas.',
    icon: '◎',
  },
  {
    title: 'Drenaje linfático',
    description: 'Sesiones orientadas a apoyar procesos de desinflamación y eliminación de líquidos retenidos.',
    icon: '◍',
  },
  {
    title: 'Electroestimulación',
    description: 'Complemento dentro de un enfoque integral de bienestar corporal y recuperación funcional.',
    icon: '≈',
  },
  {
    title: 'Radiofrecuencia',
    description: 'Tratamiento de apoyo para cuidado corporal con una presentación más clara y elegante de la oferta.',
    icon: '◈',
  },
]

const ozoneHighlights: string[] = [
  'Aplicación cómoda y de rápida incorporación al protocolo.',
  'Apoyo complementario en procesos inflamatorios y bienestar general.',
  'Enfoque revitalizante al favorecer la oxigenación sanguínea.',
  'Servicio presentado con una narrativa más clara y premium.',
]

const faqs: FAQItem[] = [
  {
    question: '¿Duele el procedimiento?',
    answer:
      'No. Se describe como un tratamiento indoloro que se realiza en una posición cómoda y en un ambiente relajado.',
  },
  {
    question: '¿Cómo debo prepararme para la sesión?',
    answer:
      'No se requiere preparación especial. Se recomienda no ingerir alimentos al menos 3 horas antes y mantenerse hidratada o hidratado.',
  },
  {
    question: '¿Cuánto dura una cita?',
    answer:
      'La hidroterapia dura aproximadamente 45 minutos, aunque la visita completa puede tomar alrededor de una hora.',
  },
  {
    question: '¿Es un tratamiento seguro?',
    answer:
      'Sí. La información del sitio actual menciona materiales desechables esterilizados y protocolos higiénicos para una experiencia segura.',
  },
]

const contraindications: string[] = [
  'Cáncer de colon.',
  'Problemas renales o cardíacos.',
  'Hemorroides agudas.',
  'Úlceras gástricas o colitis ulcerosa.',
  'Embarazo a partir del tercer mes.',
  'Mayores de 65 años o cirugía reciente, según valoración previa.',
]

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80',
    alt: 'Cabina elegante y luminosa para sesiones de bienestar',
    label: 'Cabina privada',
  },
  {
    src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80',
    alt: 'Profesional de la salud preparando un espacio clínico de atención',
    label: 'Atención profesional',
  },
  {
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=80',
    alt: 'Recepción cálida y serena en centro de bienestar',
    label: 'Recepción serena',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="floating-header">
        <a className="brand-lockup" href="#inicio" onClick={closeMenu}>
          <div className="brand-mark">HC</div>
          <div>
            <p className="eyebrow">Hidrocare Gut-Brain Nadi</p>
            <strong>Hidroterapias de colon en CDMX</strong>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="mini-cta" href="tel:5624536310">
            Reservar
          </a>
          <button
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} id="mobile-menu">
        <div className="mobile-menu-panel">
          <div className="mobile-menu-header">
            <p>Navegación rápida</p>
            <button aria-label="Cerrar menú" className="menu-close" onClick={closeMenu} type="button">
              ×
            </button>
          </div>
          <nav aria-label="Navegación móvil">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
            <a className="button primary" href="tel:5624536310" onClick={closeMenu}>
              Reservar por teléfono
            </a>
            <a className="button secondary" href="#contacto" onClick={closeMenu}>
              Ver contacto
            </a>
          </div>
        </div>
      </div>

      <main>
        <section className="hero-card" id="inicio">
          <div className="hero-copy">
            <div className="hero-badges">
              <span className="pill">Hipódromo Condesa</span>
              <span className="pill muted">Atención discreta</span>
              <span className="pill muted">Agenda flexible</span>
            </div>
            <h1>Una presencia digital más elegante, más confiable y mucho más premium para Hidrocare.</h1>
            <p className="hero-lead">
              Esta segunda pasada transforma el sitio en una experiencia más madura: mejor dirección visual,
              navegación fija, más riqueza de imagen, secciones con mejor ritmo editorial y un cierre pensado para
              convertir con más confianza.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="tel:5624536310">
                Reservar al 56 2453 6310
              </a>
              <a className="button secondary" href="#paquetes">
                Ver paquetes
              </a>
            </div>
            <p className="hero-support">
              Material estéril, ambiente sereno y una comunicación más clara para quienes evalúan reservar por primera vez.
            </p>
            <ul className="hero-notes">
              <li>Sesiones de aproximadamente 45 minutos</li>
              <li>Atención de lunes a sábado</li>
              <li>Ubicación accesible en CDMX</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="visual-panel main-photo tall-photo">
              <img
                src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1400&q=80"
                alt="Profesional atendiendo a una paciente en un entorno sereno y clínico"
              />
              <div className="image-caption">Ambiente cálido, profesional y discreto</div>
            </div>
            <div className="hero-stats">
              <article>
                <strong>45 min</strong>
                <span>Duración estimada por sesión</span>
              </article>
              <article>
                <strong>Lun a Vie</strong>
                <span>8:00 am a 7:00 pm</span>
              </article>
              <article>
                <strong>Sábados</strong>
                <span>9:00 am a 5:00 pm</span>
              </article>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Señales de confianza">
          <div>
            <span className="trust-label">Ubicación</span>
            <p>Mexicali 86, Col. Hipódromo Condesa, Cuauhtémoc, CDMX</p>
          </div>
          <div>
            <span className="trust-label">Contacto</span>
            <p>info@hidroterapiasdecolon.com</p>
          </div>
          <div>
            <span className="trust-label">Disponibilidad</span>
            <p>Citas telefónicas y seguimiento personalizado</p>
          </div>
        </section>

        <section className="content-section" id="beneficios">
          <div className="section-heading">
            <span className="section-kicker">Beneficios</span>
            <h2>Una explicación más clara del tratamiento, con mejor lectura y mayor sensación de confianza.</h2>
            <p>
              La propuesta conserva la esencia del servicio actual, pero la comunica con una estructura más sobria,
              visualmente sólida y más cercana a una marca de bienestar premium.
            </p>
          </div>

          <div className="benefits-grid premium-icons">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="info-card elevated-card">
                <span className="icon-badge" aria-hidden="true">
                  {benefit.icon}
                </span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>

          <div className="split-feature editorial-split">
            <div>
              <span className="section-kicker">Qué es la hidroterapia de colon</span>
              <h2>Tratamiento preventivo, higiénico e indoloro con una presentación más seria y actual.</h2>
              <p>
                Aquí aterrizamos el valor del servicio en un lenguaje más customer-facing: qué puede aportar, por qué
                transmite confianza y cómo se siente la experiencia antes incluso de levantar el teléfono para reservar.
              </p>
              <ul className="check-list">
                <li>Apoyo para estreñimiento, gases y sensación de inflamación.</li>
                <li>Posible acompañamiento en procesos de rehabilitación intestinal.</li>
                <li>Mejor percepción de profesionalismo gracias a una narrativa visual más cuidada.</li>
              </ul>
            </div>
            <div className="visual-panel side-photo framed-photo">
              <img src={galleryImages[1].src} alt={galleryImages[1].alt} />
            </div>
          </div>
        </section>

        <section className="content-section soft-section">
          <div className="section-heading narrow">
            <span className="section-kicker">Terapia de ozono</span>
            <h2>Un segundo servicio protagonista, presentado con más orden y mejor empaque visual.</h2>
          </div>
          <div className="ozone-grid">
            {ozoneHighlights.map((item) => (
              <article key={item} className="mini-card glass-card">
                <span className="mini-card-icon" aria-hidden="true">
                  ✧
                </span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="paquetes">
          <div className="section-heading">
            <span className="section-kicker">Horarios y paquetes</span>
            <h2>La oferta se siente más sólida cuando cada tratamiento tiene jerarquía, contexto y una llamada clara a reservar.</h2>
          </div>
          <div className="packages-grid">
            {packages.map((pack) => (
              <article key={pack.name} className="package-card premium-package">
                <span className="package-badge">{pack.badge}</span>
                <p className="package-sessions">{pack.sessions}</p>
                <h3>{pack.name}</h3>
                <p className="package-duration">{pack.duration}</p>
                <p>{pack.emphasis}</p>
                <a href="tel:5624536310">Reservar por teléfono</a>
              </article>
            ))}
          </div>

          <div className="support-layout">
            <div className="support-card elevated-card">
              <span className="section-kicker">También contamos con</span>
              <div className="service-list icon-service-list">
                {complementaryServices.map((service) => (
                  <article key={service.title}>
                    <span className="service-icon" aria-hidden="true">
                      {service.icon}
                    </span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="support-card accent-card editorial-card">
              <span className="section-kicker">Horarios</span>
              <h3>Agenda flexible en una zona accesible de CDMX</h3>
              <p>Lunes a viernes de 8:00 am a 7:00 pm</p>
              <p>Sábados de 9:00 am a 5:00 pm</p>
              <p>
                La nueva presentación enfatiza cercanía, claridad y facilidad para concretar una cita desde cualquier dispositivo.
              </p>
            </div>
          </div>
        </section>

        <section className="gallery-section" id="instalaciones">
          <div className="section-heading narrow light">
            <span className="section-kicker">Instalaciones</span>
            <h2>Más riqueza visual para que el sitio deje de sentirse a maqueta y se acerque a una presencia más real.</h2>
          </div>
          <div className="gallery-grid premium-gallery">
            {galleryImages.map((image, index) => (
              <article key={image.src} className={`gallery-item gallery-item-${index + 1}`}>
                <img src={image.src} alt={image.alt} />
                <div className="gallery-overlay">
                  <span>{image.label}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section faq-layout" id="faq">
          <div className="section-heading">
            <span className="section-kicker">Preguntas frecuentes</span>
            <h2>Menos ruido, mejor lectura y una sensación más responsable al presentar información sensible.</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-list">
              {faqs.map((faq) => (
                <article key={faq.question} className="faq-card elevated-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
            <aside className="support-card warning-card">
              <span className="section-kicker">No recomendado para</span>
              <ul className="warning-list">
                {contraindications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                La información se presenta ahora de forma más legible y más alineada con una comunicación de salud y bienestar responsable.
              </p>
            </aside>
          </div>
        </section>

        <section className="contact-panel" id="contacto">
          <div>
            <span className="section-kicker">Contacto</span>
            <h2>Un cierre más premium para reservar, ubicar el consultorio y tomar acción sin fricción.</h2>
            <p>
              Esta sección final ahora funciona mejor como cierre comercial: más elegante, más útil y mucho más clara para una persona que ya decidió contactarte.
            </p>
          </div>
          <div className="contact-card-group">
            <a className="contact-card elevated-card" href="tel:5624536310">
              <strong>Teléfono</strong>
              <span>56 2453 6310</span>
            </a>
            <a className="contact-card elevated-card" href="mailto:info@hidroterapiasdecolon.com">
              <strong>Email</strong>
              <span>info@hidroterapiasdecolon.com</span>
            </a>
            <a
              className="contact-card elevated-card"
              href="https://maps.google.com/?q=Mexicali+86,+Hipódromo,+Cuauhtémoc,+CDMX"
              rel="noreferrer"
              target="_blank"
            >
              <strong>Dirección</strong>
              <span>Mexicali 86, Hipódromo Condesa, Cuauhtémoc, CDMX</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
