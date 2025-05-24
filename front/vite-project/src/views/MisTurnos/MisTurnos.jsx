
import { useState, useEffect } from "react";
import Styles from "./MisTurnos.module.css";
import Turno from "../../components/Turno/Turno.jsx";
import axios from "axios"

function MisTurnos() {
  const [turnos, setTurnos] = useState([]);


  useEffect(() => {
  axios.get('http://localhost:3000/appointments')
    .then(({ data }) => {
      setTurnos(data.data)
    })
    .catch((err) => {
      console.log(err)
    })
}, [])

  return (
    <div className={Styles.contenedor}>
      <div className={Styles.contenedorH1}>
        <h1> Mis Citas </h1>
      </div>

      <div className={Styles.containerTurns}>
        {turnos.length > 0 ? (
          turnos.map((turno) => (
            <Turno
              key={turno.id}
              id={turno.id}
              date={turno.date}
              time={turno.time}
              status={turno.status}
            />
          ))
        ) : (
          <h1> No hay turnos para mostrar </h1>
        )}
      </div>
    </div>
  );
}

export default MisTurnos;
