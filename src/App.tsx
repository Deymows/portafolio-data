import { useState } from 'react';
import { 
  Database, 
  Code2, 
  BarChart3, 
  Mail, 
  ExternalLink, 
  Download, 
  Terminal,
  Layers,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { PROFILE, SKILLS, PROJECTS, EXPERIENCE, type Project } from './data/portafolioData';
const GithubIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);
export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Data Engineering', 'Data Analytics', 'Machine Learning'];

  const filteredProjects = selectedCategory === 'Todos'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Barra de navegación superior fija (sticky) */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-mono text-lg font-bold text-white">
            <Terminal className="h-5 w-5 text-cyan-400" />
            <span>elian<span className="text-cyan-400">.data</span></span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate-400 md:flex">
            <a href="#stack" className="transition hover:text-cyan-400">Stack</a>
            <a href="#proyectos" className="transition hover:text-cyan-400">Proyectos</a>
            <a href="#experiencia" className="transition hover:text-cyan-400">Trayectoria</a>
            <a href="#contacto" className="transition hover:text-cyan-400">Contacto</a>
          </nav>
          <a
            href={PROFILE.cvUrl}
            download
            className="flex items-center gap-2 rounded-lg bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400 ring-1 ring-cyan-500/30 transition hover:bg-cyan-500/20"
          >
            <Download className="h-4 w-4" />
            <span>Descargar CV</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Sección Principal (Hero) */}
        <section className="py-20 md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 mb-6">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            Disponible para roles en Data & Software Engineering
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {PROFILE.name}
          </h1>
          <h2 className="mt-3 text-2xl font-semibold text-cyan-400 sm:text-3xl">
            {PROFILE.role}
          </h2>
          
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            {PROFILE.bio}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4 text-slate-400" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Ver Proyectos de Datos
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </section>

        {/* Sección de Tecnologías */}
        <section id="stack" className="border-t border-slate-800/80 py-16">
          <div className="flex items-center gap-3 mb-10">
            <Layers className="h-6 w-6 text-cyan-400" />
            <h3 className="text-2xl font-bold text-white">Stack Tecnológico</h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {SKILLS.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-slate-700"
              >
                <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-4">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-950 px-3 py-1.5 font-mono text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sección de Proyectos con Filtro Interactivo */}
        <section id="proyectos" className="border-t border-slate-800/80 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center mb-10">
            <div className="flex items-center gap-3">
              <Database className="h-6 w-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-white">Casos de Estudio & Proyectos</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project: Project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-cyan-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs text-cyan-400">
                      {project.category}
                    </span>
                    <BarChart3 className="h-4 w-4 text-slate-500" />
                  </div>

                  <h4 className="text-lg font-bold text-white mb-4">
                    {project.title}
                  </h4>

                  <div className="space-y-3 text-sm text-slate-400">
                    <div>
                      <span className="font-semibold text-slate-200">Problema: </span>
                      {project.problem}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-200">Arquitectura: </span>
                      <span className="font-mono text-xs text-cyan-300/90">{project.architecture}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-200">Impacto: </span>
                      {project.impact}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-400 border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-cyan-400"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Código Fuente
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium text-cyan-400 transition hover:text-cyan-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Ver Dashboard / Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Sección de Trayectoria */}
        <section id="experiencia" className="border-t border-slate-800/80 py-16">
          <div className="flex items-center gap-3 mb-10">
            <Code2 className="h-6 w-6 text-cyan-400" />
            <h3 className="text-2xl font-bold text-white">Trayectoria & Formación</h3>
          </div>

          <div className="space-y-8 border-l-2 border-slate-800 pl-6 ml-2">
            {EXPERIENCE.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-cyan-400 bg-slate-950" />
                <span className="font-mono text-xs text-cyan-400">{item.period}</span>
                <h4 className="mt-1 text-lg font-bold text-white">{item.role}</h4>
                <p className="text-sm font-medium text-slate-400">{item.organization}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sección de Contacto */}
        <section id="contacto" className="border-t border-slate-800/80 py-20 text-center">
          <h3 className="text-3xl font-bold text-white">¿Hablamos de datos?</h3>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Estoy abierto a oportunidades en Data Engineering, Data Analysis, Backend o proyectos donde pueda aportar valor mediante datos y código.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <Mail className="h-4 w-4" />
              Enviar Correo
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:border-slate-600"
            >
              <LinkedinIcon className="h-4 w-4" />
              Conectar en LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        <p>Construido con React, TypeScript & Tailwind CSS • {new Date().getFullYear()} {PROFILE.name}</p>
      </footer>
    </div>
  );
}

export default App;