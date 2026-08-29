import services from "../Services/Service";
import {useState,useEffect} from 'react';
import Navbar from "./Navbar";
function ViewResponses() {

    const [visitor,setVisitor]=useState([]);
   useEffect(()=>{
    const fetchData=async()=>{
        const response= await services.getData("ContactData");
        setVisitor(response);
    }
    fetchData();
   })
  return (
    <>
       <Navbar/>
       <section className="table-section">
          <table>
              <thead>
                  <tr>
                     <th>Name:</th>
                     <th>Email:</th>
                     <th>Query:</th>
                  </tr>
              </thead>

              <tbody>
                  {visitor.map((v)=>{
                      return (
                         <tr>
                             <td>{v.name}</td>
                             <td>{v.email}</td>
                             <td>{v.query}</td>
                         </tr>
                      )
                  })}
              </tbody>
          </table>
       </section>
    </>
  )
}

export default ViewResponses