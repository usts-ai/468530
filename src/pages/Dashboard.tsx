import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import AxeCard from '../components/AxeCard';
import PerformanceChart from '../components/PerformanceChart';
import DSPTable from '../components/DSPTable';
import { axesPolitiques, performanceGlobale } from '../data/mockData';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: "Indicateurs Actifs",
      value: "280",
      change: "+12 ce mois",
      trend: "up" as const,
      color: "#002D62"
    },
    {
      title: "Score Global",
      value: `${performanceGlobale.scoreGlobal}%`,
      change: "+5.3 points",
      trend: "up" as const,
      color: "#00AEEF"
    },
    {
      title: "Services DSP",
      value: "4",
      change: "95% conformité",
      trend: "stable" as const,
      color: "#4CAF50"
    },
    {
      title: "Objectifs Atteints",
      value: "179/259",
      change: "69% réalisé",
      trend: "up" as const,
      color: "#FF6F00"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative py-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] opacity-5 bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold text-gray-800 mb-6"
            >
              Dashboard
              <span className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] bg-clip-text text-transparent"> Stratégique</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            >
              Pilotage en temps réel des performances de la métropole à travers 
              <span className="font-semibold text-[#002D62]"> 280 indicateurs stratégiques</span> répartis 
              sur 6 axes politiques majeurs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0, 45, 98, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#002D62] text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:bg-[#003875] transition-all duration-300"
              >
                Voir les Rapports
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0, 174, 239, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#00AEEF] border-2 border-[#00AEEF] px-8 py-4 rounded-2xl font-semibold shadow-lg hover:bg-[#00AEEF] hover:text-white transition-all duration-300"
              >
                Exporter Données
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <div className="container mx-auto px-4 pb-16">
        {/* Statistiques principales */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Vue d'Ensemble
            </h2>
            <p className="text-gray-600 text-lg">
              Indicateurs clés de performance de la métropole
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.title}
                {...stat}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Graphique de performance */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <PerformanceChart />
        </motion.section>

        {/* Axes politiques */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Axes Politiques
            </h2>
            <p className="text-gray-600 text-lg">
              Progression par domaine d'intervention stratégique
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {axesPolitiques.map((axe, index) => (
              <AxeCard
                key={axe.nom}
                axe={axe}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Tableau DSP */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <DSPTable />
        </motion.section>

        {/* Section insights */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] opacity-10 bg-cover bg-center"></div>
            
            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <motion.h2
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-6"
                  >
                    Insights & Recommandations
                  </motion.h2>
                  
                  <motion.p
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-blue-100 text-lg mb-8 leading-relaxed"
                  >
                    Notre intelligence artificielle analyse en continu les performances 
                    et identifie les opportunités d'amélioration pour optimiser 
                    les services publics métropolitains.
                  </motion.p>
                  
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-[#002D62] px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Découvrir les Analyses
                  </motion.button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: "Prédictions IA", value: "94%", subtitle: "Précision" },
                    { title: "Alertes Actives", value: "7", subtitle: "À traiter" },
                    { title: "Optimisations", value: "23", subtitle: "Proposées" },
                    { title: "Économies", value: "2.3M€", subtitle: "Potentielles" }
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white bg-opacity-10 rounded-2xl p-6 text-center backdrop-blur-sm"
                    >
                      <div className="text-2xl font-bold mb-2">{item.value}</div>
                      <div className="text-sm text-blue-100 mb-1">{item.title}</div>
                      <div className="text-xs text-blue-200">{item.subtitle}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-white opacity-10"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </div>
        </motion.section>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
