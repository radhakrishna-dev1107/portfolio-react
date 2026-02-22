import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import location_icon from '../../assets/location_icon.svg'


const Contact = () => {

    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "5dbb6d66-f544-4947-ac1c-5ad1f3838b15");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      alert(data.message);
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult("Error");
    }
    };


    return (
        <div id='contact' className="contact">
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="Theme Pattern Image" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me work on. You can contact anytime.</p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="Mail Icon Image" /> 
                            <p>radhakrishnanallagachu1107@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="Call Icon Image" />
                            <p>+91 80085 83432</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="Location Icon Image" />
                            <p>Eluru, AndhraPradesh</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} className="contact-right">
                    <label htmlFor="">Your Name</label>
                    <input type="text" placeholder="Enter Your Name" name="name" />
                    <label htmFor="">Your Email</label>
                    <input type="email" placeholder="Enter Your email" name="email" />
                    <label>Write Your Message</label>
                    <textarea name="message" rows="8" placeholder="Enter your message"></textarea> 
                    <button type='submit' className="contact-submit">Submit now</button>   
                    
                </form>
            </div>
        </div>
    )
}

export default Contact