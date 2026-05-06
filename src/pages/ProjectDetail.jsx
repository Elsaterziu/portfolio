import { getProject, projects } from "../data/projects";

const ProjectDetail = () => {
  const slug = window.location.pathname.split("/").pop();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-slate-950 text-white">
        <h1 className="text-3xl font-bold mb-4">Project not found</h1>

        <a
          href="/#projects"
          className="rounded-xl border border-white/10 px-5 py-3 text-slate-300 hover:text-white hover:bg-white/10 transition"
        >
          ← Back to projects
        </a>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-slate-950 to-purple-900/20 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 md:px-12 py-28">
        <a
          href="/#projects"
          className="inline-flex mb-8 text-sm text-slate-400 hover:text-white transition"
        >
          ← Back to projects
        </a>

        <p className="font-mono text-sm text-blue-400 mb-3 tracking-wider">
          {project.year} — Case Study
        </p>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          {project.title}
        </h1>

        <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
          {project.longDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-slate-300 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 transition shadow-lg shadow-blue-600/30"
          >
            Live Demo ↗
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-xl border border-white/10 px-6 py-3 font-medium text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            View Code
          </a>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl mb-12 bg-white/5">
          <img
            src={project.cover}
            alt={`${project.title} screenshot`}
            className="w-full h-auto"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <InfoCard title="Role" value={project.role} />
          <InfoCard title="Year" value={project.year} />
          <InfoCard title="Stack" value={project.tech.join(" · ")} />
        </div>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Key Features
          </h2>

          <ul className="grid sm:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 text-slate-300 bg-white/5 border border-white/10 rounded-xl p-4"
              >
                <span className="text-blue-400 font-mono">›</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Challenges
          </h2>

          <p className="text-slate-300 leading-relaxed">
            {project.challenges}
          </p>
        </section>

        {project.gallery && project.gallery.length > 1 && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Gallery
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {project.gallery.map((src, index) => (
                <div
                  key={index}
                  className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-xl"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${index + 1}`}
                    loading="lazy"
                    className="w-full h-auto"
                  />

                  <p className="font-mono text-xs text-slate-400 text-center py-3">
                    {index + 1} / {project.gallery.length}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <a
            href="/#projects"
            className="text-slate-400 hover:text-white transition"
          >
            ← All projects
          </a>

          <a
            href={`/projects/${nextProject.slug}`}
            className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 transition"
          >
            Next: {nextProject.title} →
          </a>
        </div>
      </div>
    </main>
  );
};

const InfoCard = ({ title, value }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
      <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">
        {title}
      </h3>

      <p className="text-sm text-slate-200">{value}</p>
    </div>
  );
};

export default ProjectDetail;