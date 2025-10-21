import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import engagementImage from "../../public/engagement.png";
import ecommerceImage from "../../public/ecommerce.jpg";
import rapBattleImage from "../../public/rapBattle.png";



export function Projects() {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    { title: "E-Commerce Platform", description: "A full-stack e-commerce solution with user authentication, payment processing, and admin dashboard. Built with React, Node.js, and Stripe integration.", image:ecommerceImage, technologies: ["React", "Node.js", "MongoDB", "Stripe"], liveUrl: "#", githubUrl: "#" }, 
    { title: "Weather Dashboard", description: "A beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics. Responsive design for all devices.", image: "https://images.unsplash.com/photo-1705077031869-51b60754302a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwbW9iaWxlJTIwYXBwfGVufDF8fHx8MTc2MDcyODEwNHww&ixlib=rb-4.1.0&q=80&w=1080", technologies: ["React", "TypeScript", "OpenWeather API", "Chart.js"], liveUrl: "#", githubUrl: "#" },
    { title: "Portfolio Website", description: "A modern, responsive portfolio website for a creative agency. Features smooth animations, optimized performance, and CMS integration.", image: "https://images.unsplash.com/photo-1760071744047-5542cbfda184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRmb2xpbyUyMGRlc2lnbnxlbnwxfHx8fDE3NjA3MjgxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080", technologies: ["React", "Sanity CMS", "Motion", "Vercel"], liveUrl: "#", githubUrl: "#" },
    { title: "Learning Management System", description: "An educational platform with course management, video streaming, progress tracking, and interactive quizzes. Built for online education.", image: "https://images.unsplash.com/photo-1588912914074-b93851ff14b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMHBsYXRmb3JtfGVufDF8fHx8MTc2MDcxOTgxNHww&ixlib=rb-4.1.0&q=80&w=1080", technologies: ["React", "Django", "PostgreSQL", "AWS S3"], liveUrl: "#", githubUrl: "#" }, 
    { title: "Social Media Dashboard", description: "A comprehensive social media management tool with analytics, post scheduling, and multi-platform integration. Helps brands manage their online presence.", image: "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NjA3MDg2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080", technologies: ["React", "Node.js", "GraphQL", "MongoDB"], liveUrl: "#", githubUrl: "#" },
    {
      title: "Task Management System",
      description:
        "Multi-tenant SaaS platform for project and team management with drag-and-drop tasks, real-time notifications, and analytics.",
      technologies: ["Laravel", "Bootstrap", "MySQL", "Tailwind CSS", "Chart.js"],
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Employee Management System",
      description:
        "HR platform for attendance, payroll, and performance tracking with a React.js dashboard and FastAPI backend.",
      technologies: ["React.js", "FastAPI", "MySQL", "JWT", "Docker", "Chart.js"],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Social Mark Software",
      description:
        "Marketing automation platform for social media scheduling, bulk messaging, and analytics reporting.",
      technologies: ["Laravel", "MySQL", "REST APIs", "Bootstrap"],
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Engagement Software",
      description:
        "Dental clinic management app for handling appointments, complaints, and automated notifications.",
      technologies: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
      image: engagementImage,
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Rap Battle or Die",
      description:
        "Live-streaming app for rap enthusiasts; includes REST APIs, admin panel, and Firebase push notifications.",
      technologies: ["Laravel", "MySQL", "Firebase", "Ajax", "Bootstrap"],
      image:rapBattleImage,
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Appointments Now",
      description:
        "Appointment scheduling platform for multiple industries with booking, notifications, and admin management.",
      technologies: ["Laravel", "MySQL", "JavaScript", "Bootstrap", "Firebase"],
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Web Novel Reading App",
      description:
        "Reading and audiobook platform with API-driven library management and push notifications.",
      technologies: ["Laravel", "MySQL", "Firebase"],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-30"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-primary uppercase tracking-wider text-sm mb-2">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for creating exceptional web experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="glass-effect border border-border rounded-lg overflow-hidden hover:glow-border transition-all duration-300 h-full flex flex-col">
                <div className="relative overflow-hidden h-48">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-3">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 flex-1 text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="outline" 
                        className="text-xs border-primary/30 text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => setShowAll(!showAll)}
            className="border-primary/30 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary px-8"
          >
            {showAll ? "Show Less" : "View All Projects"}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
