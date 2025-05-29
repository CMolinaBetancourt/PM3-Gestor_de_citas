import { useState, useEffect } from "react";
import Styles from "./MisTurnos.module.css";
import Turno from "../../components/Turno/Turno.jsx";
import axios from "axios";
import NotTurns from "../../components/NotTurns/NotTurns.jsx"

function MisTurnos({ userId, dataFromBack,  }) {
  const [turnos, setTurnos] = useState([]);
  

  useEffect(() => {
    if (!dataFromBack.dataFromBack) {
      axios
        .get(`http://localhost:3000/users/${userId}`)
        .then(({ data }) => {
          localStorage.setItem(
            "appointments",
            JSON.stringify(data.data.appointments)
          );
          setTurnos(JSON.parse(localStorage.getItem("appointments")));
          dataFromBack.setDataFromBack(true)
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      setTurnos(JSON.parse(localStorage.getItem("appointments")));
    }
  }, [userId]);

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
              setDataFromBack={dataFromBack.setDataFromBack}
              turnos = {{turnos, setTurnos}}
            />
          ))
        ) : (
           <NotTurns/>
        )}
      </div>
    </div>
  );
}

export default MisTurnos;
