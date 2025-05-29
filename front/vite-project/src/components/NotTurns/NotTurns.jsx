
import { Link } from "react-router-dom";
import styles from "./NotTurns.module.css"; 

function NotTurns() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>No hay citas agendadas</h1> 
      <p className={styles.message}>Agenda tu cita! 📅</p> 
      <Link to="/schedule" className={styles.scheduleButton}> 
        Agendar Cita ✨
      </Link>
    </div>
  );
}

export default NotTurns;