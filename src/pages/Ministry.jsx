import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars, Calendar } from 'lucide-react'; // Іконки для служіння

const Ministry = () => {
  // Приклад даних для списку служінь
  const services = [
    { id: 1, name: "Недільне служіння", time: "10:00", description: "Основне зібрання громади" },
    { id: 2, name: "Молодіжне", time: "18:00", description: "Час для спілкування молоді" },
    { id: 3, name: "Молитовне", time: "19:00", description: "Спільна молитва та заступництво" },
  ];

  return (
    <motion.div 
      // Анімація появи всієї сторінки
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-6xl mx-auto"
    >
      {/* Заголовок сторінки з фіолетовим світінням */}
      <div className="mb-12">
        <h1 className="text-5xl font-black text-purpleNeon mb-4 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
          СЛУЖІННЯ
        </h1>
        <p className="text-gray-400 text-lg">Розклад та активності нашої спільноти</p>
      </div>

      {/* Список служінь у вигляді карток */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-2xl border border-purpleNeon/30 bg-purpleNeon/5 backdrop-blur-xl hover:border-purpleNeon transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-lg bg-purpleNeon/20 text-purpleNeon">
                <Heart size={24} />
              </div>
              <span className="text-purpleNeon font-mono text-sm bg-purpleNeon/10 px-3 py-1 rounded-full">
                {item.time}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold mb-2 group-hover:text-purpleNeon transition-colors">
              {item.name}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.description}
            </p>
            
            <button className="mt-6 flex items-center text-xs font-bold uppercase tracking-widest text-purpleNeon hover:opacity-80 transition-opacity">
              Детальніше <Stars size={14} className="ml-2" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Додаткова інформаційна панель */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 p-8 rounded-3xl border border-dashed border-purpleNeon/20 text-center"
      >
        <p className="text-gray-500 italic">
          "Служіть один одному тим даром, якого кожен прийняв..."
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Ministry;