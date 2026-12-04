import { Routes, Route } from 'react-router-dom'
import Kezdolap from "../pages/Kezdolap.jsx"
import Rolunk from "../pages/Rolunk.jsx"
import Kapcsolat from "../pages/Kapcsolat.jsx"

export default function Tartalom() {
    
    return(
        <main>
            <h2>Tartalom</h2>
            <Routes>
                <Route path="/" element={<Kezdolap/>} />
                <Route path="/rolunk" element={<Rolunk/>} />
                <Route path="/kapcsolat" element={<Kapcsolat/>} />
            </Routes>
        </main>
    )
}