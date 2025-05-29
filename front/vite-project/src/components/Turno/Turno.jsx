import Styles from "./Turno.module.css";
import axios from "axios";
import Swal from "sweetalert2";

export default function Turno({id,date,time,status,setDataFromBack,turnos}) {


  const handleCancel = () => {
    axios
      .put(`http://localhost:3000/appointments/cancel/${id}`)
      .then(() => {
        Swal.fire({
          icon: "warning",
          color: "red",
          title: "Cita cancelada correctamente",
        });
        setDataFromBack(false);
        const newTurnos = turnos.turnos.map((turno) => {
          if (turno.id === id) {
            turno.status = "cancelled";
            return turno;
          }
          return turno;
        });
        turnos.setTurnos(newTurnos)
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Error al cancelar la cita, intentelo nuevamente",
        });
      });
  };
  return (
    <div className={Styles.appointmentCard}>
      <div className={Styles.appointmentHeader}>
        <h3>Cita #{id}</h3>
        <span
          className={
            status === "active" ? Styles.statusActive : Styles.statusInactive
          }
        >
          {status}
        </span>
      </div>
      <div className={Styles.appointmentDetails}>
        <p>
          <strong>Fecha:</strong>
          <span>{date}</span>
        </p>
        <p>
          <strong>Hora:</strong>
          <span>{time}</span>
        </p>
      </div>
      <button
        className={`${Styles.cancelButton} ${
          status === "cancelled" ? Styles.disabled : ""
        }`}
        onClick={handleCancel}
        disabled={status === "cancelled"}
      >
        Cancelar cita
      </button>
    </div>
  );
}
