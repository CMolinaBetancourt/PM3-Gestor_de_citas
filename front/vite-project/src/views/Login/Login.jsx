import styles from "./Login.module.css";
import loginValidate from "../../helpers/loginValidate";
import axios from "axios";
import Swal from "sweetalert2";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom"; 
import Logoheader from "../../assets/Logoheader.png";

export default function Login() {

  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    initialErrors: {
      username: "El usuario es requerido ",
      password: "La contraseña es requerida",
    },
    validate: loginValidate,
    onSubmit: (values) => {
      axios
        .post("http://localhost:3000/users/login", values)
        .then((res) => {
          if (res.status === 200)
            localStorage.setItem("user", JSON.stringify(res.data.user));

          const user = localStorage.getItem("user");
        
          console.log(JSON.parse(user));

          {
            Swal.fire({
              icon: "success",
              title: "¡Genial! 🎉",
              text: "¡Bienvenido! Has iniciado sesión correctamente ✨",
            });
            navigate ("/")
          }
        })
        .catch((err) => {
          console.log(err);
          if (err.status === 400) {
            Swal.fire({
              icon: "error",
              title: `${err.response.data.error}`,
              text: "No te preocupes, ¡inténtalo de nuevo! 💪",
            });
          }
        });
    },
  });

  return (
    <div className={styles.loginContainer}>
       
      <div className={styles.loginCard}>
        <img className={styles.logo} src={Logoheader} alt="Logo" />
        <div className={styles.loginHeader}>
          <h2>Formulario De Login</h2>
        </div>

        <form onSubmit={formik.handleSubmit}>
        
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Username:</label>
            <input
              className={styles.formInput}
              type="text"
              name="username"
              placeholder="Tu nombre de usuario"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.username}
            />
            {formik.errors.username && (
              <span className={styles.error}>{formik.errors.username}</span>
            )}
          </div>

          
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Password:</label>
            <input
              className={styles.formInput}
              type="password"
              name="password"
              placeholder="●●●●●●"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
            {formik.errors.password && (
              <span className={styles.error}>{formik.errors.password}</span>
            )}
          </div>

       
          <button
            className={styles.submitButton}
            type="submit"
            disabled={
              Object.keys(formik.errors).length > 0 ||
              !formik.values.username ||
              !formik.values.password
            }
          >
            Submit
          </button>
        </form>

       
        <br />
        <label>
          Si aún no tienes una cuenta, <Link to="/register">Regístrate!</Link>
        </label>
      </div>
    </div>
  );
}