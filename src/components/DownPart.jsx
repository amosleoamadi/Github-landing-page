import React from 'react'
import './DownPart.css'
import Button from './Button'
import image2 from '../assets/bird.png'

const DownPart = () => {
  return (
    <div className='Part_foot'>
        <img src={image2} alt="" />
      <article className='wrapper'>  
                <h1>Millions of developers and businesses call GitHub home</h1>
                <p>Whether you’re scaling your development process or just learning how to code, GitHub is where you belong. Join the world’s most widely adopted AI-powered developer platform to build the technologies that redefine what’s possible.</p>
      
                <div className='github-inputArea'>
                  <div className='input-area-btn'>
                    <input type="text" placeholder='Enter your Email'/>
                    <Button className="Github_signup" text="Sign up for GitHub"/>
                  </div>
                  <div>
                    <Button className="Github_copilot" text="Try GitHub Copilot"/>
                  </div>  
                </div>
        </article>   
    </div>
  )
}

export default DownPart