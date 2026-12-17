import Navbar from "./Navbar.jsx"
import { useState } from 'react';
import context from '../Context/Context.jsx'

const Aboutpage = () => {

  const [isDarkMode, setIsDarkMode]=useState(true)

  return (
    <>
     <context.Provider value={{isDarkMode, setIsDarkMode}}>
      <Navbar />
      </context.Provider>
      <section className={"aboutpage"+ (isDarkMode ? " bg-dark text-light" : " bg-light text-dark")}>
        <div className="p-5 w-50 m-auto">
          <h3 className={ isDarkMode ? "text-center text-info fs-3" : "text-center text-primary fs-3"}>About Me</h3>
        <p className={isDarkMode ? "text-justify mt-3 text-light fs-5" : "text-justify mt-3 text-dark fs-5"}>Hi, I’m Ayushman Choudhary, a Computer Technology graduate from Priyadarshini College of Engineering.
I’m passionate about frontend development and have been actively building projects using HTML, CSS, JavaScript, and React.

I’ve developed applications like a to-do list and a quiz app where I focused on DOM manipulation, user interaction, and clean UI design. I’ve also built a portfolio using React to understand component-based architecture and state management.</p>

<p className={isDarkMode ? "text-justify mt-3 text-light fs-5" : "text-justify mt-3 text-dark fs-5"}>Currently, I’m strengthening both my problem-solving skills and communication skills to become industry-ready.

I’m looking for an opportunity where I can contribute as a frontend developer while continuing to grow and learn in a real-world environment.</p>
        </div>
      </section>
    </>
  )
}

export default Aboutpage
