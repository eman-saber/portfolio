import React from 'react'
import './About.css';
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className='about'>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className='text-center py-4'>About Me</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <div className='container w-50 cardAbout p-4 text-light'>
          <p className='text-center mb-3'>
            I’m a <span style={{color: "#1581BF"}}>Backend .NET Developer</span> who enjoys solving real-world problems
            and transforming ideas into reliable, scalable backend systems.
          </p>

          <p className='text-center mb-3'>
            I build secure and high-performance applications using <strong style={{color: "#1581BF"}}>ASP.NET Core, C#, Entity Framework, LINQ, and SQL Server</strong>.
          </p>

          <p className='text-center mb-3'>
            Skilled in developing RESTful APIs, working with <strong style={{color: "#1581BF"}}>microservices architecture</strong>, and implementing
            authentication & authorization using <strong style={{color: "#1581BF"}}>JWT and Identity</strong>.
          </p>

          <p className='text-center mb-0'>
            I deploy cloud solutions on <strong style={{color: "#1581BF"}}>Azure</strong>, optimize performance with <strong style={{color: "#1581BF"}}>Redis caching</strong>,
            and focus on writing maintainable, production-ready code.
          </p>
        </div>
      </motion.div>


      <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.5 }}
>
  <div className='container text-center mt-5'>
    <div className="d-flex flex-wrap justify-content-center gap-3">
    <a href="https://linkedin.com/in/abdallah-feshar" target="_blank" rel="noreferrer">
     <i className="fa-brands fa-linkedin fa-fade fa-2x"></i>
    </a>
    <a href="https://github.com/AbdallahFeshar" target="_blank" rel="noreferrer">
     <i className="fa-brands fa-github fa-fade fa-2x"></i>
    </a>
    <a href="mailto:abdallafishoo653@gmail.com" target="_blank" rel="noreferrer">
     <i className="fa-solid fa-envelope fa-fade fa-2x"></i>
    </a>
    </div>
  </div>
</motion.div>


    </div>
  )
}
