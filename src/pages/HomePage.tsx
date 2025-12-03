import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  // Mock data
  const lessons = [
    {
      id: 1,
      title: 'Les bases du piano',
      description: 'Découvrez les fondamentaux du piano',
      image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=80',
      progress: 75,
      duration: '15 min',
    },
    {
      id: 2,
      title: 'Lecture de partitions',
      description: 'Apprenez à lire les notes de musique',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
      progress: 45,
      duration: '20 min',
    },
    {
      id: 3,
      title: 'Accords et harmonie',
      description: 'Maîtrisez les accords de base',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      progress: 30,
      duration: '25 min',
    },
    {
      id: 4,
      title: 'Techniques avancées',
      description: 'Perfectionnez votre jeu',
      image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=80',
      progress: 10,
      duration: '30 min',
    },
  ];

  const stats = [
    { label: 'Leçons complétées', value: '12', icon: '✅', color: '#66BB6A' },
    { label: 'Jours d\'entraînement', value: '28', icon: '📅', color: '#87CEFA' },
    { label: 'Temps total', value: '8h', icon: '⏱️', color: '#FFD700' },
    { label: 'Niveau actuel', value: '3/10', icon: '⭐', color: '#FFA500' },
  ];

  const achievements = [
    { name: 'Premier pas', icon: '🎯', unlocked: true },
    { name: 'Régularité', icon: '🔥', unlocked: true },
    { name: 'Maître des accords', icon: '🎼', unlocked: false },
    { name: 'Virtuose', icon: '👑', unlocked: false },
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-[#87CEFA] via-white to-[#66BB6A]">
      <Header />
      
      {/* Hero Section */}
      <section id="accueil" className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <motion.div
            style={{ opacity, scale }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl px-4"
            >
              Apprenez le Piano
              <br />
              <span className="text-[#FFD700]">Facilement</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 drop-shadow-lg px-4"
            >
              Maîtrisez l&apos;art du piano avec des leçons interactives,
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              des exercices pratiques et un suivi de progression détaillé
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-[#FFD700] text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all text-base sm:text-lg"
              >
                Commencer maintenant
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white/20 backdrop-blur-md text-white font-bold rounded-full border-2 border-white hover:bg-white/30 transition-all text-base sm:text-lg"
              >
                Voir la démo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Piano Visual */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 flex justify-center"
          >
            <div className="relative w-full max-w-2xl">
              <img
                src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=80"
                alt="Piano"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-t from-[#FFD700]/20 to-transparent rounded-3xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leçons Section */}
      <section id="lecons" className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 px-4">
              Leçons Interactives
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Des cours structurés avec vidéos, partitions et exercices pratiques
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#FFD700] text-white px-3 py-1 rounded-full text-sm font-bold">
                    {lesson.duration}
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lesson.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#66BB6A] to-[#87CEFA]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {lesson.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{lesson.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Progression: {lesson.progress}%
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-full text-sm font-medium"
                    >
                      Continuer →
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reconnaissance de son Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#87CEFA] to-[#66BB6A]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                Reconnaissance de Son
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-8">
                Analysez votre jeu en temps réel grâce à notre technologie de reconnaissance audio.
                Recevez des retours instantanés pour améliorer votre technique.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#87CEFA] font-bold rounded-full shadow-xl hover:shadow-2xl transition-all text-base sm:text-lg"
              >
                Essayer maintenant
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center text-5xl"
                  >
                    🎤
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Enregistrement actif
                  </h3>
                  <p className="text-white/80">Jouez une note pour commencer</p>
                </div>

                {/* Visualizer */}
                <div className="flex items-end justify-center space-x-2 h-32 mb-6">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        height: [
                          Math.random() * 60 + 20,
                          Math.random() * 80 + 30,
                          Math.random() * 60 + 20,
                        ],
                      }}
                      transition={{
                        duration: 0.5 + Math.random() * 0.5,
                        repeat: Infinity,
                        delay: i * 0.05,
                      }}
                      className="w-2 bg-gradient-to-t from-[#FFD700] to-[#FFA500] rounded-t"
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-white">
                    <span>Précision</span>
                    <span className="font-bold">92%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      transition={{ duration: 1 }}
                      className="h-2 bg-[#FFD700] rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Progression Section */}
      <section id="progression" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 px-4">
              Suivi de Progression
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Visualisez votre évolution et suivez vos performances détaillées
            </p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg text-center"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div
                  className="text-3xl font-bold mb-2"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Progress Chart */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] rounded-3xl p-8 text-white shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Évolution hebdomadaire</h3>
              <div className="space-y-4">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(
                  (day, index) => (
                    <div key={day} className="flex items-center space-x-4">
                      <span className="w-12 text-sm">{day}</span>
                      <div className="flex-1 bg-white/20 rounded-full h-4 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.random() * 60 + 40}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="h-full bg-[#FFD700] rounded-full"
                        />
                      </div>
                      <span className="w-12 text-right text-sm">
                        {Math.floor(Math.random() * 60 + 40)}%
                      </span>
                    </div>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Succès et Badges
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`p-4 rounded-xl text-center ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-[#FFD700] to-[#FFA500] text-white'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    <div className="text-4xl mb-2">{achievement.icon}</div>
                    <div className="text-sm font-medium">{achievement.name}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#87CEFA] via-[#66BB6A] to-[#FFD700]">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 px-4">
              Prêt à commencer votre voyage musical ?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto px-4">
              Rejoignez des milliers d&apos;apprenants et transformez votre passion en compétence
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-[#87CEFA] font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all text-lg sm:text-xl"
            >
              Commencer gratuitement
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
