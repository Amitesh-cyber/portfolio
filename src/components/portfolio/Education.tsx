import { GraduationCap, MapPin } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology – Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2023 – Present",
    score: "CGPA: 6.10",
    scoreLabel: "Current CGPA",
    primary: true,
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Kendriya Vidyalaya No. 2, Halwara",
    location: "Ludhiana, Punjab",
    period: "Apr '22 – Mar '23",
    score: "60.4%",
    scoreLabel: "Percentage",
    primary: false,
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-heading mb-3">Academic Background</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient-primary">Education</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent hidden sm:block" />

          <div className="space-y-8">
            {education.map((edu) => (
              <div key={edu.degree} className="relative sm:pl-16">
                {/* Timeline dot */}
                <div className={`absolute left-0 top-8 w-12 h-12 rounded-full flex items-center justify-center hidden sm:flex ${
                  edu.primary ? "bg-primary/20 border-2 border-primary glow-cyan" : "bg-accent/20 border-2 border-accent"
                }`}>
                  <GraduationCap size={20} className={edu.primary ? "text-primary" : "text-accent"} />
                </div>

                <div className={`card-glass rounded-2xl p-8 hover:border-primary/40 transition-all ${
                  edu.primary ? "border-primary/20" : ""
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">{edu.degree}</h3>
                      <p className={`font-semibold ${edu.primary ? "text-primary" : "text-accent"}`}>
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-2xl font-bold font-mono ${edu.primary ? "text-primary" : "text-accent"}`}>
                        {edu.score}
                      </div>
                      <p className="text-xs text-muted-foreground">{edu.scoreLabel}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin size={13} />
                      {edu.location}
                    </div>
                    <div className="font-mono">{edu.period}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
