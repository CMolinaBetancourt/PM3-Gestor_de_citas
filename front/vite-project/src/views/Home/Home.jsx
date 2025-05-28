import styles from "./Home.module.css"


const Home = () => {
    
  return (
    <>
      {/* Hero Section */}
      <div className={styles.divtitle}>
        <h1 className={styles.title}>
          Transforma tu Vida Personal y Profesional
        </h1>
        <h2 className={styles.subtitle}>
          Coaching personalizado para alcanzar tus metas y maximizar tu potencial
        </h2>
      </div>

      {/* Guide Section */}
      <div className={styles.divp}>
        <h3>Tu Guía hacia el Éxito</h3>
        <p>
          Con más de 10 años de experiencia en coaching profesional y de 
          vida, he ayudado a cientos de personas a descubrir su verdadero 
          potencial y alcanzar sus objetivos más ambiciosos. Mi enfoque combina técnicas probadas de coaching con un 
          entendimiento profundo de los desafíos profesionales modernos, 
          creando un camino personalizado hacia tu éxito.
        </p>
        
       
      </div>

      <div className={styles.servicesSection}>
        <h2 className={styles.servicesTitle}>
          Mis Servicios
        </h2>
        
        <div className={styles.servicesGrid}>
          
          <div className={styles.serviceCard}>
            <div className={styles.iconContainer}>
              <div className={styles.userIcon}>👤</div>
            </div>
            <h3 className={styles.serviceTitle}>
              Coaching Profesional
            </h3>
            <p className={styles.serviceDescription}>
              Desarrolla tu liderazgo, mejora tu comunicación y alcanza tus objetivos de carrera profesional con estrategias personalizadas.
            </p>
          </div>

          
          <div className={styles.serviceCard}>
            <div className={styles.iconContainer}>
              <div className={styles.targetIcon}>🎯</div>
            </div>
            <h3 className={styles.serviceTitle}>
              Coaching de Vida
            </h3>
            <p className={styles.serviceDescription}>
              Encuentra el equilibrio perfecto entre tu vida personal y profesional, definiendo prioridades que te lleven al éxito.
            </p>
          </div>

         
          <div className={styles.serviceCard}>
            <div className={styles.iconContainer}>
              <div className={styles.trendIcon}>📈</div>
            </div>
            <h3 className={styles.serviceTitle}>
              Coaching Ejecutivo
            </h3>
            <p className={styles.serviceDescription}>
              Potencia tu liderazgo ejecutivo, toma decisiones estratégicas efectivas y transforma la organización.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};



export default Home;