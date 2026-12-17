import {useForm} from 'react-hook-form'
import services from '../Services/Service.js'
import { useContext } from 'react';
import context from '../Context/Context.jsx'
function ContactForm() {
  const {register,handleSubmit,reset,formState:{errors}}= useForm();
  
  const theme=useContext(context);

  const onSubmit=async(data)=>{
        try {
          await services.sendData("query",data);
          reset();
          alert(`${data.name}, Thank you for filling the form. we will reach out to you soon`);
        } catch (error) {
          console.error("Failed to submit contact form:", error);
          alert("Unable to submit your message. Please try again.");
        }
  }

  return (
    <>
       <form onSubmit={handleSubmit(onSubmit)}>
          <div className="d-flex flex-column mb-4">
             <label htmlFor="name" className={theme.isDarkMode ? "text-light" : "text-dark"}>Enter your Name</label>
             <input className='p-2 rounded'  id="name" type="text" {...register("name", {required: "This field is mandatory",pattern: {
                  value: /^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
                  message: "Name should contain only letters and spaces",
                }})} />
              {errors.name ? (
              <p className="text-danger">{errors.name.message}</p>
            ) : (
              ""
            )}
          </div>
          <div className="d-flex flex-column mb-4">
             <label htmlFor="email"  className={theme.isDarkMode ? "text-light" : "text-dark"}>Enter your Email</label>
             <input className='p-2 rounded'  id="email" type="text" {...register("email", {required: "This field is mandatory",pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address",
             }})} />
             {errors.email ? (
              <p className="text-danger">{errors.email.message}</p>
            ) : (
              ""
            )}
          </div>
          <div className="d-flex flex-column mb-4">
             <label htmlFor="query"  className={theme.isDarkMode ? "text-light" : "text-dark"}>Enter your Query:</label>
             <textarea className=' p-1 rounded' id="query" {...register("query", {required: "This field is mandatory"})} />
             {errors.query ? (
              <p className="text-danger">{errors.query.message}</p>
            ) : (
              ""
            )}
          </div>

          <button type="submit" className="btn btn-primary">Submit</button>
       </form>
    </>
  )
}

export default ContactForm
