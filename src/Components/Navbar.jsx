import {Link} from 'react-router-dom' 
import {useContext} from 'react'
import ThemeContext from '../Context/Context.jsx'

const Navbar = () => {
   
   const theme = useContext(ThemeContext);

   return (
    <>
      <nav className={"navbar navbar-expand-lg " + (theme.isDarkMode ? "bg-dark" : "bg-danger")}>
  <div className="container-fluid ">
    <Link className="navbar-brand text-light" to="/">MyPortfolio</Link>
    <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon bg-light"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav gap-4">
        <li className="nav-item">
          <Link className="nav-link active text-light" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="/about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="/projects">Projects</Link>
        </li>
        <li className="nav-item">
            <Link className="nav-link text-light" to="/skills">Skills</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" to="/contact">Contact</Link>
        </li>
      { theme.isDarkMode ? (<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-toggle-off text-light mt-1" viewBox="0 0 16 16" onClick={()=>theme.setIsDarkMode(!theme.isDarkMode)}>
  <path d="M11 4a4 4 0 0 1 0 8H8a5 5 0 0 0 2-4 5 5 0 0 0-2-4zm-6 8a4 4 0 1 1 0-8 4 4 0 0 1 0 8M0 8a5 5 0 0 0 5 5h6a5 5 0 0 0 0-10H5a5 5 0 0 0-5 5"/>
</svg>):<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-toggle-on text-light mt-1" viewBox="0 0 16 16" onClick={()=>theme.setIsDarkMode(!theme.isDarkMode)}>
  <path d="M5 3a5 5 0 0 0 0 10h6a5 5 0 0 0 0-10zm6 9a4 4 0 1 1 0-8 4 4 0 0 1 0 8"/>
</svg>
}
      </ul>
    </div>
    </div>
  </nav>
    </>
  )
}
export default Navbar
