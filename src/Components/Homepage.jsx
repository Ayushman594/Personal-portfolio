import Nav from './Navbar.jsx'
import photo from '../images/photo.JPG'
import { TypeAnimation } from 'react-type-animation';

const Homepage = () => {
  return (
    <>
      <Nav />
      <section className="homepage bg-dark pt-5 d-flex justify-content-center align-items-center gap-5">
       <div className="img-container ps-5">
        <img src={photo} className="rounded-circle" alt="myphoto" loading='lazy'/>
       </div>
       <div className="intro">
         <h2 className="text-light">Hi, My Name is Ayushman Choudhary</h2>
         <TypeAnimation
           sequence={[
             "I am an aspiring web developer",
             1000,
             "",
             500
           ]}
           wrapper="p"
           cursor={true}
           repeat={Infinity}
           className="fs-5 text-light"
           deletionSpeed={{ type: 'keyStrokeDelayInMs', value: 100 }}
         />
         <a href="/files/Ayushman_Choudhary_Resume.pdf" download><button className="btn btn-success">Download Resume</button></a>
       </div>
      </section>
    </>
  )
}

export default Homepage