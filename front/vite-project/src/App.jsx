import "./App.modules.css";
import Home from "./views/Home/Home";
import MisTurnos from "./views/MisTurnos/MisTurnos";
import Register from "./views/Register/Register";
import NavBar from "./components/NavBar/NavBar";
import Login from "./views/Login/login";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import NotFound from "./components/NotFound/NotFound";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNotFound, setNotFound] = useState(true);
  const [user, setUser] = useState(false);

  useEffect(() => {
    const validRoutes = ["/", "/login", "/register", "/misturnos"];
    if (!validRoutes.includes(location.pathname)) setNotFound(true);
    else setNotFound(false);

    const userJSON = localStorage.getItem('user')
    const user = JSON.parse(userJSON)
    if (user) setUser(user.id)

    if (!user && location.pathname !== "/login" && location.pathname !== "/register") navigate("/login");

    if (user && location.pathname === "/login" || user && location.pathname === "/register") navigate("/")
  }, [location.pathname, user, navigate]);


  return (
    <>
      {!user ? (
        <main>
           
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      ) : (
        <>
          {!isNotFound && (
            <header>
              {/* <img src={Logoheader} alt="Logo de la aplicación" className={styles.logo} />  */}
              <NavBar setUser={setUser} />
            </header>
          )}

          <main>
            {/* <NavBar /> */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/misTurnos" element={<MisTurnos userId={user} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </>
      )}
    </>
  );
}

export default App;
