import Nav from './Navbar.jsx'
import photo from '../images/photo.JPG'
import { TypeAnimation } from 'react-type-animation';
import context from '../Context/Context.jsx'
import { useState } from 'react';

const Homepage = () => {
  const [isDarkMode, setIsDarkMode]=useState(true)

  return (
    <>
    <context.Provider value={{isDarkMode, setIsDarkMode}}>
      <Nav />
    </context.Provider>
      <section className={"homepage " + (isDarkMode ? "bg-dark" : "bg-light") + " pt-5 d-flex justify-content-center align-items-center gap-5"}>
       <div className="img-container ps-5">
        <img src={photo} className="rounded-circle" alt="myphoto" loading='lazy'/>
       </div>
       <div className="intro">
         <h2 className={isDarkMode ? "text-light" : "text-dark"}>Hi, My Name is Ayushman Choudhary</h2>
         <TypeAnimation
           key={isDarkMode ? "dark" : "light"}
           sequence={[
             "I am an aspiring web developer",
             1000,
             "",
             500
           ]}
           wrapper="p"
           cursor={true}
           repeat={Infinity}
           className={isDarkMode ? "fs-5 text-light" : "fs-5 text-dark"}
           deletionSpeed={{ type: 'keyStrokeDelayInMs', value: 100 }}
         />
         <a href="/files/Ayushman_Choudhary_Resume.pdf" download><button className="btn btn-success">Download Resume</button></a>
       </div>
      </section>
    </>
  )
}

export default Homepage