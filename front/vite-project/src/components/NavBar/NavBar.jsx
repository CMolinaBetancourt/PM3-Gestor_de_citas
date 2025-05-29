import styles from "./Navbar.module.css";
import Logoheader from "../../assets/Logoheader.png";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const NavBar = ({setUser, setDataFromBack}) => {
const navigate = useNavigate()

const handleLogout = () => {
     Swal.fire({
    title: '¿Estás seguro?',
    text: "¿Realmente quieres cerrar tu sesión?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sí, cerrar sesión',
    cancelButtonText: 'No, quedarme'
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("user"); 
      localStorage.removeItem("appointments"); 


      Swal.fire(
        '¡Sesión cerrada!',
        'Has cerrado tu sesión exitosamente.',
        'success'
      );
      setUser(false)
      setDataFromBack(false)
      navigate("/login"); // Redirige después de cerrar sesión
    }
  });
};

    

  return (
    <>
      <div className={styles.navbardiv}>
        <img className={styles.logo} src={Logoheader} alt="Logo" />
        <nav className={styles.navbar}>
          <ul>
            <li className={styles.navbaril}>
              <Link
                to="/"
                className={`${styles.navbarilA} ${location.pathname === '/' ? styles.active : ''}`}
              >
                Home
              </Link>
            </li>

            <li className={styles.navbaril}>
              <Link
                to="/misturnos"
                className={`${styles.navbarilA} ${location.pathname === '/misturnos' ? styles.active : ''}`}
              >
                Mis citas
              </Link>
            </li>

            <li className={styles.navbaril}>
              <Link
                to="/schedule"
                className={`${styles.navbarilA} ${location.pathname === '/schedule' ? styles.active : ''}`}
              >
                Agendar cita
              </Link>
            </li>

           <li className={styles.navbaril}>
              <span
                className={styles.navbarilA} // Aplica los estilos base y de hover
                onClick={handleLogout}
                style={{ cursor: 'pointer' }} // Añade un cursor de puntero para indicar que es clickeable
                
              >
                Logout
              </span>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default NavBar;