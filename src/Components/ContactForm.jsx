import {useForm} from 'react-hook-form'
import services from '../Services/Service.js'

function ContactForm() {
  const {register,handleSubmit,formState:{errors}}= useForm();

  const onSubmit=async(data)=>{
        
        const response= await services.sendData("query",data);
        alert(`${data.name}, Thank you for filling the form. we will reach out to you soon`);
        console.log(response);
  }

  return (
    <>
       <form onSubmit={handleSubmit(onSubmit)}>
          <div className="d-flex flex-column mb-2">
             <label htmlFor="name" className='text-light'>Enter your Name</label>
             <input className='p-2 rounded' id="name" type="text" {...register("name", {required: "This field is mandatory",pattern: {
                  value: /^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
                  message: "Name should contain only letters and spaces",
                }})} />
              {errors.name ? (
              <p className="text-danger">{errors.name.message}</p>
            ) : (
              ""
            )}
          </div>
          <div className="d-flex flex-column mb-2">
             <label htmlFor="email"  className='text-light'>Enter your Email</label>
             <input className='p-2 rounded' type="text" id="email" {...register("email", {required: "This field is mandatory",pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address",
             }})} />
             {errors.email ? (
              <p className="text-danger">{errors.email.message}</p>
            ) : (
              ""
            )}
          </div>
          <div className="d-flex flex-column mb-2">
             <label htmlFor="query"  className='text-light'>Enter your Query:</label>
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
