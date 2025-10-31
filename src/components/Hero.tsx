"use client"

function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contacto")
    contactSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="hero-section" id="inicio">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content">
            <h1 className="hero-title">EcoWash</h1>
            <p className="hero-slogan">¡Tu auto limpio sin dañar el planeta!</p>
            <p className="hero-description">
              Servicio profesional de lavado ecológico a domicilio. Cuidamos tu vehículo y el medio ambiente con
              productos biodegradables y técnicas que ahorran agua.
            </p>
            <button className="btn btn-eco-primary" onClick={scrollToContact}>
              <i className="bi bi-calendar-check me-2"></i>
              Agendar mi Lavado
            </button>

            <div className="hero-features">
              <div className="hero-feature">
                <i className="bi bi-droplet-fill"></i>
                <span>Ahorramos hasta 90% de agua</span>
              </div>
              <div className="hero-feature">
                <i className="bi bi-leaf-fill"></i>
                <span>Productos 100% biodegradables</span>
              </div>
              <div className="hero-feature">
                <i className="bi bi-house-fill"></i>
                <span>Servicio a domicilio</span>
              </div>
            </div>
          </div>
          <div className="col-lg-6 d-none d-lg-block">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lampara-faros-automoviles_1339-3037.jpg-Xw3H4CInqORcUQyQ43wmsjiTwwxM94.avif"
              alt="Auto limpio EcoWash"
              className="img-fluid"
              style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
