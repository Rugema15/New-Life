import React from 'react'
import'./Hero';
import'./Hero.css'
import hero from'./hero.png';
const Hero = () => {
  return (
    <div className='hero'>
     
        <img src={hero} alt=''/>
        <h1> <span>I,m Hirwa ruGema Izere,</span>frontend developer baser in Rwanda</h1>
        <p> I am a fronted developer from Musanze ,RWANDA with 3 years of experience in multiple companies   </p>
        <div className="hero-action">
            <div className="hero-connect">Connect Me</div>
            <div className="hero-resume">My resume</div>
        </div>
       
      
    </div>
  )
}

export default Hero
