import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import style from "./Header.module.css"
import Contato from "../../pages/contato";
import Home from "../../pages/Home";

export default function Header() {
    return (
        <>

     

            <Router>

                <div className={style.links}>
                    <div className={style.logo}>MeuSite</div>
                    <Link to="/" >Home</Link>
                    <Link to="/contato">Contato</Link>
                  

                </div>


                <Routes>
                    <Route path="/" element={<Home/>} />
                    <Route path="/contato" element={<Contato/>} />
                </Routes>
            </Router>
        




        </>
    )
}