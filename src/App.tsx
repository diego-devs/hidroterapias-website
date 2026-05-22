import './App.css'

type Benefit = {
  title: string
  description: string
}

type PackageItem = {
  name: string
  sessions: string
  duration: string
  emphasis: string
}

type ServiceItem = {
  title: string
  description: string
}

type FAQItem = {
  question: string
  answer: string
}

const benefits: Benefit[] = [
  {
    title: 'Desinflamación y alivio digestivo',
    description:
      'Ayuda a remover residuos acumulados, disminuir gases y dar descanso al intestino para recuperar bienestar desde la primera sesión.',
  },
  {
    title: 'Mejor energía y descanso',
    description:
      'La terapia puede favorecer la calidad del sueño, mejorar la sensación de ligereza y acompañar procesos de recuperación intestinal.',
  },
  {
    title: 'Acompañamiento profesional y discreto',
    description:
      'Atención personalizada en cabina segura, con materiales esterilizados y seguimiento antes, durante y después de cada cita.',
  },
]

const packages: PackageItem[] = [
  {
    name: 'Sesión individual',
    sessions: '1 sesión',
    duration: '1 hora aprox.',
    emphasis: 'Ideal para conocer el tratamiento o iniciar un proceso de limpieza intestinal.',
  },
  {
    name: 'Paquete bienestar',
    sessions: '3 sesiones',
    duration: 'Plan escalonado',
    emphasis: 'Pensado para quienes buscan continuidad y una mejora digestiva más constante.',
  },
  {
    name: 'Limpieza profunda',
    sessions: '5 sesiones',
    duration: 'Programa intensivo',
    emphasis: 'Opción más completa para procesos de acompañamiento integral y seguimiento cercano.',
  },
]

const complementaryServices: ServiceItem[] = [
  {
    title: 'Presoterapia en piernas',
    description: 'Apoyo complementario para circulación, sensación de descanso y bienestar corporal.',
  },
  {
    title: 'Drenaje linfático',
    description: 'Sesiones enfocadas en favorecer la eliminación de líquidos y apoyar procesos de desinflamación.',
  },
  {
    title: 'Electroestimulación',
    description: 'Alternativa complementaria dentro de un enfoque integral de bienestar y recuperación.',
  },
  {
    title: 'Radiofrecuencia',
    description: 'Tratamiento de apoyo orientado al cuidado corporal y mejora del tejido cutáneo.',
  },
]

const ozoneHighlights: string[] = [
  'Aplicación indolora y de rápida incorporación al protocolo.',
  'Apoyo en la modulación de la respuesta inflamatoria sistémica.',
  'Efecto revitalizante al favorecer la oxigenación sanguínea.',
  'Amplio espectro de apoyo frente a hongos, bacterias y virus.',
]

const faqs: FAQItem[] = [
  {
    question: '¿Duele el procedimiento?',
    answer:
      'No. Se describe como un tratamiento indoloro y se realiza en posición cómoda, observando todo el procedimiento en un ambiente relajado.',
  },
  {
    question: '¿Cómo debo prepararme para la sesión?',
    answer:
      'No se requiere preparación especial. El mismo día se recomienda no ingerir alimentos al menos 3 horas antes y mantenerse hidratada o hidratado.',
  },
  {
    question: '¿Cuánto dura una sesión?',
    answer:
      'La hidroterapia dura aproximadamente 45 minutos, aunque la cita completa puede tomar alrededor de una hora.',
  },
  {
    question: '¿Es seguro?',
    answer:
      'Sí. En el sitio actual se menciona el uso de materiales desechables esterilizados y protocolos higiénicos para una experiencia segura.',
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
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80',
]

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">HC</div>
          <div>
            <p className="eyebrow">Hidrocare Gut-Brain Nadi</p>
            <h1>Hidroterapias de colon con una presencia digital a la altura de su servicio</h1>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#beneficios">Beneficios</a>
          <a href="#paquetes">Paquetes</a>
          <a href="#faq">FAQ</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero-card">
          <div className="hero-copy">
            <span className="pill">Demo premium para captación de clienta</span>
            <h2>
              Conservamos la esencia del sitio actual, pero la convertimos en una experiencia mucho más
              confiable, cálida y profesional.
            </h2>
            <p className="hero-lead">
              Esta propuesta respeta la oferta principal de Hidrocare: hidroterapia de colon, paquetes de
              sesiones, apoyo complementario y orientación clara sobre beneficios, dudas frecuentes y vías de
              contacto. Todo con mejor jerarquía visual, mejor percepción de marca y una presentación más
              premium.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="tel:5624536310">
                Reservar al 56 2453 6310
              </a>
              <a className="button secondary" href="#paquetes">
                Ver horarios y paquetes
              </a>
            </div>
            <ul className="hero-notes">
              <li>CDMX · Hipódromo Condesa</li>
              <li>Material estéril y atención discreta</li>
              <li>Tratamiento preventivo, higiénico e indoloro</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="visual-panel main-photo">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1400&q=80"
                alt="Consultorio de bienestar con atención profesional"
              />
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
            <span className="trust-label">Redes</span>
            <p>Facebook, Instagram y TikTok activos</p>
          </div>
        </section>

        <section id="beneficios" className="content-section">
          <div className="section-heading">
            <span className="section-kicker">Beneficios desde la primera sesión</span>
            <h3>Una narrativa más clara, creíble y persuasiva para explicar el valor del tratamiento.</h3>
            <p>
              Reordenamos los beneficios del sitio original para que la clienta vea una propuesta de diseño con
              enfoque comercial, confianza clínica y mejor lectura en móvil.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="info-card">
                <h4>{benefit.title}</h4>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>

          <div className="split-feature">
            <div>
              <span className="section-kicker">Qué es la hidroterapia de colon</span>
              <h3>Tratamiento preventivo, seguro, higiénico y regulado.</h3>
              <p>
                Tomamos el mensaje base del sitio actual y lo presentamos con una redacción más sólida: una
                experiencia enfocada en bienestar digestivo, acompañamiento personalizado y un entorno sereno que
                reduzca la fricción antes de reservar.
              </p>
              <ul className="check-list">
                <li>Puede ayudar a aliviar estreñimiento, gases y sensación de inflamación.</li>
                <li>Apoya procesos de rehabilitación intestinal y preparación para colonoscopia.</li>
                <li>Refuerza la percepción de profesionalismo con una explicación clara del proceso.</li>
              </ul>
            </div>
            <div className="visual-panel side-photo">
              <img src={galleryImages[0]} alt="Espacio profesional de consulta y bienestar" />
            </div>
          </div>
        </section>

        <section className="content-section soft-section">
          <div className="section-heading narrow">
            <span className="section-kicker">Terapia de ozono</span>
            <h3>Integramos el segundo servicio protagonista con mejor empaque visual y comercial.</h3>
          </div>
          <div className="ozone-grid">
            {ozoneHighlights.map((item) => (
              <article key={item} className="mini-card">
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="paquetes" className="content-section">
          <div className="section-heading">
            <span className="section-kicker">Horarios y paquetes</span>
            <h3>La oferta se percibe más seria cuando se presenta con orden, claridad y contexto.</h3>
          </div>
          <div className="packages-grid">
            {packages.map((pack) => (
              <article key={pack.name} className="package-card">
                <p className="package-sessions">{pack.sessions}</p>
                <h4>{pack.name}</h4>
                <p className="package-duration">{pack.duration}</p>
                <p>{pack.emphasis}</p>
                <a href="tel:5624536310">Reservar por teléfono</a>
              </article>
            ))}
          </div>

          <div className="support-layout">
            <div className="support-card">
              <span className="section-kicker">También contamos con</span>
              <div className="service-list">
                {complementaryServices.map((service) => (
                  <article key={service.title}>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="support-card accent-card">
              <span className="section-kicker">Horarios</span>
              <h4>Agenda flexible en una zona accesible de CDMX</h4>
              <p>Lunes a viernes de 8:00 am a 7:00 pm</p>
              <p>Sábados de 9:00 am a 5:00 pm</p>
              <p>
                La nueva propuesta enfatiza disponibilidad, cercanía y facilidad para concretar una cita.
              </p>
            </div>
          </div>
        </section>

        <section className="gallery-section">
          <div className="section-heading narrow light">
            <span className="section-kicker">Galería e instalaciones</span>
            <h3>Una estética más cuidada eleva de inmediato la confianza de una clienta potencial.</h3>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div key={image} className={`gallery-item gallery-item-${index + 1}`}>
                <img src={image} alt={`Imagen de referencia de bienestar y atención profesional ${index + 1}`} />
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="content-section faq-layout">
          <div className="section-heading">
            <span className="section-kicker">FAQ y claridad médica-comercial</span>
            <h3>Menos ruido, mejor lectura, más confianza para quien está evaluando el servicio.</h3>
          </div>
          <div className="faq-grid">
            <div className="faq-list">
              {faqs.map((faq) => (
                <article key={faq.question} className="faq-card">
                  <h4>{faq.question}</h4>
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
                Aquí convertimos la información del sitio original en un bloque más legible y más responsable en
                términos de comunicación.
              </p>
            </aside>
          </div>
        </section>

        <section id="contacto" className="contact-panel">
          <div>
            <span className="section-kicker">Contacto</span>
            <h3>Una sección final diseñada para convertir mejor.</h3>
            <p>
              En lugar de un cierre débil, esta versión termina con una invitación directa a reservar, visitar o
              escribir. El objetivo es que la clienta entienda de inmediato el potencial comercial del rediseño.
            </p>
          </div>
          <div className="contact-card-group">
            <a className="contact-card" href="tel:5624536310">
              <strong>Teléfono</strong>
              <span>56 2453 6310</span>
            </a>
            <a className="contact-card" href="mailto:info@hidroterapiasdecolon.com">
              <strong>Email</strong>
              <span>info@hidroterapiasdecolon.com</span>
            </a>
            <a
              className="contact-card"
              href="https://maps.google.com/?q=Mexicali+86,+Hipódromo,+Cuauhtémoc,+CDMX"
              target="_blank"
              rel="noreferrer"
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
