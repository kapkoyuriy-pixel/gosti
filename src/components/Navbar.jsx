import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Компонент верхнього меню
const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md border-b border-white/10">
      <Link to="/">
        <motion.h1 
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-gradient-to-r from-turquoise to-purpleNeon bg-clip-text text-transparent"
        >
          ГОСТІ
        </motion.h1>
      </Link>
      
      <div className="flex space-x-8 text-sm font-medium">
        <NavLink to="/guests" label="Гості" color="hover:text-turquoise" />
        <NavLink to="/ministry" label="Служіння" color="hover:text-purpleNeon" />
        <NavLink to="/about" label="Про мене" color="hover:text-white" />
      </div>
    </nav>
  );
};

// Допоміжний компонент для посилань
const NavLink = ({ to, label, color }) => (
  <Link to={to} className={`transition-colors duration-300 ${color}`}>
    {label}
  </Link>
);

export default Navbar;