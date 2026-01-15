export default function Experience() {
  const experiences = [
    {
      role: "Junior Software Engineer",
      company: "e-Tech",
      period: "Aug 2025 - Dec 2025",
      description:
        "Participate in the SACCO system development for Oromia Bank.",
      highlights: ["Angular", "TypeScript", "Postgres", "Java"],
    },
    {
      role: "Fullstack Engineer",
      company: "Ewenet Communication PLC.",
      period: "Jun 2024 - Sep 2024",
      description:
        "Developed and maintained multiple Tour guide system. Implemented responsive designs and improved accessibility compliance.",
      highlights: ["Laravel", "Tailwind CSS", "Postgres"],
    }
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Experience</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-primary font-semibold">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{exp.period}</span>
              </div>
              <p className="text-muted-foreground mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((skill, i) => (
                  <span key={i} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
