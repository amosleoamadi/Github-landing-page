import React from 'react'
import './PageFollowStyle.css'
import image2 from '../assets/accordion.webp'

const PageFollowUp = () => {
  return (
    <div className='thenext'>
         <article className='next_wrapper'>
            <div className='workflow'>
              <div className="workflow-container">
                <h2>Keep track of your tasks</h2>
                <p>Create issues and manage projects with tools that adapt to your code.</p>
                <a href="#">Explore GitHub Issues →</a>
      
                <div className="workflow-section">
                  <div className="workflow-item">
                    <span>Share ideas and ask questions</span>
                    <span className="plus">+</span>
                  </div>
                  <div className="workflow-item">
                    <span>Review code changes together</span>
                    <span className="plus">+</span>
                  </div>
                  <div className="workflow-item">
                    <span>Fund open source projects</span>
                    <span className="plus">+</span>
                  </div>
                </div>
              </div>
      
              <div className='flow-work'>
                <img src={image2} alt="" />
              </div>
            </div>
           </article>
    </div>
  )
}

export default PageFollowUp