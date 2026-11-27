import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Nevjegy from './components/Nevjegy.jsx'
import Kezsegek from './components/Kezsegek.jsx'

function App() {

    const nevjegy = {
      "nev":"Minta Máté",
      "osztaly":"13.C",
      "kor":`${new Date().getFullYear()-2008} éves`,
      "email":"mintaadam@gmail.com",
      "bemutatkozas":"valami"
    }
    const kezseg = {
          "kez": ["Kezseg1", "Kezseg2", "Kezseg3", "Kezseg4", "Kezseg5"]
    }
    
    return (
    <>
      <Header />
      <Nevjegy nev={nevjegy.nev} osztaly={nevjegy.osztaly} kor={nevjegy.kor} email={nevjegy.email} bemutatkozas={nevjegy.bemutatkozas}/>
      <Kezsegek kezseg = {kezseg}/>
      <Footer nev={nevjegy.nev}/>
    </>
  )
}

export default App
