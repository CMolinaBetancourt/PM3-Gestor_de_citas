import "./App.modules.css";
import Home from "./views/Home/Home";
import MisTurnos from "./views/MisTurnos/MisTurnos";
import Register from "./views/Register/Register";
import NavBar from "./components/NavBar/NavBar";
import Login from "./views/Login/login";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import NotFound from "./components/NotFound/NotFound";
import Schedule from "./views/Schedule/Schedule";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNotFound, setNotFound] = useState(false);
  const [user, setUser] = useState(false);
  const [dataFromBack, setDataFromBack] = useState(false);

  useEffect(() => {
    const validRoutes = ["/", "/login", "/register", "/misturnos", "/schedule"];
    if (!validRoutes.includes(location.pathname)) setNotFound(true);
    else setNotFound(false);

    const userJSON = localStorage.getItem("user");
    const user = JSON.parse(userJSON);
    if (user) setUser(user.id);

    if (
      !user &&
      location.pathname !== "/login" &&
      location.pathname !== "/register"
    )
      navigate("/login");

    if (
      (user && location.pathname === "/login") ||
      (user && location.pathname === "/register")
    )
      navigate("/");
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
          {!isNotFound && (<header> <NavBar setUser={setUser} setDataFromBack={setDataFromBack} /> </header>
          )}

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/misTurnos"element={<MisTurnos userId={user} dataFromBack={{ dataFromBack, setDataFromBack }}/>}/>
              <Route path="/schedule" element={<Schedule setDataFromBack={setDataFromBack} />}/>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </>
      )}
    </>
  );
}

export default App;

