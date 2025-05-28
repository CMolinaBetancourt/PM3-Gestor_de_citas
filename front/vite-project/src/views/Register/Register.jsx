import React, { useState } from "react";
import { useFormik } from "formik";
import styles from "./Register.module.css";
import registerValidate from "../../helpers/registerValidate";
import axios from "axios"
import Swal from "sweetalert2"
import { Link } from "react-router-dom"; 
import Logoheader from "../../assets/Logoheader.png";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      birthdate: "",
      nDni: "",
      username: "",
      password: "",
    },
    initialErrors:{
      name: "El nombre completo es requerido",
      email: "El email es requerido",
      birthdate: "La fecha de nacimiento es requerida",
      nDni: "El número de identificación es requerido",
      username: "El usuario es requerido",
      password: "La contraseña es requerida"
    },
    validate: registerValidate,
    onSubmit: (values) => {
      axios.post("http://localhost:3000/users/register", values)
        .then ((res) => {
          if(res.status === 201){
            Swal.fire({
              icon:"success",
              title: "Usuario registrado con éxito"
            })
          }
        })
        .catch((err) => {
            if (err.response.data.error.includes('email')) {
              Swal.fire({
                icon: "error",
                title: "Ya existe un usuario con el mail: ${formik.values.email}"
              })
            } else if (err.response.data.error.includes('username')) {
              Swal.fire({
                icon: "error",
                title: "Ya existe un usuario con el username: ${formik.values.username}"
              })
            } else if (err.response.data.error.includes('nDni')) {
              Swal.fire({
                icon: "error",
                title: "Ya existe un usuario con el DNI: ${formik.values.nDni}"
              })
            }
          })
       }
          })   

  const today = new Date().toISOString().split("T")[0]; // Get today's date in YYYY-MM-DD format for max attribute

  return (
    <form className={styles.formContainer} onSubmit={formik.handleSubmit}>
    <div className={styles.headerContainer}><img className={styles.logo} src={Logoheader} alt="Logo" /></div>
      <h2 className={styles.formTitle}>Formulario De Registro</h2>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Nombre:</label>
        <input
          className={styles.formInput}
          type="text"
          name="name"
          placeholder="Tu nombre"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
        />
        {formik.errors.name && formik.errors.name ? (
          <label className={styles.errorLabel}>{formik.errors.name}</label>
        ) : null}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Email:</label>
        <input
          className={styles.formInput}
          type="text"
          name="email"
          placeholder="mail@mail.com"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.errors.email && formik.errors.email ? (
          <label className={styles.errorLabel}>{formik.errors.email}</label>
        ) : null}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Fecha de nacimiento:</label>
        <input
          className={styles.formInput}
          type="date"
          name="birthdate"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.birthdate}
          max={today} // Restrict future dates
        />
        {formik.errors.birthdate && formik.errors.birthdate ? (
          <label className={styles.errorLabel}>{formik.errors.birthdate}</label>
        ) : null}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>nDni:</label>
        <input
          className={styles.formInput}
          type="text"
          name="nDni"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.nDni}
        />
        {formik.errors.nDni && formik.errors.nDni ? (
          <label className={styles.errorLabel}>{formik.errors.nDni}</label>
        ) : null}
      </div>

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
        {formik.errors.username && formik.errors.username ? (
          <label className={styles.errorLabel}>{formik.errors.username}</label>
        ) : null}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Password:</label>
        <div className={styles.passwordInputContainer}> {/* Container for input and toggle */}
          <input
            className={styles.formInput}
            type={showPassword ? "text" : "password"} // Toggle input type
            name="password"
            placeholder="••••••"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          <button
            type="button" // Important: type="button" to prevent form submission
            className={styles.passwordToggle}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"} {/* Eye icon toggle */}
          </button>
        </div>
        {formik.errors.password && formik.errors.password ? (
          <label className={styles.errorLabel}>{formik.errors.password}</label>
        ) : null}
      </div>

      <button
        className={styles.formButton}
        type="submit"
        disabled={
          Object.keys(formik.errors).length > 0 ||
          !formik.values.name ||
          !formik.values.email ||
          !formik.values.birthdate ||
          !formik.values.nDni ||
          !formik.values.username ||
          !formik.values.password
        }
      >
        Submit
      </button>
       <br /> 
      <label className={styles.labelink}>
        Ya tienes una cuenta? <Link to="/login">Inicia sesión!</Link>
      </label>
    </form>
    
  );
  
}