export default function Home() {
  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:ring-2 focus:ring-ring"
          >
            Skip to main content
          </a>
          <span className="text-lg font-semibold tracking-tight">
            Ilyas El Moch
          </span>
          <nav aria-label="Primary">
            <ul className="flex items-center gap-1">
              <li>
                <a
                  href="#about"
                  className="inline-flex min-h-touch-target min-w-touch-target items-center justify-center rounded px-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="inline-flex min-h-touch-target min-w-touch-target items-center justify-center rounded px-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="inline-flex min-h-touch-target min-w-touch-target items-center justify-center rounded px-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="inline-flex min-h-touch-target min-w-touch-target items-center justify-center rounded px-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <section
          id="hero"
          className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg"
        >
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            TODO: Hero
          </h1>
          <p className="mt-6 max-w-prose text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            TODO: hero content pending controlled content packet.
          </p>
        </section>

        <section
          id="credibility"
          className="border-t border-border"
        >
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: Credibility / proof strip
            </h2>
          </div>
        </section>

        <section id="about" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: About
            </h2>
          </div>
        </section>

        <section id="projects" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: Featured projects
            </h2>
          </div>
        </section>

        <section id="systems" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: Backend systems thinking
            </h2>
          </div>
        </section>

        <section id="skills" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: Skills
            </h2>
          </div>
        </section>

        <section id="workflow" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: Development workflow
            </h2>
          </div>
        </section>

        <section id="contact" className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-section-sm sm:px-6 sm:py-section-md lg:px-8 lg:py-section-lg">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              TODO: Contact
            </h2>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">TODO: footer content</p>
        </div>
      </footer>
    </>
  );
}
