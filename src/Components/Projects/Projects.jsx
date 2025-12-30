import React from 'react'
import './Projects.css';
import { motion } from 'framer-motion';

export default function Projects() {

  const projects = [
    {
      title: "E-Commerce System",
      techs: "C#, ASP.NET Core, Angular, SQL Server, RedisDB",
      points: [
        "Implemented secure authentication and authorization with JWT & Identity.",
        "Designed scalable architecture using Onion Architecture.",
        "Integrated Redis caching, improving cart & order response times by 40%.",
        "Applied design patterns (Specification, Repository, Unit of Work)."
      ]
    },
    {
      title: "Café Ordering System (Shopping Cart)",
      techs: "ASP.NET Core Web API, Angular, EF Core, SQL Server, Redis",
      points: [
        "Built APIs for product and order management supporting 50+ operations.",
        "Implemented cart features (add, update, remove) increasing usability by 30%.",
        "Secured the system with JWT authentication and Redis optimization."
      ]
    },
    {
      title: "Authentication System",
      techs: "ASP.NET Core Web API, SQL Server, Identity",
      points: [
        "Developed registration, login & password recovery with email confirmation.",
        "Managed 100+ test users using Entity Framework Core.",
        "Secured endpoints using JWT to ensure zero unauthorized access."
      ]
    },
    {
      title: "Company Management System (MVC Project)",
      techs: "ASP.NET MVC, C#, EF, SQL Server",
      points: [
        "Built CRUD system for 200+ employees and departments.",
        "Added validation, search, and filtering, reducing data retrieval time by 35%.",
        "Applied MVC pattern for scalability and maintainability."
      ]
    }
  ];

  return (
    <div className="projects py-3">
      <motion.h2
        className='text-center mb-4'
        style={{color:'#1581BF'}}
        initial={{ opacity:0, y:30 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.6 }}
      >
        My Projects
      </motion.h2>

      <div className="projects-grid container mt-5">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity:0, x:50 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:0.4, delay:index * 0.1 }}
          >
            <h5 style={{color:'#1581BF'}}>{project.title}</h5>
            <p className="techs">{project.techs}</p>
            <ul>
              {project.points.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
