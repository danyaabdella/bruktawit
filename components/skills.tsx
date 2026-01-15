export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend Frameworks",
      skills: ["React", "Next.js", "Vue.js", "Svelte", "Angular"],
    },
    {
      category: "Languages & Tools",
      skills: ["TypeScript", "JavaScript", "HTML5", "CSS3", "Git"],
    },
    {
      category: "Styling & UI",
      skills: ["Tailwind CSS", "SASS", "styled-components", "Figma", "Material UI"],
    },
    {
      category: "Backend & Databases",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase"],
    },
    {
      category: "Performance & Testing",
      skills: ["Web Performance", "Jest", "React Testing Library", "Lighthouse", "Accessibility"],
    },
    {
      category: "Tools & DevOps",
      skills: ["Webpack", "Vite", "Docker", "CI/CD", "Vercel"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <h3 className="font-bold text-foreground mb-4 text-lg">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                  >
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
