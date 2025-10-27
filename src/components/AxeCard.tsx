import React from 'react';
import { motion } from 'framer-motion';
import { AxePolitique } from '../data/mockData';

interface AxeCardProps {
  axe: AxePolitique;
  delay?: number;
}

const AxeCard: React.FC<AxeCardProps> = ({ axe, delay = 0 }) => {
  const pourcentage = Math.round((axe.realise / axe.objectifs) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotateY: -30 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
        y: -8
      }}
      className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden group cursor-pointer"
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
            {axe.nom}
          </h3>
          <motion.div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
            style={{ backgroundColor: axe.couleur }}
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.3 }}
          >
            {pourcentage}%
          </motion.div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Objectifs</span>
            <span className="font-semibold text-gray-800">{axe.objectifs}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Réalisé</span>
            <span className="font-semibold" style={{ color: axe.couleur }}>
              {axe.realise}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Indicateurs</span>
            <span className="font-semibold text-gray-800">{axe.indicateurs}</span>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progression</span>
            <span className="font-semibold" style={{ color: axe.couleur }}>
              {pourcentage}%
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full rounded-full relative"
              style={{ backgroundColor: axe.couleur }}
              initial={{ width: 0 }}
              animate={{ width: `${pourcentage}%` }}
              transition={{ delay: delay + 0.3, duration: 1, ease: "easeOut" }}
            >
              <motion.div
                className="absolute inset-0 bg-white opacity-30"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  repeatType: "loop",
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-10"
        style={{ backgroundColor: axe.couleur }}
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
        style={{ backgroundColor: axe.couleur }}
      />
    </motion.div>
  );
};

export default AxeCard;
