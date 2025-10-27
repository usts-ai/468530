import React from 'react';
import { motion } from 'framer-motion';
import { performanceGlobale } from '../data/mockData';

const PerformanceChart: React.FC = () => {

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Performance Globale
          </h3>
          <p className="text-gray-600">Évolution mensuelle du score général</p>
        </div>
        <motion.div
          className="text-right"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          <div className="text-4xl font-bold text-[#002D62] mb-1">
            {performanceGlobale.scoreGlobal}%
          </div>
          <div className="text-sm text-gray-500">
            Objectif: {performanceGlobale.objectifGlobal}%
          </div>
        </motion.div>
      </div>

      <div className="relative h-64">
        <svg
          className="w-full h-full"
          viewBox="0 0 600 200"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00AEEF" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Grille */}
          <g className="text-gray-400 text-xs">
            {[0, 25, 50, 75, 100].map((val, index) => (
              <g key={val}>
                <line
                  x1="0"
                  y1={200 - (val * 2)}
                  x2="600"
                  y2={200 - (val * 2)}
                  stroke="#f0f0f0"
                  strokeWidth="1"
                />
                <text x="10" y={205 - (val * 2)} fill="#9CA3AF">
                  {val}%
                </text>
              </g>
            ))}
          </g>

          {/* Ligne de performance */}
          <motion.path
            d={`M 0 ${200 - (performanceGlobale.evolution[0].score * 2)} ${performanceGlobale.evolution
              .map((point, index) => 
                `L ${(index * 100) + 50} ${200 - (point.score * 2)}`
              )
              .join(' ')}`}
            stroke="#00AEEF"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Zone sous la courbe */}
          <motion.path
            d={`M 0 200 L 0 ${200 - (performanceGlobale.evolution[0].score * 2)} ${performanceGlobale.evolution
              .map((point, index) => 
                `L ${(index * 100) + 50} ${200 - (point.score * 2)}`
              )
              .join(' ')} L 550 200 Z`}
            fill="url(#gradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          />

          {/* Points de données */}
          {performanceGlobale.evolution.map((point, index) => (
            <motion.circle
              key={index}
              cx={(index * 100) + 50}
              cy={200 - (point.score * 2)}
              r="6"
              fill="#002D62"
              stroke="#ffffff"
              strokeWidth="3"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.2, duration: 0.3 }}
              whileHover={{ scale: 1.5 }}
              className="cursor-pointer"
            />
          ))}
        </svg>

        {/* Labels des mois */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-8 text-sm text-gray-600">
          {performanceGlobale.evolution.map((point, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
            >
              {point.mois}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Statistiques supplémentaires */}
      <div className="mt-8 grid grid-cols-3 gap-6">
        {[
          { label: "Tendance", value: "↗ Croissante", color: "#4CAF50" },
          { label: "Amélioration", value: "+5.3 points", color: "#00AEEF" },
          { label: "Prochaine étape", value: "80% visé", color: "#FF6F00" }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 + index * 0.2 }}
            className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300"
          >
            <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
            <div className="font-semibold" style={{ color: stat.color }}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
