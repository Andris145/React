import { NavLink } from 'react-router-dom'

export default function Menu() {
    
    return(
        <nav className="navbar navbar-expand-md santa-navbar shadow-sm rounded-3 px-3">
            <NavLink to="/" className="navbar-brand d-flex align-items-center gap-2 text-white fw-bold">
                <img src="/santa-claus.png" alt="santa-claus" className="santa-logo" />
                SANTA'S WISHLIST
            </NavLink>

            <ul className='navbar-nav ms-auto flex-row align-items-center gap-3'>

                <li className='nav-item'>
                    <NavLink to="/wishlist" className="nav-link santa-link" >
                        My List
                    </NavLink>
                </li>

                <li className='nav-item'>
                     <NavLink to="/gift-ideas" className="nav-link santa-link">
                        Gift Ideas
                    </NavLink>
                </li>

                <li className='nav-item'>
                     <NavLink to="/settings" className="nav-link santa-link">
                        Settings
                    </NavLink>
                </li>

                <li className="nav-item d-flex align-items-center gap-2">
                    <span className="santa-avatar"><img src="/santa-claus.png" alt="santa-claus" /></span>
                    <span className="text-white fw-semibold small">HoHoHo</span>
                </li>

            </ul>
        </nav>


    )
}