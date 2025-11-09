import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaCode, FaPalette, FaRocket, FaGraduationCap } from "react-icons/fa";

const App = () => {
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "education", "skills", "projects", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skillCategories = [
    {
      title: "Backend & Frameworks",
      icon: <FaCode className="text-3xl mb-3 text-cyan-400" />,
      items: ["Java", "Spring Boot", "Python", "Flask", "Symfony", "Node.js", "Express"]
    },
    {
      title: "Frontend & Design",
      icon: <FaPalette className="text-3xl mb-3 text-pink-400" />,
      items: ["Angular", "React", "JavaScript", "HTML/CSS", "Tailwind CSS", "JavaFX", "UX/UI Design"]
    },
    {
      title: "DevOps & Outils",
      icon: <FaRocket className="text-3xl mb-3 text-purple-400" />,
      items: ["Docker", "Git", "CI/CD", "Linux", "Swagger", "Machine Learning"]
    }
  ];

  const projects = [
    {
      title: "Application de recommandation de films",
      emoji: "🎬",
      description: "Application intelligente développée avec Angular (frontend) et Flask (backend) utilisant des algorithmes de machine learning pour proposer des recommandations de films personnalisées basées sur les préférences des utilisateurs.",
      tags: ["Angular", "Flask", "ML", "Python"],
      color: "from-red-500 to-pink-600"
    },
    {
      title: "Unisphere",
      emoji: "🌐",
      description: "Plateforme complète de gestion des utilisateurs et des rôles avec une interface JavaFX et une version web en HTML/CSS. Focus sur l'ergonomie, la sécurité et la fluidité d'utilisation.",
      tags: ["JavaFX", "HTML/CSS", "Java"],
      color: "from-blue-500 to-cyan-600"
    },
    {
      title: "Caring Hearts Haven",
      emoji: "❤️",
      description: "Site web élégant et fonctionnel pour une ONG soutenant les orphelins. Interface intuitive permettant la gestion des donations, événements et communication avec les bénévoles.",
      tags: ["Web", "Symfony", "UX Design"],
      color: "from-purple-500 to-indigo-600"
    },
    {
      title: "Projets Machine Learning",
      emoji: "🤖",
      description: "Ensemble de projets d'analyse de données et de prédiction utilisant des techniques avancées de machine learning pour résoudre des problèmes concrets.",
      tags: ["Python", "ML", "Data Analysis"],
      color: "from-green-500 to-teal-600"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-white min-h-screen font-sans overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/20 rounded-full"
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 z-50 shadow-2xl"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4 px-6">
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
          >
            Ameni Makdouli
          </motion.h1>
          <ul className="flex space-x-8 text-sm font-medium">
            {["home", "about", "education", "skills", "projects", "contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className={`hover:text-cyan-400 transition-all duration-300 ${
                    activeSection === item ? "text-cyan-400 font-bold" : ""
                  }`}
                >
                  {item === "home" ? "Accueil" : item.charAt(0).toUpperCase() + item.slice(1).replace("education", "Formation").replace("skills", "Compétences").replace("projects", "Projets").replace("about", "À propos")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 pt-20">
        <motion.div
          style={{ opacity, scale }}
          className="z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-block p-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full backdrop-blur-sm"
          >
            <FaGraduationCap className="text-6xl text-cyan-400" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            Ingénieure Logicielle
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl font-semibold mb-6 text-purple-300"
          >
            & UX Designer
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 leading-relaxed mb-8"
          >
            Étudiante en <strong className="text-cyan-400">4ᵉ année d'ingénierie informatique à Esprit</strong>.
            <br />
            Passionnée par la <strong className="text-purple-400">conception logicielle</strong>, le{" "}
            <strong className="text-pink-400">UX Design</strong> et le développement d'applications modernes.
            <br />
            Mon objectif : créer des expériences numériques <em className="text-cyan-300">performantes, intuitives et esthétiques</em>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 justify-center"
          >
            <a href="#projects">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Voir mes projets
              </motion.button>
            </a>
            <a href="#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white/10 backdrop-blur-sm rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all"
              >
                Me contacter
              </motion.button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 text-cyan-400"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="relative max-w-6xl mx-auto py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-8">
            À propos de moi
          </h3>
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Je suis une étudiante passionnée par les technologies innovantes et la création d'expériences
              numériques élégantes. En tant qu'étudiante en ingénierie logicielle, j'ai développé un intérêt
              particulier pour la conception d'applications complètes — du code backend à l'expérience utilisateur.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed">
              Mon approche allie <strong className="text-cyan-400">rigueur technique</strong> et{" "}
              <strong className="text-purple-400">sens du design</strong>, afin de proposer des solutions à la fois
              efficaces et agréables à utiliser. J'explore continuellement le développement full-stack et le monde
              du DevOps, cherchant toujours à améliorer la performance et l'esthétique des projets sur lesquels je travaille.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Education */}
      <section id="education" className="relative bg-gradient-to-b from-transparent via-slate-900/50 to-transparent py-32">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-12"
          >
            Formation & Parcours
          </motion.h3>
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-gradient-to-r from-cyan-900/30 to-purple-900/30 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">🎓</div>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold text-cyan-300 mb-2">
                    École Supérieure Privée d'Ingénierie et de Technologies (Esprit)
                  </h4>
                  <p className="text-cyan-200 font-semibold mb-2">2024 — Présent</p>
                  <p className="text-slate-300 text-lg">
                    Cycle d'ingénieur en <strong className="text-purple-400">Software Engineering</strong>
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">💡</div>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold text-purple-300 mb-2">
                    Apprentissage personnel & Innovation
                  </h4>
                  <p className="text-slate-300 mb-3">Actuellement en formation sur :</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    {["UX / UI Design", "Spring Boot & Microservices", "React & Interfaces modernes", "DevOps & CI/CD"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-300">
                        <span className="text-pink-400">▸</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-12 text-center"
          >
            Compétences Techniques
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex flex-col items-center text-center">
                  {category.icon}
                  <h4 className="text-xl font-bold text-white mb-6">{category.title}</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.items.map((skill, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-slate-200 border border-white/20 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative bg-gradient-to-b from-transparent via-slate-900/50 to-transparent py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-12 text-center"
          >
            Mes Projets
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10 hover:shadow-cyan-500/20 transition-all group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl">{project.emoji}</span>
                  <h4 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h4>
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`px-4 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${project.color} text-white shadow-lg`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-32 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-6"
          >
            Me contacter
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-xl mb-12"
          >
            Intéressé(e) par une collaboration ou un échange professionnel ?
            <br />
            N'hésitez pas à me contacter !
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-8 text-4xl"
          >
            <motion.a
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              href="mailto:ameni.makdouli@gmail.com"
              className="p-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl hover:from-cyan-500/40 hover:to-purple-500/40 transition-all border border-white/10"
            >
              <FaEnvelope className="text-cyan-400" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              href="https://github.com/amenimakdouli"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl hover:from-purple-500/40 hover:to-pink-500/40 transition-all border border-white/10"
            >
              <FaGithub className="text-purple-400" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              href="https://linkedin.com/in/ameni-makdouli"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-2xl hover:from-pink-500/40 hover:to-cyan-500/40 transition-all border border-white/10"
            >
              <FaLinkedin className="text-pink-400" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative text-center py-8 border-t border-slate-700/50 text-slate-400">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm"
        >
          © {new Date().getFullYear()} Ameni Makdouli — Conçu avec passion et créativité ✨
        </motion.p>
      </footer>
    </div>
  );
};

export default App;