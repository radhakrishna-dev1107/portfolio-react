import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'
import Krishna_image from '../../assets/Krishna_image.jpg'

const About = () => {
    return (
        <div id='about' className="about">
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt="About Image" />
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={Krishna_image} alt="Profile Picture" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>
I'm a detail-oriented MERN Full Stack Developer with strong foundations in JavaScript, React, Node.js, Express, and MongoDB. I specialize in building responsive, API-driven web applications that are both performant and scalable - from crafting intuitive user interfaces to designing secure backend systems with seamless database integration. I take pride in writing clean, maintainable code and thrive in fast-paced environments where thoughtful engineering meets real-world impact.</p>
                        <p>Beyond the code, I bring a genuine problem-solving mindset and a hunger for continuous growth - always exploring new tools, patterns, and best practices to sharpen my craft and deliver solutions that truly matter.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"> <p>ReactJS</p><hr style={{width: "70%"}}/> </div>
                        <div className="about-skill"> <p>NodeJS</p><hr style={{width: "65%"}}/> </div>
                        <div className="about-skill"> <p>ExpressJS</p><hr style={{width: "60%"}}/> </div>
                        <div className="about-skill"> <p>MongoDB</p><hr style={{width: "60%"}}/> </div>
                        <div className="about-skill"> <p>JavaScript</p><hr style={{width: "65%"}}/> </div>                          
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>Fresher</h1>
                    <p>Ready to start</p>
                </div>
                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>Proejcts Completed</p>
                </div>
                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>Deplyments</p>
                </div>
            </div>
        </div>
    )
}

export default About