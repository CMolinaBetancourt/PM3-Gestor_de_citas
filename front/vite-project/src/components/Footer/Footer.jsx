
import './Footer.css'; 


const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Contacto Section */}
        <div className="footer-section">
          <h3>Contacto</h3>
          <ul>
            <li>
            
              <a href="mailto:info@coachpro.com">info@cathemolinacoach.com</a>
            </li>
            <li>
              
              <a href="tel:+525512345678">+52 55 1234 5678</a>
            </li>
            <li>
              
              <span>Canadá</span>
            </li>
          </ul>
        </div>

        {/* Servicios Section */}
        <div className="footer-section">
          <h3>Servicios</h3>
          <ul>
            <li><a href="/servicios/profesional">Coaching Profesional</a></li>
            <li><a href="/servicios/vida">Coaching de Vida</a></li>
            <li><a href="/servicios/ejecutivo">Coaching Ejecutivo</a></li>
          </ul>
        </div>

        {/* Sígueme Section */}
        <div className="footer-section">
          <h3>Sígueme</h3>
          <ul>
            <li>
             
              <a href="https://linkedin.com/yourprofile" target="_blank" rel="noopener noreferrer">Linkedin</a>
            </li>
            <li>
             
              <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
            <li>
             
              <a href="https://youtube.com/yourchannel" target="_blank" rel="noopener noreferrer">YouTube</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p>&copy; 2024 Cathemolina. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;