import Navbar from "./Navbar"
import ShopEaseimg from "../images/ShopEase project.png"
import Learnhubimg from "../images/Learnhub.png"
import SmartVoyageimg from "../images/smartvoyage homepage.png"
import JobConnectimg from "../images/JobConnect.png"
import { useState } from 'react';
import context from '../Context/Context.jsx'
const Projectspage = () => {

    const [isDarkMode, setIsDarkMode]=useState(true)
    
    let projectsdata=[{
        name:"ShopEase",
        description:"A simple e-commerce application built with HTML,CSS and JavaScript. It allows users to browse products, add them to the cart, and proceed to checkout.",
        technologies:["JavaScript","HTML","CSS","React","Bootstrap","Springboot","MySQL"],
        link:ShopEaseimg
    },{
        name:"LearnHub",
        description:"A learning management application developed using HTML,CSS and JavaScript. It provides a platform for students to access courses, submit assignments, and track their progress.",
        technologies:["JavaScript","HTML","CSS","React","Bootstrap"],
        link:Learnhubimg
    },{
        name:"Smart Voyage- Travel Booking Website",
        description:"A travel booking website developed using HTML, CSS and JavaScript. It allows users to search for flights, hotels, and rental cars, and make reservations.",
        technologies:["HTML","JavaScript","CSS","React","Bootstrap"],
        link:SmartVoyageimg
    },{
        name:"JobConnect- Job Portal",
        description:"A job portal application built with HTML, CSS and JavaScript,React js. It enables job seekers to search for job listings, submit applications",
        technologies:["HTML","JavaScript","CSS","React","Bootstrap"],
        link:JobConnectimg
    }]
  return (
    <>
     <context.Provider value={{isDarkMode, setIsDarkMode}}>
      <Navbar />
      </context.Provider>
      <section className={"projectspage"+ (isDarkMode ? " bg-dark text-light" : " bg-light text-dark")}>
        <h3 className={ isDarkMode ? "text-center text-info fs-3 pt-3" : "text-center text-primary fs-3 pt-3"}>Projects</h3>
        {projectsdata.map((project,index)=>{
            return (
                <div key={index} className="m-auto p-5">
                    <h4 className={ isDarkMode ? "text-warning" : "text-primary"}>{index + 1}. {project.name}</h4>
                    <p className="text-justify mt-3">{project.description}</p>
                    Technologies Used: 
                        <ul className="d-flex gap-3 mt-2 flex-column flex-wrap">
                            {project.technologies.map((tech,techIndex)=>{
                                return (
                                    <li key={techIndex}>{tech}</li>
                                )
                            })}
                        </ul>
                    <img src={project.link} alt={project.name} className="img-fluid mt-3" />
                </div>
            )
        })}
      </section>
    </>
  )
}

export default Projectspage
