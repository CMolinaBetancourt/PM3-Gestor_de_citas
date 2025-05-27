import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <>
     
      <footer className={styles.footerContainer}>
        <div className={styles.footerContent}>
          
          <div className={styles.footerSection}>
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

          
          <div className={styles.footerSection}>
            <h3>Servicios</h3>
            <ul>
              <li>
                <a href="/servicios/profesional">Coaching Profesional</a>
              </li>
              <li>
                <a href="/servicios/vida">Coaching de Vida</a>
              </li>
              <li>
                <a href="/servicios/ejecutivo">Coaching Ejecutivo</a>
              </li>
            </ul>
          </div>

    
          <div className={styles.footerSection}>
            <h3>Sígueme</h3>
            <ul>
              <li>
                <a
                  href="https://linkedin.com/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Linkedin
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com/yourchannel"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerDivider}></div>

        <div className={styles.footerBottom}>
          <p>© 2024 cathemolina. Todos los derechos reservados.</p>
        </div>
        
      </footer>
    </>
  );
};

export default Footer;