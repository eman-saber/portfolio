import React, { useRef } from 'react';
import './Contact.css';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_q4wpa8q',
        'template_7jes2if',
        form.current,
        'YWVwTwwUnCGadGf0R'
      )
      .then(
        () => {
          toast.success("Your message has been sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark"
          });
          form.current.reset(); 
        },
        (error) => {
          toast.error("Failed to send message ❌ Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark"
          });
        }
      );
  };

  return (
    <div className="contact-page">
      <ToastContainer />  
      <div className="contact-container">

        <motion.div 
            className="contact-form glass"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
        >
          <h2>Contact Me</h2>
          
          <form ref={form} onSubmit={sendEmail}>
            <input type="text" placeholder="Your Name" name='name' required />
            <input type="email" placeholder="Your Email" name='email' required />
            <input type="text" placeholder="Subject" name='title' />
            <textarea placeholder="Message" name='message' required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </motion.div>

                 <motion.div 
  className="contact-info glass"
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
>
  <h3>Contact Information</h3>

  <div className="info-card">
  <i className="fa-solid fa-envelope"></i>
  <div className="info-text">
    <strong style={{ color:'#1581BF' }}>Email</strong>
    <p>abdallafishoo653@gmail.com</p>
  </div>
</div>


  <div className="info-card">
    <i className="fa-solid fa-phone"></i>
    <div className="info-text">
      <strong style={{ color:'#1581BF' }}>Phone</strong>
      <p>+20 1153792705</p>
    </div>
  </div>

  <div className="info-card">
    <i className="fa-solid fa-location-dot"></i>
    <div className="info-text">
      <strong style={{ color:'#1581BF' }}>Location</strong>
      <p>Cairo, Egypt</p>
    </div>
  </div>
</motion.div> 
      </div>
    </div>
  );
}




