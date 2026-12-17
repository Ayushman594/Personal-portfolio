import Navbar from "./Navbar.jsx"
import { useState } from 'react';
import context from '../Context/Context.jsx'

const Skills = () => {
  const [isDarkMode, setIsDarkMode]=useState(true)
  const mySkills=[{
    type:"Frontend",
    skills:["HTML","CSS","Bootstrap","JavaScript","React"]
  },{
    type:"Backend",
    skills:["Node JS","Express JS","Java","Springboot"]
  },{
    type:"Database",
    skills:["MySQL","Mongodb"]
  },{
    type:"Other Tools",
    skills:["git","github","VS Code"]
  },{
    type:"Soft Skills",
    skills:["Time Management","Adaptability","Problem Solving"]
  }];
  return (
    <>
      <context.Provider value={{isDarkMode, setIsDarkMode}}>
      <Navbar/>
      </context.Provider>
      <section className={"skillpage"+ (isDarkMode ? " bg-dark text-light" : " bg-light text-dark")}>
        <h3 className={ isDarkMode ? "text-center text-info fs-3 pt-3" : "text-center text-primary fs-3 pt-3"}>Skills</h3>
      <div className="skill-container d-flex flex-row justify-content-around mt-4">  
      {mySkills.map((data,index)=>{
        return (
          <>
           <div className="d-flex flex-column" key={index}>
             <h4 className={ isDarkMode ? "text-light" : "text-primary"}>{data.type}</h4>
             <ul className={"d-flex flex-column justify-content-around" + (isDarkMode ? " text-white" : " text-dark")}>
                {data.skills.map((skill,index)=><li key={index}>{skill}</li>)}
             </ul>
             </div>
          </>
        )
      })
    }
    </div>
      </section>
    </>
  )
}

export default Skills
