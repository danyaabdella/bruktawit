export default function Education() {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of California",
      year: "2019",
      details: "Graduated with honors. Focused on web technologies, algorithms, and software design patterns.",
      gpa: "3.8 GPA",
    },
    {
      degree: "Advanced React Certification",
      school: "Frontend Masters",
      year: "2021",
      details: "Completed advanced course on React patterns, hooks, and performance optimization.",
      gpa: "Completed",
    },
    {
      degree: "Web Accessibility Specialist",
      school: "A11y Project",
      year: "2022",
      details: "Professional certification in WCAG 2.1 standards and accessible web design practices.",
      gpa: "Certified",
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="bg-background border border-border rounded-lg p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                  <p className="text-primary font-semibold">{edu.school}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{edu.year}</span>
              </div>
              <p className="text-muted-foreground text-sm mb-2">{edu.details}</p>
              <p className="text-xs text-primary font-semibold">{edu.gpa}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
