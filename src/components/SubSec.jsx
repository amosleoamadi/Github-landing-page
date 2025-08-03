import React from 'react'
import './SubStyle.css'
import Oneimg from '../assets/head.png'
import vid from '../assets/github-copilot-agent-mode.mp4'

const SubSec = () => {
  return (
    <div className='Sub_sec'>
      <article className='sec_wrapper'>
        <div className="theImg">
          <img src={Oneimg} alt="" />
          <h2>Accelerate performance</h2>
          <p>With GitHub Copilot embedded throughout the platform, you can simplify your toolchain, automate tasks, and improve the developer experience.</p>
        </div>
        <div className='theVid'>
          <div className="theVid_container">
            <video src={vid}
              autoPlay
              loop
              controls
            ></video>
          </div>  
        </div>
      </article>
    </div>
  )
}

export default SubSec