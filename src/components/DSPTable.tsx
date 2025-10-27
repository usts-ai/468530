import React from 'react';
import { motion } from 'framer-motion';
import { rapportsDSP } from '../data/mockData';

const DSPTable: React.FC = () => {
  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'Validé':
        return 'bg-green-100 text-green-800';
      case 'En cours':
        return 'bg-yellow-100 text-yellow-800';
      case 'À améliorer':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (taux: number, objectif: number) => {
    const pourcentage = (taux / objectif) * 100;
    if (pourcentage >= 100) return '#4CAF50';
    if (pourcentage >= 80) return '#FF9800';
    return '#F44336';
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Rapports DSP
          </h3>
          <p className="text-gray-600">Délégations de Service Public - Performance</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#002D62] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#003875] transition-colors duration-300 shadow-lg"
        >
          Exporter PDF
        </motion.button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">Service</th>
              <th className="px-6 py-4 text-center font-semibold">Taux Actuel</th>
              <th className="px-6 py-4 text-center font-semibold">Objectif</th>
              <th className="px-6 py-4 text-center font-semibold">Progression</th>
              <th className="px-6 py-4 text-center font-semibold">Statut</th>
            </tr>
          </thead>
          <tbody>
            {rapportsDSP.map((rapport, index) => (
              <motion.tr
                key={rapport.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="px-6 py-5">
                  <div className="font-semibold text-gray-800">{rapport.service}</div>
                </td>
                
                <td className="px-6 py-5 text-center">
                  <motion.div
                    className="text-2xl font-bold text-[#002D62]"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                  >
                    {rapport.taux}%
                  </motion.div>
                </td>
                
                <td className="px-6 py-5 text-center">
                  <div className="text-lg font-medium text-gray-600">
                    {rapport.objectif}%
                  </div>
                </td>
                
                <td className="px-6 py-5">
                  <div className="w-full">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progression</span>
                      <span className="font-semibold">
                        {Math.round((rapport.taux / rapport.objectif) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ 
                          backgroundColor: getProgressColor(rapport.taux, rapport.objectif)
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((rapport.taux / rapport.objectif) * 100, 100)}%` }}
                        transition={{ delay: 0.8 + index * 0.2, duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </td>
                
                <td className="px-6 py-5 text-center">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(rapport.statut)}`}
                  >
                    {rapport.statut}
                  </motion.span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#00AEEF] rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-[#002D62] mb-1">Information</h4>
            <p className="text-sm text-gray-700">
              Les rapports DSP sont mis à jour automatiquement chaque semaine. 
              Prochaine mise à jour prévue le 1er novembre 2024.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DSPTable;
