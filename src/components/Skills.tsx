import { Badge } from "./ui/badge";
import { motion } from "motion/react";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "Bootstrap", level: 95 },
        { name: "React", level: 90 },
        { name: "Next.js", level: 88 },
        { name: "Tailwind CSS", level: 92 },
        { name: "JavaScript", level: 95 },
        { name: "Vue.js", level: 80 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Laravel", level: 95 },
        { name: "PHP", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "Python", level: 78 },
        { name: "MySQL", level: 90 },
        { name: "PostgreSQL", level: 85 },
      ],
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git", level: 95 },
        { name: "Composer", level: 90 },
        { name: "Docker", level: 85 },
        { name: "AWS", level: 80 },
        { name: "Vercel", level: 90 },
        { name: "Nginx / Apache", level: 88 },
      ],
    },
    {
      title: "Design",
      skills: [
        { name: "Figma", level: 92 },
        { name: "Adobe XD", level: 85 },
        { name: "Photoshop", level: 80 },
        { name: "Illustrator", level: 75 },
        { name: "UI/UX", level: 90 },
        { name: "Responsive Design", level: 95 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-primary uppercase tracking-wider text-sm mb-2">What I do</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="text-primary">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I specialize in building scalable, secure, and high-performing web applications using modern frontend and backend technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="glass-effect p-8 rounded-lg border border-border hover:glow-border transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center">
                <span className="text-primary mr-2">//</span> {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: skillIndex * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-foreground">{skill.name}</span>
                      <span className="text-primary text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.05 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional tech stack badges */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-6">Also experienced with:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Redux",
              "REST APIs",
              "JWT Authentication",
              "Blade Templates",
              "CI/CD",
              "Agile / Scrum",
              "WebSockets",
              "Testing",
            ].map((tech, index) => (
              <Badge
                key={index}
                variant="outline"
                className="px-4 py-2 border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
