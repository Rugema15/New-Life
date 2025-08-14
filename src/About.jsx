import React from 'react'
import'./About.css';
import e from './e.jpg'
const About = () => {
  return (
    <div className='about'>
        <div className="about-title">
            <h1>About me</h1><hr/>
            <img src={e} alt=''/>
            </div>
            <div className="about-sections">
                <div className="about-left">
                  
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>I am an  experienced frontend developer with over a decade of professional expertise in the field throughout my career,i have hand the privilege ofcollaborating prestigious organizations, contributing to their success and growth</p>
                        <p> MY passion for frontend development in not only  reflect in my extensive experience but also in  the enthusiam and dedication i bring to each project.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skills">
                            <p>HTML & CSS</p>
                        <hr style={{width:"50%"}}/></div>
                        <div className="about-skills">
                            <p>React js</p>
                        <hr style={{width:"60%"}}/></div>
                        <div className="about-skills">
                            <p>Javascript</p>
                       
                        <hr style={{width:"60%"}}/></div>
                        <div className="about-skills"><p>Next js</p>
                       <hr style={{width:"50%"}}/></div>
                    </div>
                </div>
                </div>
                <div className="about-achievements">
                    <div className="about-achievement">
                        <h1>10+</h1>
                        <p>YEARS OF EXPERIENCE</p>
                    </div>
                    <hr/>
                    <div className="about-achievement">
                        <h1>90+</h1>
                        <p>PROJECTS COMPLETED</p>
                    </div>
                    <hr/>
                    <div className="about-achievement">
                        <h1>15+</h1>
                        <p>HAPPY CLIENTS</p>
                    </div>
                   
                
            </div>

      
    </div>
  )
}

export default About
