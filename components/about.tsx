export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate frontend developer with 1+ years of experience building engaging, user-centric digital
              experiences. My journey began with a curiosity about how things work on the web, which evolved into a deep
              expertise in modern frontend technologies.
            </p>
            <p>
              I specialize in creating accessible, performant interfaces that users love. My approach combines
              thoughtful design principles with solid engineering practices. I'm particularly passionate about web
              performance optimization, accessibility standards, and building reusable component systems.
            ? </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, or designing graphics.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-foreground mb-2">📍 Location</h3>
              <p className="text-sm text-muted-foreground">Addis Ababa, Ethiopia</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-foreground mb-2">💼 Experience</h3>
              <p className="text-sm text-muted-foreground">1+ Years</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-foreground mb-2">🚀 Available For</h3>
              <p className="text-sm text-muted-foreground">New Opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
