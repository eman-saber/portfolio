import React from 'react'
import { NavLink } from 'react-router-dom'
import'./Navbar.css';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg">
  <div className="container">
    <NavLink to={'/'} className="navbar-brand" >Abdallah.</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav m-auto mb-2 mb-lg-0">
        <li className="nav-item mx-3">
          <NavLink to={'/'} className="nav-link" aria-current="page">Home</NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink to={'/aboutMe'} className="nav-link">About</NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink to={'/skills'} className="nav-link">Skills</NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink to={'/projects'} className="nav-link">
          Projects</NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink to={'/experience'} className="nav-link">
          Experience</NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink to={'/contact'} className="nav-link">Contact</NavLink>
        </li>
      </ul>
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.5 }}
>
  <div className='container text-center mt-4'>
    <div className="d-flex flex-wrap justify-content-center gap-3">
    <a href="https://linkedin.com/in/abdallah-feshar" target="_blank" rel="noreferrer">
     <i className="fa-brands fa-linkedin fa-fade fa-xl iconLink"></i>
    </a>
    <a href="https://github.com/AbdallahFeshar" target="_blank" rel="noreferrer">
     <i className="fa-brands fa-github fa-fade fa-xl iconLink"></i>
    </a>
    <a href="mailto:abdallafishoo653@gmail.com" target="_blank" rel="noreferrer">
     <i className="fa-solid fa-envelope fa-fade fa-xl iconLink"></i>
    </a>
    </div>
  </div>
</motion.div>
      </ul>
    </div>
  </div>
</nav>
    </>
  )
}
