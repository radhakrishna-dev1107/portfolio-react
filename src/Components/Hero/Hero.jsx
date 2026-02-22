
import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import Krishna_image from '../../assets/Krishna_image.jpg'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={Krishna_image} alt="" />
        <h1><span>I'm Krishna,</span> MERN Stack Developer</h1>
        <p>I am a passionate MERN Full Stack Developer, crafting modern web experiences from Andhra Pradesh.</p>
        <div className="hero-action">
            <div className="hero-connect">
              <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
            <div className="hero-resume">My Resume</div>
        </div>
    </div>
  )
}

export default Hero