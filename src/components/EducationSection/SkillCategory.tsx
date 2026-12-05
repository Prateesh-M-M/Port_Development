import { motion, AnimatePresence } from "framer-motion";
import {
  Server,
  Code2,
  Crown,
  Brain,
  Workflow,
  HeartHandshake,
  Lightbulb,
  Users,
  Rocket,
  Palette,
  PenTool,
  Search,
  Layers,
} from "lucide-react";

export default function ProfessionalProfile() {
  const technicalSkills = [
    {
      name: "UI/UX Design",
      level: 95,
      icon: Palette,
      color: "text-cyan-400",
      bar: "from-cyan-400 to-blue-500",
      glow: "shadow-[0_0_12px_rgba(34,211,238,0.45)]",
    },
    {
      name: "Figma & Prototyping",
      level: 94,
      icon: PenTool,
      color: "text-fuchsia-400",
      bar: "from-fuchsia-500 to-violet-500",
      glow: "shadow-[0_0_12px_rgba(217,70,239,0.45)]",
    },
    {
      name: "User Research & Usability Testing",
      level: 90,
      icon: Search,
      color: "text-emerald-400",
      bar: "from-emerald-400 to-teal-500",
      glow: "shadow-[0_0_12px_rgba(52,211,153,0.45)]",
    },
    {
      name: "Design Systems",
      level: 88,
      icon: Layers,
      color: "text-amber-400",
      bar: "from-amber-400 to-orange-500",
      glow: "shadow-[0_0_12px_rgba(251,146,60,0.45)]",
    },
    {
      name: "HTML / CSS / JavaScript",
      level: 82,
      icon: Code2,
      color: "text-sky-400",
      bar: "from-sky-400 to-indigo-500",
      glow: "shadow-[0_0_12px_rgba(99,102,241,0.45)]",
    },
    {
      name: "AI & HCI",
      level: 85,
      icon: Brain,
      color: "text-rose-400",
      bar: "from-rose-400 to-pink-500",
      glow: "shadow-[0_0_12px_rgba(244,63,94,0.45)]",
    },
  ];

  const softSkills = [ 
    { name: "UX Management", icon: Crown, color: "text-amber-400 border-amber-500/30 bg-amber-500/10" }, 
    { name: "Design Thinking", icon: Lightbulb, color: "text-purple-400 border-purple-500/30 bg-purple-500/10" }, 
    { name: "Problem Solving", icon: Brain, color: "text-sky-400 border-sky-500/30 bg-sky-500/10" }, 
    { name: "Stakeholder Collaboration", icon: Users, color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" }, 
    { name: "Leadership & Mentorship", icon: HeartHandshake, color: "text-rose-400 border-rose-500/30 bg-rose-500/10" }, 
    { name: "Strategic Thinking", icon: Workflow, color: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" }, 

  ];

  return (
    <motion.section
      id="skills"
      className="space-y-8"
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.3 },
      }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
          <Code2 className="w-5 h-5" />
        </div>
        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">Expertise & Skills</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Technical Skills */}
        <div className="glass-panel p-8 rounded-[2rem] border border-foreground/15 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/60">
            <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" /> Technical Arsenal
            </h4>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
              Proficiency
            </span>
          </div>

          <div className="space-y-6">
            {technicalSkills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div key={i} className="space-y-2.5">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-foreground flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-foreground/5 border border-foreground/10">
                        <Icon className={`w-4 h-4 ${skill.color}`} />
                      </div>
                      {skill.name}
                    </span>
                    <span className="font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full text-xs border border-primary/20">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-muted/60 rounded-full overflow-hidden border border-border/40 p-[1px]">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.bar} ${skill.glow} rounded-full relative`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/90 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Soft Skills & Traits */}
        <div className="glass-panel p-8 rounded-[2rem] border border-foreground/15 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/60">
              <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" /> Professional Traits
              </h4>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
                Core Competencies
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {softSkills.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: i * 0.08 }}
                      viewport={{ once: true }}
                      className={`px-4 py-2.5 rounded-2xl border text-sm font-semibold flex items-center gap-2 shadow-sm hover:scale-105 transition-transform cursor-default ${skill.color}`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-border/60">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 via-purple-500/5 to-transparent border border-primary/20 flex items-start gap-3.5 shadow-sm">
              <div className="p-2 rounded-xl bg-primary/20 text-primary shrink-0 mt-0.5">
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-foreground font-bold text-sm block mb-0.5">
                  Curious Designer & Continuous Learner
                </strong>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Continously exploring UX, HCI, Accessibility, AI and emerging techonologies to create more meaningful and inclusive digital experiences 
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
