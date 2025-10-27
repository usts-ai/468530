import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: 'M18.77 7.46H15.5v-1.9c0-.9.6-1.1 1-.1.1h2.2v-3.6h-3c-3.2 0-4.4 2.4-4.4 3.9v1.8h-2v3.7h2V22h4v-11.6h2.97l.3-3.7z' },
    { name: 'Twitter', icon: 'M23.32 4.56c-.8.35-1.6.6-2.48.7.89-.53 1.57-1.37 1.89-2.38-.83.5-1.75.85-2.72 1.05C18.83 2.5 17.72 2 16.46 2c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 7.09 5.11 5.38 3 2.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16.46 21 21.07 14.03 21.07 8.03c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z' },
    { name: 'LinkedIn', icon: 'M20.37 20.37h-3.4v-5.32c0-1.27-.02-2.91-1.77-2.91-1.78 0-2.05 1.39-2.05 2.82v5.41h-3.4V9h3.26v1.43h.05c.45-.86 1.57-1.77 3.23-1.77 3.46 0 4.09 2.28 4.09 5.24v6.47zM5.34 7.43c-1.09 0-1.97-.88-1.97-1.97s.88-1.97 1.97-1.97 1.97.88 1.97 1.97-.88 1.97-1.97 1.97zM6.99 20.37H3.69V9h3.3v11.37zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46C23.21 24 24 23.23 24 22.27V1.73C24 .77 23.21 0 22.23 0z' }
  ];

  const quickLinks = [
    'Accueil',
    'Indicateurs',
    'Rapports DSP',
    'Analytics',
    'Aide',
    'Contact'
  ];

  const services = [
    'Transport Public',
    'Gestion des Déchets',
    'Distribution d\'Eau',
    'Éclairage Public',
    'Espaces Verts',
    'Services Numériques'
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-[#002D62] via-[#003875] to-[#00AEEF] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] opacity-5 bg-cover bg-center"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo et description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div 
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-[#002D62] font-bold text-xl">P</span>
              </motion.div>
              <div>
                <h3 className="text-xl font-bold">Métropole de Perpignan</h3>
                <p className="text-blue-200 text-sm">Dashboard Stratégique</p>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              Plateforme de pilotage et de suivi des performances de la métropole. 
              Visualisation en temps réel des 280 indicateurs stratégiques.
            </p>
            
            {/* Réseaux sociaux */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  viewport={{ once: true }}
                  className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    href="#"
                    className="text-blue-100 hover:text-white transition-colors duration-300 text-sm relative"
                    whileHover={{ x: 5 }}
                  >
                    {link}
                    <motion.div
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-white"
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6">Services Publics</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    href="#"
                    className="text-blue-100 hover:text-white transition-colors duration-300 text-sm relative"
                    whileHover={{ x: 5 }}
                  >
                    {service}
                    <motion.div
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-white"
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-blue-100 text-sm">Place Armand Lanoux</p>
                  <p className="text-blue-100 text-sm">66000 Perpignan</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <p className="text-blue-100 text-sm">04 68 66 30 00</p>
              </motion.div>
              
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <p className="text-blue-100 text-sm">contact@perpignanmediterranee.com</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Séparateur et copyright */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-white border-opacity-20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              viewport={{ once: true }}
              className="text-blue-100 text-sm"
            >
              © 2024 Métropole de Perpignan. Tous droits réservés.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              viewport={{ once: true }}
              className="flex space-x-6 text-sm"
            >
              {['Mentions légales', 'Politique de confidentialité', 'Cookies'].map((link, index) => (
                <motion.a
                  key={link}
                  href="#"
                  className="text-blue-100 hover:text-white transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  {link}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Éléments décoratifs */}
      <motion.div
        className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white opacity-5"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white opacity-3"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [360, 180, 0]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.footer>
  );
};

export default Footer;
