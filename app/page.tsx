"use client"

import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import {
  Menu,
  X,
  Download,
  Mail,
  Github,
  Linkedin,
  Send,
  ExternalLink,
  Code,
  Database,
  Smartphone,
  Server,
  Globe,
  Zap,
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const techStack = [
    { name: "FastAPI", icon: "🚀", color: "from-emerald-500/20 to-teal-500/20" },
    { name: "Gin Golang", icon: "🐹", color: "from-cyan-500/20 to-blue-500/20" },
    { name: "Laravel", icon: "🔥", color: "from-orange-500/20 to-red-500/20" },
    { name: "Node.js", icon: "💚", color: "from-green-500/20 to-emerald-500/20" },
    { name: "React.js", icon: "⚛️", color: "from-blue-500/20 to-indigo-500/20" },
    { name: "Flutter", icon: "📱", color: "from-indigo-500/20 to-purple-500/20" },
    { name: "PostgreSQL", icon: "🐘", color: "from-blue-600/20 to-indigo-600/20" },
    { name: "MongoDB", icon: "🍃", color: "from-green-600/20 to-teal-600/20" },
    { name: "Docker", icon: "🐳", color: "from-cyan-500/20 to-blue-500/20" },
    { name: "Redis", icon: "🔴", color: "from-red-500/20 to-pink-500/20" },
    { name: "Socket.IO", icon: "⚡", color: "from-yellow-500/20 to-orange-500/20" },
    { name: "Telegram API", icon: "✈️", color: "from-blue-500/20 to-indigo-500/20" },
  ]

  const projects = [
    {
      title: "Ride API & Admin Panel",
      description:
        "Built full ride-sharing backend with FastAPI, real-time updates with Socket.IO, and an intuitive ReactJS admin panel.",
      keyFeatures: [
        "Real-time ride tracking with Socket.IO",
        "Driver and passenger matching algorithm",
        "Payment integration and fare calculation",
        "Admin dashboard with analytics",
        "RESTful API with FastAPI",
        "MongoDB for scalable data storage",
      ],
      tags: ["FastAPI", "ReactJS", "MongoDB", "Socket.IO"],
      icon: <Globe className="w-8 h-8" />,
      gradient: "from-indigo-500/80 to-purple-500/80",
    },
    {
      title: "Cashbook App",
      description: "Designed a cross-platform financial tracker in Flutter with FastAPI backend.",
      keyFeatures: [
        "Cross-platform mobile app (iOS & Android)",
        "Expense categorization and budgeting",
        "Financial reports and analytics",
        "Offline data synchronization",
        "Secure user authentication",
        "Export data to PDF/Excel",
      ],
      tags: ["Flutter", "FastAPI", "SQLite"],
      icon: <Smartphone className="w-8 h-8" />,
      gradient: "from-emerald-500/80 to-teal-500/80",
    },
    {
      title: "Electric Charging App API",
      description: "Developed the API backend using Gin Golang for managing EV charging stations.",
      keyFeatures: [
        "Charging station location mapping",
        "Real-time availability tracking",
        "Booking and reservation system",
        "Payment processing integration",
        "User session management",
        "Station owner dashboard",
      ],
      tags: ["Gin", "PostgreSQL"],
      icon: <Zap className="w-8 h-8" />,
      gradient: "from-amber-500/80 to-orange-500/80",
    },
    {
      title: "Telegram Bot + Web App",
      description: "Created a Telegram bot using FastAPI and an interactive Telegram web app using ReactJS.",
      keyFeatures: [
        "Interactive Telegram bot commands",
        "Web app integration within Telegram",
        "User authentication via Telegram",
        "Real-time notifications",
        "Custom keyboard and inline buttons",
        "Data persistence and user sessions",
      ],
      tags: ["FastAPI", "ReactJS", "Telegram API"],
      icon: <Send className="w-8 h-8" />,
      gradient: "from-blue-500/80 to-indigo-500/80",
    },
  ]

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 text-white overflow-x-hidden">
      {/* Animated Background */}
      <motion.div className="fixed inset-0 opacity-20" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-purple-600/10 to-slate-600/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-slate-500/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </motion.div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
            >
              Henok Fekade
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Tech Stack", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}
                  className="hover:text-blue-400 transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-lg"
          >
            <div className="px-4 py-4 space-y-4">
              {["Home", "About", "Tech Stack", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}
                  className="block w-full text-left hover:text-blue-400 transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent">
                Henok Fekade
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-300">Full Stack Developer</h2>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
              Building fast, modern APIs and apps with FastAPI, Gin Golang, Laravel, Node.js, React, and Flutter.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 group"
              >
                <Download className="mr-2 group-hover:animate-bounce" />
                Download Resume
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-indigo-400/50 text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-400 hover:text-indigo-200 px-8 py-4 rounded-2xl transition-all duration-300 group bg-transparent backdrop-blur-sm"
              >
                <Mail className="mr-2 group-hover:animate-pulse" />
                Let's Work Together
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 left-1/4 w-20 h-20 bg-gradient-to-r from-indigo-400/10 to-purple-400/10 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-gradient-to-r from-purple-400/10 to-slate-400/10 rounded-full blur-xl"
          />
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/5 backdrop-blur-lg border-white/10 rounded-2xl p-8 hover:bg-white/8 transition-all duration-300">
                <CardContent className="p-0">
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Full Stack Developer with hands-on experience in backend API development using
                    <span className="text-blue-400 font-semibold"> FastAPI</span>,
                    <span className="text-cyan-400 font-semibold"> Gin Golang</span>,
                    <span className="text-red-400 font-semibold"> Laravel</span>, and
                    <span className="text-green-400 font-semibold"> Node.js</span>, and building frontend interfaces
                    with
                    <span className="text-blue-400 font-semibold"> React</span> and
                    <span className="text-indigo-400 font-semibold"> Flutter</span>.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed mt-6">
                    I've developed ride-sharing systems, admin dashboards, cashbook apps, electric vehicle charging
                    platforms, and integrated Telegram bots and real-time Socket.IO services.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center">
                  <Code className="w-32 h-32 text-blue-400 animate-pulse" />
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-indigo-500/80 to-purple-500/80 rounded-full flex items-center justify-center animate-bounce">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-emerald-500/80 to-teal-500/80 rounded-full flex items-center justify-center animate-pulse">
                  <Server className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Tech Stack
            </h2>
            <p className="text-xl text-gray-400">Technologies I work with</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className="bg-white/5 backdrop-blur-lg border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/10">
                  <CardContent className="p-0 text-center">
                    <div className={`text-4xl mb-4 p-4 rounded-xl bg-gradient-to-r ${tech.color} bg-opacity-20`}>
                      {tech.icon}
                    </div>
                    <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {tech.name}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-400">Some of my recent work with detailed features</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="bg-white/5 backdrop-blur-lg border-white/10 rounded-2xl overflow-hidden hover:bg-white/8 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-indigo-500/10 h-full">
                  <CardContent className="p-8 h-full flex flex-col">
                    <div
                      className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${project.gradient} mb-6 group-hover:scale-110 transition-transform duration-300 w-fit`}
                    >
                      {project.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                    {/* Key Features */}
                    <div className="mb-6 flex-grow">
                      <h4 className="text-lg font-semibold text-blue-300 mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {project.keyFeatures.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-start text-gray-300 text-sm"
                          >
                            <span className="w-2 h-2 bg-gradient-to-r from-indigo-400/80 to-purple-400/80 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full text-sm border border-indigo-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="border-indigo-400/50 text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-400 hover:text-indigo-200 transition-all duration-300 group bg-transparent backdrop-blur-sm mt-auto"
                    >
                      View Project
                      <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-400">Let's discuss your next project</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 rounded-2xl p-8 hover:bg-white/8 transition-all duration-300">
              <CardContent className="p-0">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                      <Input
                        className="bg-white/10 border-white/20 text-white placeholder-gray-400 rounded-xl focus:border-blue-400 focus:ring-blue-400/20"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <Input
                        type="email"
                        className="bg-white/10 border-white/20 text-white placeholder-gray-400 rounded-xl focus:border-blue-400 focus:ring-blue-400/20"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <Textarea
                      rows={6}
                      className="bg-white/10 border-white/20 text-white placeholder-gray-400 rounded-xl focus:border-blue-400 focus:ring-blue-400/20 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 group"
                  >
                    <Send className="mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                    Send Message
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/10 text-center">
                  <p className="text-gray-400 mb-4">Or reach me directly on Telegram</p>
                  <Button
                    variant="outline"
                    className="border-indigo-400/50 text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-400 hover:text-indigo-200 transition-all duration-300 bg-transparent backdrop-blur-sm"
                  >
                    <Send className="mr-2" />
                    @henokfekade
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-8 backdrop-blur-lg border border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Henok Fekade
                </h3>
                <p className="text-gray-400 mt-2">Full Stack Developer</p>
              </div>

              <div className="flex space-x-6">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-3 bg-white/10 rounded-xl hover:bg-indigo-500/20 transition-all duration-300 group"
                >
                  <Github className="w-6 h-6 text-gray-400 group-hover:text-indigo-400" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-3 bg-white/10 rounded-xl hover:bg-indigo-500/20 transition-all duration-300 group"
                >
                  <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-indigo-400" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-3 bg-white/10 rounded-xl hover:bg-indigo-500/20 transition-all duration-300 group"
                >
                  <Send className="w-6 h-6 text-gray-400 group-hover:text-indigo-400" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-3 bg-white/10 rounded-xl hover:bg-indigo-500/20 transition-all duration-300 group"
                >
                  <Mail className="w-6 h-6 text-gray-400 group-hover:text-indigo-400" />
                </motion.a>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 text-center">
              <p className="text-gray-400">© 2025 Henok Fekade. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
