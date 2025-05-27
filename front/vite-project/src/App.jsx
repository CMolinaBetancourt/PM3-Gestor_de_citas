import "./App.css";
import Home from "./views/Home/Home";
import MisTurnos from "./views/MisTurnos/MisTurnos";
import Register from "./views/Register/Register";
import NavBar from "./components/NavBar/NavBar";
import Footer from "./components/Footer/Footer";
import Login from "./views/Login/login";

function App() {
  return (
    <>
      <header>
        <NavBar />
      </header>

      <main>
        <Home />
        <Register />
        <Login/>
        <MisTurnos />
        
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
