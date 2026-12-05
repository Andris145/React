import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Menu from './layouts/Menu.jsx'
import Main from './layouts/Main.jsx'
import Wishlist from './layouts/Wishlist.jsx'
function App() {
 

  return (
    <>
      <Menu/>
      <Routes>
        <Route path='/' element ={<Main/>}></Route>
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </>
  )
}

export default App
