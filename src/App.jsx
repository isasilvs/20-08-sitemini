
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home'
import Contato from './pages/contato'
import Header from "./components/Header/Header";

export default function App(){
  return(
    <>
    <Header/>

  <Router>
    
    <div>
      <Link to="/">Home</Link>
      <Link to="/contato">Contato</Link>
    </div>

   
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/contato" element={<Contato/>} />
    </Routes>
  </Router>
    
    
    </>
  );
}