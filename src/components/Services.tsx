"use client"

function Services() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contacto")
    contactSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="services-section" id="servicios">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <p className="section-subtitle">Elige el paquete perfecto para tu vehículo</p>

        <div className="row">
          {/* Lavado Exterior Ecológico */}
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="service-card">
              <div className="service-icon">
                <i className="bi bi-droplet"></i>
              </div>
              <h3 className="service-title">Lavado Exterior Ecológico</h3>
              <div className="service-price">$150</div>
              <ul className="service-features">
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Lavado completo de carrocería
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Limpieza de rines y llantas
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Secado sin marcas
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Limpieza de cristales exteriores
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Productos biodegradables
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Duración: 30-40 min
                </li>
              </ul>
              <button className="btn btn-service" onClick={scrollToContact}>
                Agendar Ahora
              </button>
            </div>
          </div>

          {/* Limpieza Interior Profunda */}
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="service-card">
              <div className="service-icon">
                <i className="bi bi-stars"></i>
              </div>
              <h3 className="service-title">Limpieza Interior Profunda</h3>
              <div className="service-price">$200</div>
              <ul className="service-features">
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Aspirado completo de alfombras
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Limpieza de asientos y tapicería
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Limpieza de tablero y consola
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Cristales interiores
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Aromatización natural
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Duración: 45-60 min
                </li>
              </ul>
              <button className="btn btn-service" onClick={scrollToContact}>
                Agendar Ahora
              </button>
            </div>
          </div>

          {/* Paquete Premium */}
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="service-card premium">
              <div className="service-icon">
                <i className="bi bi-gem"></i>
              </div>
              <h3 className="service-title">Paquete Premium</h3>
              <div className="service-price">$400</div>
              <ul className="service-features">
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  <strong>Todo lo anterior incluido</strong>
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Encerado y pulido profesional
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Protección de pintura
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Tratamiento de plásticos
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Limpieza de motor (opcional)
                </li>
                <li>
                  <i className="bi bi-check-circle-fill"></i>
                  Duración: 90-120 min
                </li>
              </ul>
              <button className="btn btn-service" onClick={scrollToContact}>
                Agendar Ahora
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <p className="text-muted">
            <i className="bi bi-info-circle me-2"></i>
            Todos nuestros servicios incluyen productos ecológicos certificados y técnicas de ahorro de agua. Precios
            sujetos a cambio según el tamaño del vehículo.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Services
