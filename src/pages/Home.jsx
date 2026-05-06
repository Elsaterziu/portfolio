const skills = [
  {
    icon: "</>",
    title: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    icon: "{}",
    title: "Backend",
    items: [".NET Web API", "PHP", "Laravel", "REST APIs"],
  },
  {
    icon: "DB",
    title: "Database",
    items: ["MySQL", "SQL Server"],
  },
  {
    icon: "AI",
    title: "Data & AI",
    items: ["Python", "Fuzzy Logic", "Data Engineering", "AI Basics"],
  },
  {
    icon: "⌘",
    title: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Swagger",
      "Postman",
      "Thunder Client",
      "Trello",
    ],
  },
  {
    icon: "⚙",
    title: "Other",
    items: [
      "JWT Authentication",
      "Role-Based Authorization",
      "CRUD",
      "Deployment",
      "API Testing",
    ],
  },
];

const education = [
  {
    title: "Bachelor of Computer Science and Engineering",
    place: "UBT - Higher Education Institution",
    date: "10/2023 - Present",
    detail: "Specialization: Data Engineering & AI",
  },
  {
    title: "High School Diploma",
    place: "Gymnasium - Hasan Nahi",
    date: "09/2020 - 05/2023",
    
  },
];

const courses = [
  {
    title: "Full Stack Development",
    place: "Tectigon Academy",
  },
  {
    title: "Front-End",
    place: "Arra Academy",
  },
  {
    title: "Java",
    place: "Udemy",
  },
];

const projects = [
  {
    title: "SceneCritics",
    category: "Movie Review Platform",
    description:
      "SceneCritics is a role-based movie website developed using HTML, CSS, JavaScript, PHP, and MySQL. The system allows users to register, log in, rate movies, and post comments, while administrators manage movies, users, ratings, and comments through full CRUD operations.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "RBAC"],
    features: [
      "User registration and login",
      "Role-based access control",
      "Movie rating system",
      "Comment system",
      "Admin dashboard",
      "CRUD operations",
      "Relational database structure",
    ],
    github: "https://github.com/Elsaterziu/SceneCritics-web.git",
  },
  {
    title: "FinalsTrack",
    category: "Exam Management System",
    description:
      "FinalsTrack is a full-stack exam management platform built with .NET Core, React, and SQL Server. It allows administrators to manage exams, students, and results, while students can view schedules and grades through a responsive interface.",
    technologies: [
      ".NET Core",
      "React",
      "SQL Server",
      "REST APIs",
      "DTOs",
      "Repository Pattern",
      "GitHub",
      "Trello",
    ],
    features: [
      "Role-based access",
      "Exam management",
      "Student management",
      "Result management",
      "Responsive dashboards",
      "Search and filtering",
      "RESTful APIs",
      "DTOs and repository pattern",
    ],
    github: "https://github.com/Elsaterziu/finalstrack.git",
  },
  {
    title: "E-Clinic",
    category: "Patient & Appointment Management",
   description:
  "E-Clinic is a web-based clinic management system that streamlines patient records, appointment scheduling, and medical data organization through a centralized digital platform.",
    technologies: ["PHP", "HTML", "CSS", "MySQL"],
    features: [
      "Patient registration",
      "Patient updates",
      "Appointment scheduling",
      "Medical records",
      "Login page",
      "Dashboard",
      "Input validation",
      "Duplicate patient prevention",
    ],
    github: "https://github.com/arnisab/E-Clinic.git",
  },
  {
    title: "Event Management System",
    category: "Event Platform",
   description:
  "Event Management System is a full-stack web application for managing and organizing events. Users can browse events, view details, register or cancel participation, and track their activities through a personalized My Events section. The system also includes an interactive assistant that helps users search and filter events by location, date, and preferences.",
    technologies: [
      "React.js",
      "Laravel",
      "MySQL",
      "REST APIs",
      "Authentication",
      "GitHub",
    ],
    features: [
      "Browse events",
      "View event details",
      "Register for events",
      "Cancel participation",
      "My Events section",
      "Admin dashboard",
      "CRUD operations",
      "AI assistant",
    ],
    github: "https://github.com/Elsaterziu/event_management-system.git",
  },
  {
    title: "Temperature Control System",
    category: "AI / Fuzzy Logic Project",
    description:
      "A practical temperature control system built in Python using fuzzy logic. The system reads temperature and temperature change as inputs, evaluates fuzzy rules, and calculates heating power output through defuzzification.",
    technologies: ["Python", "Fuzzy Logic"],
    features: [
      "Temperature input processing",
      "Temperature change processing",
      "Fuzzy rule evaluation",
      "Heating power calculation",
      "Defuzzification",
      "Control behavior simulation",
    ],
    github: "https://github.com/Elsaterziu/temperature-control-system.git",
  },
];

const Home = () => {
  return (
    <main className="bg-[#070b12] text-white">
      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden px-6 pt-28 pb-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.16),transparent_35%)]" />
        <div className="absolute top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 mb-7">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-300 font-mono">
                Open to internships & junior developer roles
              </span>
            </div>

            <p className="text-emerald-400 font-mono text-sm mb-4">
              Hi, I am
            </p>

            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tight leading-none mb-6">
              Elsa{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Terziu
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6">
              Data Engineering & AI Student
            </h2>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10">
              Computer Science and Engineering student focused on{" "}
              <span className="text-white font-semibold">
                full-stack web development
              </span>
              , backend APIs, databases, and practical AI/data projects.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/20"
              >
                View Projects →
              </a>

             

              <a
                href="#contact"
                className="rounded-xl border border-white/10 px-6 py-3 font-semibold text-slate-200 hover:border-emerald-400/50 hover:bg-white/5 transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* PROFILE CARD */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/10 bg-[#0d121c]/80 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>

              <div className="font-mono text-sm text-slate-300 space-y-3">
                <p>
                  <span className="text-emerald-400">const</span>{" "}
                  <span className="text-cyan-300">elsa</span> = {"{"}
                </p>

                <p className="pl-6">
                  name: <span className="text-emerald-300">"Elsa Terziu"</span>,
                </p>

                <p className="pl-6">
                  role:{" "}
                  <span className="text-emerald-300">
                    "Full Stack Developer"
                  </span>
                  ,
                </p>

                <p className="pl-6">
                  field:{" "}
                  <span className="text-emerald-300">
                    "Data Engineering & AI"
                  </span>
                  ,
                </p>

                <p className="pl-6">
                  education:{" "}
                  <span className="text-emerald-300">"Computer Science"</span>,
                </p>

                <p className="pl-6">
                  stack:{" "}
                  <span className="text-emerald-300">
                    ["React", ".NET", "Laravel", "SQL"]
                  </span>
                  ,
                </p>

                <p className="pl-6">
                  goal:{" "}
                  <span className="text-emerald-300">
                    "Internship / Junior Role"
                  </span>
                  ,
                </p>

                <p>{"}"}</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <MiniStat number="5+" label="Featured Projects" />
                <MiniStat number="CSE" label="Student" />
                <MiniStat number="Full Stack" label="Focus" />
                <MiniStat number="AI/Data" label="Specialization" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="01 — About" title="About Me" />

          <div className="grid lg:grid-cols-5 gap-8 mt-10">
            <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-8">
              <div className="space-y-5 text-base md:text-lg text-slate-400 leading-relaxed">
                <p>
                  I am a{" "}
                  <span className="text-white font-semibold">
                    Computer Science and Engineering student at UBT
                  </span>
                  , specializing in{" "}
                  <span className="text-emerald-400 font-semibold">
                    Data Engineering & AI
                  </span>
                  .
                </p>

                <p>
                  I work with React, JavaScript, PHP, .NET Web API, MySQL, and
                  SQL Server. I enjoy building structured web applications with
                  authentication, dashboards, CRUD operations, and clean database
                  design.
                </p>

                <p>
                  My portfolio includes full-stack systems, role-based
                  platforms, clinic and event management applications, and a
                  Python fuzzy logic project.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-[#0d121c] p-7 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest text-emerald-400 font-mono mb-6">
                Quick Facts
              </h3>

              <ul className="space-y-4">
                <FactItem label="Location" value="Ferizaj, Kosovo" />
                <FactItem label="University" value="UBT" />
                <FactItem label="Field" value="Data Engineering & AI" />
                <FactItem label="Focus" value="Full Stack Web" />
                <FactItem label="Languages" value="Albanian · English" />
                <FactItem label="Status" value="Open to work" highlight />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="02 — Skills" title="What I work with" />

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-10">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="group rounded-2xl border border-white/10 bg-[#0d121c] p-4 shadow-lg hover:-translate-y-1 hover:border-emerald-400/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 font-mono text-sm font-bold group-hover:bg-emerald-400 group-hover:text-slate-950 transition">
                    {skill.icon}
                  </div>

                  <h3 className="text-base font-bold">{skill.title}</h3>
                </div>

                <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {skill.items.map((item) => (
                    <li key={item} className="text-xs text-slate-400 font-mono">
                      <span className="text-emerald-400">›</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="03 — Projects" title="Selected Work" />

          <p className="text-base md:text-lg text-slate-400 mt-5 max-w-3xl leading-relaxed">
            Each project includes the project name, extended description,
            technologies, main features, and GitHub link.
          </p>

          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-3xl border border-white/10 bg-[#0d121c] p-6 shadow-xl hover:-translate-y-1 hover:border-emerald-400/40 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                  <div>
                    <p className="text-xs text-emerald-400 font-mono mb-2">
                      {project.category}
                    </p>

                    <h3 className="text-2xl font-bold group-hover:text-emerald-300 transition">
                      {project.title}
                    </h3>
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300 transition"
                  >
                    GitHub ↗
                  </a>
                </div>

                <p className="text-sm md:text-base text-slate-400 leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="mb-5">
                  <h4 className="text-sm font-bold text-white mb-3">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white mb-3">
                    Main Features
                  </h4>

                  <ul className="grid sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-sm text-slate-400 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                      >
                        <span className="text-emerald-400">›</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        className="px-6 py-16 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="04 — Education" title="Education & Training" />

          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            <div className="rounded-3xl border border-white/10 bg-[#0d121c] p-6 shadow-xl">
              <div className="space-y-5">
                {education.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-white/10 pb-6 last:border-0 last:pb-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <h4 className="font-bold text-white">{item.title}</h4>

                      <span className="text-sm text-emerald-400 font-mono">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-slate-400">{item.place}</p>
                    <p className="text-sm text-slate-500 mt-2">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0d121c] p-6 shadow-xl">
              <div className="grid sm:grid-cols-2 gap-4">
                {courses.map((course) => (
                  <div
                    key={course.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-emerald-400/40 transition"
                  >
                    <p className="font-bold text-white">{course.title}</p>
                    <p className="text-sm text-slate-400 mt-1">
                      {course.place}
                    </p>
                  </div>
                ))}
              </div>

            
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto text-center">
          <SectionTitle eyebrow="05 — Contact" title="Let's connect" centered />

          <p className="text-base md:text-lg text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            I am open to internships, junior developer roles, and collaboration
            opportunities. Feel free to contact me.
          </p>

          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0d121c] p-7 md:p-8 shadow-2xl">
            <div className="grid sm:grid-cols-3 gap-5 text-left">
              <ContactCard
                label="Email"
                value="elsa.terziu2@gmail.com"
                href="mailto:elsa.terziu2@gmail.com"
              />

              <ContactCard
                label="Phone"
                value="+383 45 598 774"
                href="tel:+38345598774"
              />

              <ContactCard
                label="Location"
                value="Ferizaj, Kosovo"
                href="#contact"
              />
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-5">
                Find me online
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <SocialLink
                  href="mailto:elsa.terziu2@gmail.com"
                  label="Email"
                />

                <SocialLink
                  href="https://www.linkedin.com/in/elsaterziu/"
                  label="LinkedIn"
                />

                <SocialLink href="https://github.com/Elsaterziu" label="GitHub" />

                <SocialLink href="/ElsaTerziuResume.pdf" label="CV / Resume" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const SectionTitle = ({ eyebrow, title, centered = false }) => {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="text-sm font-mono uppercase tracking-wider text-emerald-400 mb-3">
        {eyebrow}
      </p>

      <h2 className="text-4xl md:text-5xl font-black tracking-tight">
        {title}
      </h2>
    </div>
  );
};

const FactItem = ({ label, value, highlight = false }) => {
  return (
    <li className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>

      <span
        className={
          highlight
            ? "text-sm text-emerald-400 font-semibold"
            : "text-sm text-white font-semibold"
        }
      >
        {value}
      </span>
    </li>
  );
};

const MiniStat = ({ number, label }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-lg font-black text-emerald-300">{number}</p>
      <p className="text-xs text-slate-500 mt-1">{label}</p>
    </div>
  );
};

const ContactCard = ({ label, value, href }) => {
  return (
    <a
      href={href}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-emerald-400/40 hover:bg-white/[0.05] transition"
    >
      <p className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
        {label}
      </p>

      <p className="font-semibold text-white break-words">{value}</p>
    </a>
  );
};

const SocialLink = ({ href, label }) => {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : "_self"}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="rounded-full border border-white/10 px-5 py-2 text-sm text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-emerald-400/5 transition"
    >
      {label}
    </a>
  );
};

export default Home;