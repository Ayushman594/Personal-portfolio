import Navbar from './Navbar.jsx'
import ContactForm from './ContactForm.jsx'
import { useState } from 'react';
import context from '../Context/Context.jsx'

const Contact = () => {
  const [isDarkMode, setIsDarkMode]=useState(true)
  return (
    <>
      <context.Provider value={{isDarkMode, setIsDarkMode}}>
      <Navbar/>
      </context.Provider>
      <section className={"contactpage"+ (isDarkMode ? " bg-dark text-light" : " bg-light text-dark")}>
         <h3 className={ isDarkMode ? "text-center text-info fs-3 pt-3" : "text-center text-primary fs-3 pt-3"}>Contact us</h3>
         <div className="d-flex  contact-details justify-content-around mt-5">
         <div className="contactform">
          <context.Provider value={{isDarkMode, setIsDarkMode}}>
           <ContactForm/>
           </context.Provider>
          
         </div>
         <div className="other-details">
         <p className={ isDarkMode ? "text-center text-light mt-3" : "text-center text-dark mt-3"}><strong>Mob no:</strong> +91 7758019102</p>
         <p className={ isDarkMode ? "text-center text-light" : "text-center text-dark"}><strong>Email address:</strong> ayushmanchoudhary43@gmail.com</p>
         <div className="d-flex justify-content-center gap-5">
            <a href="https://www.instagram.com/ayushmanchoudhary9"><div className="icon-div-width rounded-circle border border-light"><i className="bi bi-instagram"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-instagram" viewBox="0 0 16 16">
  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.495.205 1.076.338 1.926.378.748.034 1.2.048 3.08.048s2.332-.014 3.08-.048c.85-.04 1.431-.174 1.926-.378a3.9 3.9 0 0 0 1.417-.923 3.9 3.9 0 0 0 .923-1.417c.205-.495.338-1.076.378-1.926.034-.748.048-1.2.048-3.08s-.014-2.332-.048-3.08c-.04-.85-.174-1.431-.378-1.926a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.495-.205-1.076-.338-1.926-.378C10.566.01 10.114 0 8.234 0H8zm0 3.892a4.108 4.108 0 1 1 0 8.216 4.108 4.108 0 0 1 0-8.216zm0 6.784a2.676 2.676 0 1 0 0-5.352 2.676 2.676 0 0 0 0 5.352zm4.27-7.807a.96.96 0 1 1-1.92 0 .96.96 0 0 1 1.92 0z"/>
</svg></i></div></a>
            <a href="https://www.linkedin.com/in/ayushman-97b5892a3"><div className="rounded-circle icon-div-width border border-light"><i className="bi bi-linkedin"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
</svg></i></div></a>
            <a href="https://github.com/Ayushman594"><div className="rounded-circle icon-div-width border border-light"><i className="bi bi-github"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-github" viewBox="0 0 16 16">
  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
</svg></i></div></a>
         </div>
         </div>
         </div>
      </section>
    </>
  )
}

export default Contact
