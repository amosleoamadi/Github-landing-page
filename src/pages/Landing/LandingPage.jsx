import React from 'react'
import './LandingPageStyle.css'
import Header from '../../components/Header'
import Button from '../../components/Button'
import video1 from '../../assets/video-vid.mp4'
import TheAbout from '../../components/theAbout.jsx'
import Section from '../../components/SubSec.jsx'
import FollowUpPage from '../../components/FollowUp.jsx'
import NextPage from '../../components/NextUp.jsx'
import SubSection from '../../components/SubFollow.jsx'
import Paste from '../../components/Paste.jsx'
import HomePage from '../../components/HomePage.jsx'
import Follow from '../../components/PageFollowUp.jsx'
import DownPart from '../../components/DownPart.jsx'
import Footer from '../../components/footer.jsx'

const LandingPage = () => {
  return (
    <div className="main-container">
      <Header />
      <div className="theIntro">
        <article className='wrapper'>  
          <h1>Build and ship software on a single, collaborative platform</h1>
          <p>Join the world's most widely adopted AI-powered developer platform.</p>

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
      <div className="github-video"> 
        <div className="iframe-content">
          <video 
          src={video1} 
          autoPlay 
          muted 
          loop
          controls
          ></video>
        </div>
      </div> 
      <TheAbout /> 
      <Section />
      <FollowUpPage />
      <NextPage />
      <SubSection />
      <Paste />
      <HomePage />
      <Follow />
      <DownPart />
      <Footer />
    </div>
  )
}

export default LandingPage