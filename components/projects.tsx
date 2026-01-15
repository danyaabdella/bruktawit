import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform with real-time inventory management, payment processing, and advanced search capabilities.",
      technologies: ["React", "Next.js", "TypeScript", "Stripe", "Prisma"],
      link: "#",
      image: "/e-commerce-platform-shopping-website.jpg",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Interactive data visualization dashboard with real-time metrics, custom reports, and data export functionality.",
      technologies: ["React", "D3.js", "Recharts", "Node.js", "PostgreSQL"],
      link: "#",
      image: "/analytics-dashboard-charts-graphs.jpg",
    },
    {
      title: "Project Management App",
      description:
        "Collaborative project management tool with drag-and-drop kanban boards, team chat, and file sharing.",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS", "Socket.io"],
      link: "#",
      image: "/project-management-kanban-collaboration.jpg",
    },
    {
      title: "Content Management System",
      description: "Headless CMS with flexible content models, API-first architecture, and powerful admin interface.",
      technologies: ["Next.js", "GraphQL", "MongoDB", "Vercel"],
      link: "#",
      image: "/content-management-system-cms-admin.jpg",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Link key={index} href={project.link} className="group">
              <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 h-full">
                <div className="overflow-hidden h-48 bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2 group-hover:text-primary transition-colors">
                      {project.title}
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="#contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
