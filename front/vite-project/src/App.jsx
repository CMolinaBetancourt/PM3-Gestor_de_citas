import "./App.css"
import Home from "./views/Home/Home"
import MisTurnos from "./views/MisTurnos/MisTurnos";
import NavBar from "./components/NavBar/NavBar";
import Footer from "./components/Footer/Footer";




function App() {

  return(
<>

<header>
  <NavBar/>
</header>
<main>
  {/* <Home/> */}
  <MisTurnos/>
</main>
<footer>
  <Footer/>
</footer>
    
    
    


    
</>
  )
  

  
}

export default App;
