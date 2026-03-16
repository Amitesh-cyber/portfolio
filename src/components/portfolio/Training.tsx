import { Award, BookOpen } from "lucide-react";

const certificates = [
  { name: "Social Networking (NEPTL)", date: "Nov '25" },
  { name: "The Bits and Bytes of Computer Networking (Google)", date: "Apr '25" },
  { name: "Introduction to Hardware and Operating Systems (IBM)", date: "Jun '25" },
  { name: "Computer Programming (Neolocal)", date: "Mar '24" },
  { name: "Data Structures and Algorithms (Neolocal)", date: "Feb '24" },
  { name: "Responsive Web Design (Freedcamp)", date: "Nov '23" },
];

export function Training() {
  return (
    <section id="training" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-heading mb-3">Learning Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Training &amp; <span className="text-gradient-primary">Certificates</span>
          </h2>
        </div>

        {/* Training */}
        <div className="card-glass rounded-2xl p-8 mb-8 hover:border-primary/40 transition-all">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <BookOpen size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Summer Training Program – CSE Pathshala</h3>
              <p className="text-muted-foreground text-sm font-mono">Jun '25 – Jul '25</p>
            </div>
          </div>
          <ul className="space-y-3">
            {[
              "Completed certified training on Data Structures & Algorithms using C/C++",
              "Gained practical experience in algorithm design and time complexity",
              "Implemented key DSA concepts through coding exercises and mini tasks",
              "Enhanced debugging skills with clean, modular coding practices",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                {point}
              </li>
            ))}
          </ul>
          <div className="flex gap-2 mt-5">
            {["C", "C++", "DSA"].map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded-md font-mono bg-primary/10 text-primary border border-primary/20">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Award size={20} className="text-accent" />
            <h3 className="text-lg font-semibold text-foreground">Certificates Earned</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificates.map((cert) => (
              <div
                key={cert.name}
                className="card-glass rounded-xl p-5 flex items-center gap-4 hover:border-accent/40 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Award size={18} className="text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground leading-snug">{cert.name}</p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8 card-glass rounded-2xl p-8 hover:border-primary/40 transition-all">
          <h3 className="text-lg font-bold text-foreground mb-5">🏆 Achievements</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-primary font-mono mb-1">150+</div>
              <p className="text-sm text-muted-foreground">LeetCode Problems Solved</p>
            </div>
            <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-accent font-mono mb-1">#43</div>
              <p className="text-sm text-muted-foreground">Ranked in Food Donation Website</p>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-primary font-mono mb-1">🎯</div>
              <p className="text-sm text-muted-foreground">College Hackathon Participant</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
