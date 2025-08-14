import React from 'react'
import'./Mywork.css';

import BB from'./BB.jpg';
import mobile from'./mobile.jpg';
import web from'./web.png';
import DD from'./DD.jpg';
const Mywork = () => {

  return (
    <div className='mywork'>
<div className="mywork-title">
    <h1>My latest work</h1>
    </div>  
    <div className="mywork-container">
        
                <div className='worksImgs'>
                    <img src={BB} alt="worksImg" className="worksImg" />
                    <img src={mobile} alt="worksImg" className="worksImg" />
                </div>
                <div className='worksImgs worksImgsRow2'>
                    <img src={web} alt="worksImg" className="worksImg" />
                    <img src={DD} alt="worksImg" className="worksImg" />
                </div>
                
                
                <div className='worksImgs worksImgsRow2'>
                    <img src={web} alt="worksImg" className="worksImg" />
                    <img src={DD} alt="worksImg" className="worksImg" />
                </div>
              
        </div>  
       <div className="mywork-showmore">
        <p>Show More</p>
       </div>
    </div>
  )
}

export default Mywork
