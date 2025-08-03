import React from 'react'
import './TheAboutStyle.css'
import Button from "./Button.jsx"
import img21 from '../assets/Mercedes-Benz-logo.wine.svg'
import img12 from '../assets/ford.png'
import philips from '../assets/philips-logo.png'
import sportify from '../assets/spotify-icon.jpg'
import duolingo from '../assets/duolingo-black.svg'
import plane from '../assets/plane.png'


const TheAbout = () => {
  return (
    <div className='main-content-info'>
      <article className='container-Wrapper'>
        <div className="theBtn-area">
          <div className="btn_holder">
            <Button className="Code code-btn" text="Code"/> 
            <Button className="Code" text="Plan"/> 
            <Button className="Code" text="Colaborate"/> 
            <Button className="Code" text="Automate"/> 
            <Button className="Code" text="Secure"/> 
          </div>
        </div>
        <p>Code quickly and more securely with GitHub Copilot embedded throughout your workflows.</p>
      </article>
      <marquee behavior="scroll" direction="left" scrollamount="4">
        <img src={img21} alt="" />
        <img src={img12} alt="" />
        <img src={philips} alt="" />
        <img src={sportify} alt="" />
        <img src={duolingo} alt="" />
        <img src={plane} alt="" />
      </marquee>
    </div>
  )
}

export default TheAbout