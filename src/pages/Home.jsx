import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Users, Heart, UserCircle } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  // Дані для карток-кнопок
  const actions = [
    {
      title: "Гості",
      path: "/guests",
      icon: <Users size={40} />,
      color: "from-turquoise/20 to-turquoise/5",
      borderColor: "border-turquoise",
      glow: "shadow-glow-turquoise",
      textColor: "text-turquoise"
    },
    {
      title: "Служіння",
      path: "/ministry",
      icon: <Heart size={40} />,
      color: "from-purpleNeon/20 to-purpleNeon/5",
      borderColor: "border-purpleNeon",
      glow: "shadow-glow-purple",
      textColor: "text-purpleNeon"
    },
    {
      title: "Про мене",
      path: "/about",
      icon: <UserCircle size={40} />,
      color: "from-white/10 to-white/5",
      borderColor: "border-white/30",
      glow: "shadow-xl",
      textColor: "text-white"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex flex-col items-center justify-center bg-grid">
      <div className="bg-glow" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
          PROJECT <span className="text-turquoise">GUESTS</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          Сучасна система управління та взаємодії. Обирайте необхідний модуль.
        </p>
      </motion.div>

      {/* Контейнер для трьох великих кнопок */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {actions.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, translateY: -10 }}
            onClick={() => navigate(item.path)}
            className={`
              cursor-pointer relative overflow-hidden
              p-8 h-80 rounded-3xl border ${item.borderColor}
              bg-gradient-to-br ${item.color}
              ${item.glow} backdrop-blur-xl
              flex flex-col items-center justify-center space-y-6
              transition-all duration-300 group
            `}
          >
            {/* Ефект світіння при ховері всередині */}
            <div className={`absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity`} />
            
            <div className={`${item.textColor}`}>
              {item.icon}
            </div>
            
            <h3 className={`text-3xl font-bold ${item.textColor}`}>
              {item.title}
            </h3>
            
            <div className="text-xs tracking-widest text-gray-400 uppercase">
              Відкрити модуль
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;