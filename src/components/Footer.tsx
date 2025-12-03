import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Instagram', icon: '📷' },
    { name: 'YouTube', icon: '▶️' },
  ];

  const footerLinks = [
    { title: 'Ressources', links: ['Documentation', 'Tutoriels', 'FAQ', 'Support'] },
    { title: 'Légal', links: ['Mentions légales', 'CGU', 'Confidentialité', 'Cookies'] },
    { title: 'Contact', links: ['Nous contacter', 'Newsletter', 'Partenaires', 'Presse'] },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#1C1C1C] via-[#2D2D2D] to-[#1C1C1C] text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-3xl">🎹</span>
              </div>
              <span className="text-2xl font-bold">PianoApp</span>
            </div>
            <p className="text-gray-400 mb-4">
              Apprenez le piano de manière interactive et amusante. Maîtrisez l'art du piano à votre rythme.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FFD700] transition-colors text-xl"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              className="col-span-1"
            >
              <h3 className="text-lg font-bold mb-4 text-[#FFD700]">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: sectionIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <span
                      className="text-gray-400 hover:text-[#FFD700] transition-colors inline-block hover:translate-x-1 transform duration-200 cursor-pointer"
                    >
                      {link}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 PianoApp. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <motion.span
                whileHover={{ scale: 1.1, color: '#FFD700' }}
                className="hover:text-[#FFD700] transition-colors cursor-pointer"
              >
                Conditions
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1, color: '#FFD700' }}
                className="hover:text-[#FFD700] transition-colors cursor-pointer"
              >
                Confidentialité
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1, color: '#FFD700' }}
                className="hover:text-[#FFD700] transition-colors cursor-pointer"
              >
                Cookies
              </motion.span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
