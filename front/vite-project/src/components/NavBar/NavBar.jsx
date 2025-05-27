import styles from "./Navbar.module.css";
import Logoheader from "../../assets/Logoheader.png";

const NavBar = () => {
  return (
    <>
      <div className={styles.navbardiv}>
        <img className={styles.logo} src={Logoheader} />
        <nav className={styles.navbar}>
          <ul>
            <li className={styles.navbaril}>
              {" "}
              <a href="#">Home</a>{" "}
            </li>
            <li className={styles.navbaril}>
              {" "}
              <a href="#">¿Qué es el coaching?</a>{" "}
            </li>
            <li className={styles.navbaril}>
              {" "}
              <a href="#">Agenda tus citas</a>{" "}
            </li>
            <li className={styles.navbaril}>
              {" "}
              <a href="#">Contacto</a>{" "}
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default NavBar;
