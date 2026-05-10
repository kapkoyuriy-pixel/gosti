import React from 'react';
import { motion } from 'framer-motion';

const Guests = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-32 px-10"
    >
      <h1 className="text-4xl font-bold text-turquoise mb-8">База Гостей</h1>
      <div className="bg-white/5 border border-turquoise/30 rounded-2xl p-6 backdrop-blur-md">
        <p className="text-gray-300 italic">Модуль у розробці... Тут буде список гостей з Firebase.</p>
      </div>
    </motion.div>
  );
};

export default Guests;