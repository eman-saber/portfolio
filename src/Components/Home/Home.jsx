import React from 'react'
import './Home.css'
import Img from '../images/1766348913597.jpg'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
    <div className='home'>
      <div className='container'>
        <div className='row py-5'>
          
          {/* LEFT SIDE TEXT */}
          <motion.div 
            className='col-md-7 py-5'
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <h4 className='text-white pt-5'>Hello , I'm</h4>
            <h2 style={{color: '#1581BF'}}>Abdallah Feshar</h2>
            <h5 className='text-white'>FullStack Developer.</h5>
            <p className='text-light'>Building modern web solutions using frontend and backend technologies.</p>

            <Link to={'/projects'} className='btn projectBtn mt-3'>
              <i className="fa-solid fa-code px-1"></i> View Projects
            </Link>
            <Link to={'/contact'} className='btn mx-3 contactBtn mt-3'>
              <i className="fa-solid fa-envelope"></i> Contact Me
            </Link>
            <a
           href="/Abdallah Feshar.pdf"
           download 
          className="btn projectBtn mt-3">
          <i className="fa-solid fa-file-pdf me-2"></i> Download CV
          </a>
          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div 
            className='col-md-5'
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className='imageBorder mt-5'>
              <img src={Img} alt='abdalla' className='w-100 profileImage'/>
            </div>

          </motion.div>

        </div>
      </div>
    </div>
    </>
  )
}
