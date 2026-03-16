import { Github, Linkedin, Mail, Phone, Download, ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import profilePic from "@/assets/profile.jpeg";


export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/75" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-float"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 card-glass px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
          <span className="section-heading text-xs">Available for Opportunities</span>
        </div>

        {/* Profile photo */}
        <img
          src={profilePic}
          alt="Profile"
          className="mx-auto mb-6 w-40 h-40 rounded-full object-cover border-4 border-primary/50 shadow-lg"
        />

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
          <span className="text-foreground">Amitesh Kumar</span>
          <br />
          <span className="text-gradient-primary">Singh</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-3 font-mono">
          &lt; CSE Student &amp; AI/ML Developer /&gt;
        </p>

        <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          B.Tech Computer Science student at{" "}
          <span className="text-primary">Lovely Professional University</span>, passionate
          about building intelligent systems and full-stack web applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-all glow-cyan"
          >
            View Projects
          </a>
          <a
            href="/Amitesh_Resume.pdf"
            download
            className="flex items-center gap-2 card-glass text-foreground px-8 py-3 rounded-xl font-semibold hover:border-primary transition-all"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 mb-16">
          <a
            href="https://github.com/Amitesh-cyber/AMITESH"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass p-3 rounded-xl hover:border-primary hover:text-primary transition-all"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/amitesh-kumar-singh-rajput"
            target="_blank"
            rel="noopener noreferrer"
            className="card-glass p-3 rounded-xl hover:border-primary hover:text-primary transition-all"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:kumaradith786@gmail.com"
            className="card-glass p-3 rounded-xl hover:border-primary hover:text-primary transition-all"
          >
            <Mail size={20} />
          </a>
          <a
            href="tel:+917696724233"
            className="card-glass p-3 rounded-xl hover:border-primary hover:text-primary transition-all"
          >
            <Phone size={20} />
          </a>
        </div>

        {/* Scroll indicator */}
        <a href="#skills" className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <span className="text-xs font-mono">Scroll to explore</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
