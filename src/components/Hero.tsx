import { Button } from "./ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import profileImage from "../../public/profile.jpg";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 gradient-mesh">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-primary uppercase tracking-wider text-sm">Welcome to my portfolio</p>
                <h1 className="text-6xl md:text-7xl font-bold text-foreground leading-tight">
                  I'm <span className="text-primary glitch-effect">Tosseq</span>
                  <br />
                  <span className="text-5xl md:text-6xl text-muted-foreground">Naqvi</span>
                </h1>
              </div>

              <p className="text-xl text-muted-foreground max-w-lg">
                A <span className="text-primary">Full-Stack Developer</span> passionate about creating
                beautiful, responsive web applications with modern technologies.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => scrollToSection('projects')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 group px-8"
                >
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary px-8"
                >
                  <a href="/toseeq-Resume.pdf" download="Tosseq-Naqvi-CV.pdf">
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </a>
                </Button>

              </div>

              {/* Social links */}
              <div className="flex gap-4 pt-6">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg glass-effect flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 border border-border"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg glass-effect flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 border border-border"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="mailto:alex@example.com"
                  className="w-12 h-12 rounded-lg glass-effect flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 border border-border"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right side - Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="relative">
              {/* Profile image container */}
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Rotating border effect - circular */}
                <div className="absolute inset-0 border-2 border-primary/30 rounded-full rotate-6 glow-border"></div>
                <div className="absolute inset-4 border border-primary/20 rounded-full -rotate-6"></div>

                {/* Image container with glassmorphism - circular */}
                <div className="absolute inset-8 rounded-full overflow-hidden glass-effect border-2 border-primary/40 group relative">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>

                  {/* Profile image */}
                  <img
                    src={profileImage}
                    alt="Tosseq Naqvi"
                    style={{ width: "70%", height: "auto" }}
                    className="object-cover object-center mx-auto rounded-full"
                  />


                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-full shadow-[0_0_50px_rgba(11,255,150,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Stats badge - positioned outside */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass-effect border border-primary/30 rounded-full px-6 py-3 backdrop-blur-md bg-background/80 hover:border-primary/60 transition-all duration-300 group z-10">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">10+</div>
                    <div className="text-xs text-muted-foreground whitespace-nowrap">Projects Completed</div>
                  </div>
                  {/* Glow on hover */}
                  <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-full float-animation backdrop-blur-sm border border-primary/30"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-primary/20 rounded-full float-animation backdrop-blur-sm border border-primary/30" style={{ animationDelay: '1s' }}></div>

                {/* Additional decorative circles */}
                <div className="absolute top-1/4 -left-8 w-3 h-3 bg-primary rounded-full opacity-60"></div>
                <div className="absolute top-3/4 -right-8 w-2 h-2 bg-primary rounded-full opacity-40"></div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
          onClick={() => scrollToSection('about')}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <span className="text-sm">Scroll Down</span>
            <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}