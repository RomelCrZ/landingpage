"use client"

import { useState } from "react"

function Footer() {
  const [showFullPrivacy, setShowFullPrivacy] = useState(false)

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="text-center mb-4">
              <h3 className="footer-logo">
                <i className="bi bi-droplet-fill me-2"></i>
                EcoWash
              </h3>
              <p className="footer-description">Lavado ecológico profesional a domicilio</p>
            </div>

            <div className="privacy-section">
              <h4 className="privacy-title">
                <i className="bi bi-shield-lock-fill"></i>
                Aviso de Privacidad
              </h4>

              <div className="privacy-content">
                <p className="privacy-text">
                  <strong>Romel Cruz Medina</strong>, titular de <strong>EcoWash</strong>, con domicilio en Av. Reforma
                  123, Col. Centro, Ciudad de México, C.P. 06000, es responsable del tratamiento de sus datos
                  personales.
                </p>

                <button
                  className="btn btn-link text-white p-0 mt-2 mb-3"
                  onClick={() => setShowFullPrivacy(!showFullPrivacy)}
                  style={{ textDecoration: "underline" }}
                >
                  {showFullPrivacy ? "Ver menos" : "Ver aviso completo"}
                  <i className={`bi bi-chevron-${showFullPrivacy ? "up" : "down"} ms-2`}></i>
                </button>

                {showFullPrivacy && (
                  <div className="privacy-full">
                    <div className="privacy-subsection">
                      <h5 className="privacy-subtitle">
                        <i className="bi bi-clipboard-data me-2"></i>
                        Datos Personales Recabados
                      </h5>
                      <p className="privacy-text">
                        Para la prestación de nuestros servicios, recabamos los siguientes datos personales:
                      </p>
                      <ul className="privacy-list">
                        <li>Nombre completo</li>
                        <li>Dirección de domicilio (para servicio a domicilio)</li>
                        <li>Número de teléfono</li>
                        <li>Correo electrónico (opcional)</li>
                        <li>Fecha y horario de servicio preferido</li>
                      </ul>
                    </div>

                    <div className="privacy-subsection">
                      <h5 className="privacy-subtitle">
                        <i className="bi bi-bullseye me-2"></i>
                        Finalidades del Tratamiento
                      </h5>
                      <p className="privacy-text">
                        <strong>Finalidades Principales:</strong>
                      </p>
                      <ul className="privacy-list">
                        <li>Agendar y coordinar el servicio de lavado a domicilio</li>
                        <li>Contactarlo para confirmar citas y proporcionar el servicio</li>
                        <li>Procesar pagos y emitir comprobantes</li>
                        <li>Cumplir con obligaciones legales y fiscales</li>
                      </ul>
                      <p className="privacy-text mt-3">
                        <strong>Finalidades Secundarias:</strong>
                      </p>
                      <ul className="privacy-list">
                        <li>Enviar promociones y ofertas especiales (puede negarse)</li>
                        <li>Realizar encuestas de satisfacción del servicio</li>
                        <li>Mejorar nuestros servicios mediante análisis estadístico</li>
                      </ul>
                    </div>

                    <div className="privacy-subsection">
                      <h5 className="privacy-subtitle">
                        <i className="bi bi-person-check me-2"></i>
                        Derechos ARCO
                      </h5>
                      <p className="privacy-text">
                        Usted tiene derecho a Acceder, Rectificar, Cancelar u Oponerse (derechos ARCO) al tratamiento de
                        sus datos personales. Para ejercer estos derechos, puede:
                      </p>
                      <ul className="privacy-list">
                        <li>
                          Enviar un correo a: <strong>privacidad@ecowash.com</strong>
                        </li>
                        <li>
                          Llamar al: <strong>55 1234 5678</strong>
                        </li>
                        <li>Presentar solicitud por escrito en nuestro domicilio</li>
                      </ul>
                      <p className="privacy-text mt-2">
                        Responderemos su solicitud en un plazo máximo de 20 días hábiles.
                      </p>
                    </div>

                    <div className="privacy-subsection">
                      <h5 className="privacy-subtitle">
                        <i className="bi bi-arrow-left-right me-2"></i>
                        Transferencia de Datos
                      </h5>
                      <p className="privacy-text">
                        Sus datos personales <strong>NO</strong> serán transferidos a terceros, salvo en los casos
                        estrictamente necesarios para cumplir con la prestación del servicio (ej: procesadores de pago)
                        o cuando sea requerido por autoridades competentes.
                      </p>
                    </div>

                    <div className="privacy-subsection">
                      <h5 className="privacy-subtitle">
                        <i className="bi bi-lock-fill me-2"></i>
                        Medidas de Seguridad
                      </h5>
                      <p className="privacy-text">
                        Implementamos medidas de seguridad físicas, técnicas y administrativas para proteger sus datos
                        personales contra daño, pérdida, alteración, destrucción o uso no autorizado. Sus datos se
                        eliminan automáticamente 30 días después de completado el servicio.
                      </p>
                    </div>

                    <div className="privacy-subsection">
                      <h5 className="privacy-subtitle">
                        <i className="bi bi-file-text me-2"></i>
                        Modificaciones al Aviso
                      </h5>
                      <p className="privacy-text">
                        Nos reservamos el derecho de modificar este aviso de privacidad. Las modificaciones estarán
                        disponibles en nuestro sitio web y se le notificarán por correo electrónico si proporcionó uno.
                      </p>
                    </div>
                  </div>
                )}

                <div className="privacy-justification mt-4">
                  <p className="privacy-text">
                    <small>
                      <i className="bi bi-info-circle me-2"></i>
                      <strong>¿Por qué este aviso de privacidad?</strong>
                    </small>
                  </p>
                  <p className="privacy-text">
                    <small>
                      Este aviso es necesario porque EcoWash recaba datos personales sensibles como su dirección de
                      domicilio (dato de ubicación) y datos de contacto para prestar el servicio de lavado a domicilio.
                      De acuerdo con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares
                      (LFPDPPP), tenemos la obligación legal de informarle sobre el tratamiento de sus datos, garantizar
                      su seguridad y confidencialidad, y respetar sus derechos ARCO. Este aviso cumple con los elementos
                      mínimos obligatorios establecidos en el artículo 16 de la LFPDPPP.
                    </small>
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
              <p className="mb-2">&copy; {new Date().getFullYear()} EcoWash. Todos los derechos reservados.</p>
              <p className="mb-0">
                <i className="bi bi-heart-fill text-danger me-1"></i>
                Hecho con amor por el planeta
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
