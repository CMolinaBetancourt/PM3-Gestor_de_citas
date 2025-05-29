import { useFormik } from "formik";
import styles from "./Schedule.module.css";
import Swal from "sweetalert2";
import axios from "axios";
import scheduleValidate from "../../helpers/scheduleValidate";

export default function Schedule({setDataFromBack}) {
  const formik = useFormik({
    initialValues: {
      date: "",
      time: "",
    },
    initialErrors: {
      date: "El día es requerido ",
      time: "La hora es requerida",
    },
    validate: scheduleValidate,
    onSubmit: (values, { resetForm }) => {
      const userJSON = localStorage.getItem("user");
      const user = JSON.parse(userJSON);
      const scheduleInput = {
        ...values,
        userId: user.id,
      };

      axios.post("http://localhost:3000/appointments/schedule", scheduleInput)
        .then((res) => {
          if (res.status === 201) {
            Swal.fire({
              icon: "success",
              title: "¡Cita agendada! 🎉",
              text: `Tu cita ha sido programada para el ${values.date} a las ${values.time} hs.`,
            });
            resetForm();
          }
          setDataFromBack(false)
        })
        .catch((err) => {
          let errorMessage = "Ocurrió un error al agendar la cita. Inténtalo de nuevo.";
          if (err.response && err.response.data && err.response.data.error) {
            errorMessage = err.response.data.error;
          } else if (err.message) {
            errorMessage = err.message;
          }
          Swal.fire({
            icon: "error",
            title: "¡Error!",
            text: errorMessage,
          });
        });
    },
  });

  const generateTimeOptions = () => {
    const times = [];
    for (let i = 9; i <= 17; i++) {
      const hour = i < 10 ? `0${i}` : `${i}`;
      times.push(`${hour}:00`);
    }
    return times;
  };

  const todayDate = new Date().toISOString().split("T")[0];

  return (
    <form className={styles.formContainer} onSubmit={formik.handleSubmit}>
      <div className={styles.headerContainer}></div>
      <h2 className={styles.formTitle}>Agendar Nueva Cita</h2>

      <div className={styles.formGroup}>
        <label className={styles.formLabel} htmlFor="date">Fecha:</label>
        <input
          className={styles.formInput}
          type="date"
          id="date"
          name="date"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.date}
          min={todayDate}
        />
        {formik.errors.date && formik.touched.date ? (
          <label className={styles.errorLabel}>{formik.errors.date}</label>
        ) : null}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel} htmlFor="time">Hora:</label>
        <select
          className={styles.formInput}
          id="time"
          name="time"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.time}
        >
          <option value="">Selecciona una hora</option>
          {generateTimeOptions().map((timeOption) => (
            <option key={timeOption} value={timeOption}>
              {timeOption}
            </option>
          ))}
        </select>
        {formik.errors.time && formik.touched.time ? (
          <label className={styles.errorLabel}>{formik.errors.time}</label>
        ) : null}
      </div>

      <button
        className={styles.formButton}
        type="submit"
        disabled={
          !formik.isValid ||
          !formik.values.date ||
          !formik.values.time
        }
      >
        Agendar Cita
      </button>
    </form>
  );
}