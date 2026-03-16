const skillGroups = [
  {
    category: "Languages",
    icon: "💻",
    skills: ["Java", "Python", "C", "C++", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    icon: "⚙️",
    skills: ["Flask", "Django", "NumPy", "Pandas", "TensorFlow", "Matplotlib"],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    skills: ["MySQL", "VS Code", "Git", "GitHub", "SQL"],
  },
  {
    category: "Soft Skills",
    icon: "🧠",
    skills: ["Problem-Solving", "Project Management", "Adaptability"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-heading mb-3">What I Know</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Skills &amp; <span className="text-gradient-primary">Expertise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="card-glass rounded-2xl p-8 hover:border-primary/40 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-lg font-semibold text-foreground">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* LeetCode Achievement */}
        <div className="mt-8 card-glass rounded-2xl p-6 flex items-center gap-4 border-primary/20 hover:border-primary/50 transition-all">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl flex-shrink-0">
            🏆
          </div>
          <div>
            <p className="font-semibold text-foreground">LeetCode Achiever</p>
            <p className="text-muted-foreground text-sm">Solved 150+ problems — strong algorithmic thinking and DSA fundamentals</p>
          </div>
          <div className="ml-auto">
            <span className="text-primary font-mono font-bold text-xl">150+</span>
          </div>
        </div>
      </div>
    </section>
  );
}
