import { Github, Linkedin, Mail, Phone, Download } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="section-heading mb-3">Get In Touch</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's <span className="text-gradient-primary">Connect</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed">
          I'm actively looking for internships and entry-level opportunities in AI/ML and Full-Stack development.
          Feel free to reach out — I'd love to connect!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-lg mx-auto">
          <a
            href="mailto:kumaradith786@gmail.com"
            className="card-glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-all group"
          >
            <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:glow-cyan transition-all">
              <Mail size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground mb-0.5">Email</p>
              <p className="text-sm font-medium text-foreground">kumaradith786@gmail.com</p>
            </div>
          </a>

          <a
            href="tel:+917696724233"
            className="card-glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-all group"
          >
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Phone size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground mb-0.5">Phone</p>
              <p className="text-sm font-medium text-foreground">+91 7696724233</p>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/amitesh-kumar-singh-rajput"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-all group"
          >
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Linkedin size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground mb-0.5">LinkedIn</p>
              <p className="text-sm font-medium text-foreground">amitesh-kumar-singh-rajput</p>
            </div>
          </a>

          <a
            href="https://github.com/Amitesh-cyber/AMITESH"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-all group"
          >
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Github size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground mb-0.5">GitHub</p>
              <p className="text-sm font-medium text-foreground">Amitesh-cyber/AMITESH</p>
            </div>
          </a>
        </div>

        <a
          href="/Amitesh_Resume.pdf"
          download
          className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all glow-cyan"
        >
          <Download size={22} />
          Download My Resume
        </a>
      </div>

      <div className="mt-20 pt-8 border-t border-border text-center text-muted-foreground text-sm">
        <p className="font-mono">
          &lt; Built with ❤️ by{" "}
          <span className="text-primary">Amitesh Kumar Singh</span> /&gt;
        </p>
      </div>
    </section>
  );
}
