"use client"

import type React from "react"

import { useState } from "react"

function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    direccion: "",
    telefono: "",
    servicio: "",
    fecha: "",
    horario: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("¡Gracias por tu solicitud! Te contactaremos pronto para confirmar tu cita.")
    console.log("[v0] Formulario enviado:", formData)
  }

  const handleWhatsApp = () => {
    const mensaje = `Hola EcoWash! Me gustaría agendar un servicio:%0A%0ANombre: ${formData.nombre}%0ADirección: ${formData.direccion}%0ATeléfono: ${formData.telefono}%0AServicio: ${formData.servicio}%0AFecha: ${formData.fecha}%0AHorario: ${formData.horario}`
    const numeroWhatsApp = "5212345678900" // Reemplazar con número real
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`, "_blank")
  }

  return (
    <section className="contact-section" id="contacto">
      <div className="container contact-content">
        <h2 className="section-title">Agenda tu Cita</h2>
        <p className="section-subtitle">Completa el formulario y nos pondremos en contacto contigo</p>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="nombre" className="form-label">
                    <i className="bi bi-person-fill me-2"></i>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Juan Pérez"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="telefono" className="form-label">
                    <i className="bi bi-telephone-fill me-2"></i>
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    placeholder="55 1234 5678"
                  />
                </div>

                <div className="col-12 mb-3">
                  <label htmlFor="direccion" className="form-label">
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    Dirección Completa *
                  </label>
                  <textarea
                    className="form-control"
                    id="direccion"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    required
                    rows={2}
                    placeholder="Calle, número, colonia, ciudad"
                  ></textarea>
                </div>

                <div className="col-md-12 mb-3">
                  <label htmlFor="servicio" className="form-label">
                    <i className="bi bi-card-checklist me-2"></i>
                    Servicio Deseado *
                  </label>
                  <select
                    className="form-select"
                    id="servicio"
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="exterior">Lavado Exterior Ecológico - $150</option>
                    <option value="interior">Limpieza Interior Profunda - $200</option>
                    <option value="premium">Paquete Premium - $400</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="fecha" className="form-label">
                    <i className="bi bi-calendar-fill me-2"></i>
                    Fecha Preferida *
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    id="fecha"
                    name="fecha"
                    value={formData.fecha}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="horario" className="form-label">
                    <i className="bi bi-clock-fill me-2"></i>
                    Horario Preferido *
                  </label>
                  <select
                    className="form-select"
                    id="horario"
                    name="horario"
                    value={formData.horario}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona un horario</option>
                    <option value="9-11">9:00 AM - 11:00 AM</option>
                    <option value="11-13">11:00 AM - 1:00 PM</option>
                    <option value="13-15">1:00 PM - 3:00 PM</option>
                    <option value="15-17">3:00 PM - 5:00 PM</option>
                    <option value="17-19">5:00 PM - 7:00 PM</option>
                  </select>
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-submit">
                    <i className="bi bi-send-fill me-2"></i>
                    Enviar Solicitud
                  </button>
                  <button type="button" className="btn btn-whatsapp" onClick={handleWhatsApp}>
                    <i className="bi bi-whatsapp"></i>
                    Agendar por WhatsApp
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="col-lg-8 mt-4">
            <div className="contact-info text-center">
              <div className="row">
                <div className="col-md-4">
                  <div className="contact-info-item justify-content-center">
                    <i className="bi bi-telephone-fill"></i>
                    <span>55 1234 5678</span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="contact-info-item justify-content-center">
                    <i className="bi bi-envelope-fill"></i>
                    <span>info@ecowash.com</span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="contact-info-item justify-content-center">
                    <i className="bi bi-clock-fill"></i>
                    <span>Lun - Sáb: 9AM - 7PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
