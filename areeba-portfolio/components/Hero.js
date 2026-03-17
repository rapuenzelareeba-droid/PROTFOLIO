export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 md:px-12 lg:px-20 pt-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="text-sm uppercase tracking-[0.3em] mb-6 text-[var(--muted)]">
              Full Stack Developer
            </p>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-none mb-6">
              <span className="block text-[var(--fg)]">Areeba</span>
              <span className="block gradient-text">Furqan</span>
            </h1>
            <p className="text-lg md:text-xl max-w-md mb-10 text-[var(--muted)] leading-relaxed">
              Crafting digital experiences with modern technologies. Passionate
              about building beautiful, functional web applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[var(--accent)] text-[var(--accent)] font-semibold uppercase text-sm tracking-wider transition-all hover:bg-[var(--accent)] hover:text-[var(--bg)]"
              >
                View Projects
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[var(--warm)] text-[var(--warm)] font-semibold uppercase text-sm tracking-wider transition-all hover:bg-[var(--warm)] hover:text-[var(--bg)]"
              >
                Let's Talk
              </a>
            </div>
          </div>

          <div className="reveal relative hidden lg:block">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--warm)] opacity-20 blur-3xl"></div>
              <div className="absolute inset-4 rounded-full border border-[var(--border)]"></div>
              <div className="absolute inset-12 rounded-full border border-[var(--accent)] opacity-30"></div>
              <div className="absolute inset-0 flex items-center justify-center floating">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--warm)] p-1">
                  <div className="w-full h-full rounded-full bg-[var(--bg-secondary)] flex items-center justify-center">
                    <span className="font-display text-7xl font-bold gradient-text">
                      AF
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
