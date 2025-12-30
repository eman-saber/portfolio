import React from "react";
import { motion } from "framer-motion";
import "./Experience.css";

export default function Experience() {
  return (
    <div className="experience-section">
      <motion.h2
        className="title pt-5"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Work Experience
      </motion.h2>

      <div className="exp-card glass my-3">
        <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="job-title">Coding Instructor In <strong style={{color:'#1581BF'}}>Codk</strong></h3>
        <p className="job-date">Dec 2025 </p>

        <ul className="exp-list">
          <li>Taught coding fundamentals using <strong>Scratch, MIT App Inventor, Python, and Frontend basics</strong>.</li>
          <li>Helped students build simple games and mobile apps.</li>
          <li>Simplified programming concepts for kids through interactive lessons.</li>
        </ul>
      </motion.div>
      </div>
    </div>
  );
}
