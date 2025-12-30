import React from 'react'
import './Skills.css';
import { motion } from 'framer-motion';
import ASPNETCore from '../images/250300p1323EDNmainDotNetCore2.webp';
import ASPNETMVC from '../images/images.jpg'
import CSharp from '../images/c-sharp.svg';
import Python from '../images/python.svg';
import CPlus from '../images/ISO_C++_Logo.svg.png';
import WebAPI from '../images/api.svg';
import LINQ from '../images/Echo_link-blue_icon_slanted.svg.png';
import HTML from '../images/html5_18891.webp';
import CSS from '../images/CSS3_logo.svg.png';
import JavaScript from '../images/Technology-JS.svg';
import EScript from '../images/Escript.png';
import TScript from '../images/TS.png';
import jQuery from '../images/jquery.svg';
import Bootstrap from '../images/bootstrap-wordmark.svg';
import Angular from '../images/angular-icon.svg';
import MongoDB from '../images/mongodb-icon-1.svg';
import MySQL from '../images/mysql-logo.svg';
import Git from '../images/git-icon-logo.svg';
import GitHub from '../images/Octicons-mark-github.svg';
import Docker from '../images/docker.svg';
import AWSCloud from '../images/AWS_Simple_Icons_AWS_Cloud.svg.png';
import EFCore from '../images/Entity Framework Core (EF Core).png';
import Dapper from '../images/Dapper.jpg';

const skills = [
  { icon: <img src={CSharp} alt='C#' className='skill-img' />, name: "C#" },
  { icon: <img src={Python} alt='Python' className='skill-img' />, name: "Python" },
  { icon: <img src={CPlus} alt='C/C++' className='skill-img'/>, name: "C/C++" },
  { icon: <img src={ASPNETCore} alt='ASP .NET Core' className='skill-img'/>, name: "ASP .Net Core" },
  { icon: <img src={ASPNETMVC} alt='ASP .NET MVC' className='skill-img'/>, name: "ASP .Net MVC" },
  { icon: <img src={WebAPI} alt='Web API' className='skill-img'/>, name: "Web API" },
  { icon: <img src={LINQ} alt='LINQ' className='skill-img'/>, name: "LINQ" },
  { icon: <img src={HTML} alt='HTML5' className='skill-img'/>, name: "HTML5" },
  { icon: <img src={CSS} alt='CSS3' className='skill-img'/>, name: "CSS3" },
  { icon: <img src={JavaScript} alt='JavaScript' className='skill-img'/>, name: "JavaScript" },
  { icon: <img src={EScript} alt='ECMAScript 6' className='skill-img'/>, name: "ECMAScript 6" },
  { icon: <img src={TScript} alt='TypeScript' className='skill-img'/>, name: "TypeScript" },
  { icon: <img src={jQuery} alt='jQuery' className='skill-img'/>, name: "jQuery" },
  { icon: <img src={Bootstrap} alt='Bootstrap' className='skill-img'/>, name: "Bootstrap" },
  { icon: <img src={Angular} alt='Angular' className='skill-img'/>, name: "Angular" },
  { icon: <img src={MongoDB} alt='MongoDB' className='skill-img'/>, name: "MongoDB" },
  { icon: <img src={MySQL} alt='MySQL' className='skill-img'/>, name: "MySQL" },
  { icon: <img src={Docker} alt='Docker' className='skill-img'/>, name: "Docker" },
  { icon: <img src={AWSCloud} alt='AWS Cloud' className='skill-img'/>, name: "AWS Cloud" },
  { icon: <img src={Git} alt='Git' className='skill-img'/>, name: "Git" },
  { icon: <img src={GitHub} alt='GitHub' className='skill-img'/>, name: "GitHub" },
  { icon: <img src={EFCore} alt='Entity Framework Core (EF Core)' className='skill-img'/>, name: "Entity Framework Core (EF Core)" },
  { icon: <img src={Dapper} alt='Dapper' className='skill-img'/>, name: "Dapper" },
];



export default function Skills() {
  return (
    <div className='skills py-3'>
      <motion.h2
        className='text-center pb-3'
        style={{ color:'#1581BF'}}
        initial={{ opacity:0, y:30 }}
        animate={{ opacity:1, y:0 }}
        transition={{duration:0.6}}
      >
        My Skills
      </motion.h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div 
            key={index}
            className="skill-card"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity:0, x:50 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:0.4, delay:index * 0.1 }}
            
          >
            <div className="skill-icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
