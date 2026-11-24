const GITHUB_PROFILE = "https://github.com/Elsaterziu";

const skills = [
  {
    icon: "Py",
    title: "Programming",
    description:
      "Languages I use for backend logic, data processing and algorithmic problem-solving.",
    items: ["Python", "Java", "PHP", "JavaScript", "SQL"],
  },
  {
    icon: "AI",
    title: "Data & AI",
    description:
      "Cleaning and analysing datasets, visualising results and training and evaluating machine learning models.",
    items: [
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "Jupyter Notebook",
      "Data Cleaning",
      "Data Analysis",
      "ML Models",
      "NLP / TF-IDF",
    ],
  },
  {
    icon: "{}",
    title: "Backend",
    description:
      "Building secure REST APIs with authentication, authorization and a clean layered architecture.",
    items: [
      "Laravel",
      ".NET Core",
      ".NET Web API",
      "Flask",
      "REST APIs",
      "JWT / Sanctum",
      "Role-Based Access",
      "Entity Framework",
    ],
  },
  {
    icon: "</>",
    title: "Frontend",
    description:
      "Responsive, component-based interfaces connected to backend APIs.",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    icon: "DB",
    title: "Databases",
    description:
      "Designing relational schemas, writing queries and managing data with ORMs.",
    items: ["MySQL", "SQL Server", "Relational Design", "CRUD"],
  },
  {
    icon: "⌘",
    title: "Tools",
    description:
      "Version control, API testing and project organisation in team environments.",
    items: ["Git", "GitHub", "Trello", "VS Code", "Postman", "Swagger"],
  },
];

const softSkills = [
  "Communication",
  "Organization",
  "Time management",
  "Teamwork",
  "Problem-solving",
  "Flexibility",
];

const experience = [
  {
    company: "Tectigon Academy",
    role: "Full Stack Developer Intern",
    type: "Training & Internship",
    date: "Jan 2026 – Mar 2026",
    summary:
      "A three-month full-stack development training and internship where I worked on both the frontend and the backend of real web applications, following a professional workflow with Git, code reviews and task boards.",
    points: [
      "Completed a structured three-month program covering frontend and backend development from planning to delivery.",
      "Developed and integrated web application features using React.js on the frontend and Laravel with MySQL on the backend.",
      "Implemented REST APIs, user authentication, CRUD operations and role-based access control so that admins and regular users see and can do different things.",
      "Built the Event Management System as the main project of the program, including an admin dashboard and an interactive assistant for event discovery.",
    ],
    tech: ["React.js", "Laravel", "MySQL", "REST APIs", "Sanctum", "Git"],
  },
];

const education = [
  {
    title: "Bachelor of Computer Science and Engineering",
    place: "UBT – Higher Education Institution",
    date: "Oct 2023 – Dec 2026",
    detail:
      "Focus on Data Engineering and Artificial Intelligence: machine learning, data analysis, databases, software engineering and web development.",
  },
  {
    title: "High School Diploma",
    place: 'Gymnasium "Hasan Nahi"',
    date: "Sep 2020 – May 2023",
  },
];

const certificates = [
  { title: "Full Stack Development", place: "Tectigon Academy" },
  { title: "Front-End Development", place: "Arra Academy" },
  { title: "Java", place: "Udemy" },
  { title: "Generative AI for Everyone", place: "Coursera" },
];

const projects = [
  {
    title: "Disease Prediction Based on Symptoms",
    category: "Machine Learning · NLP · Full Stack",
    highlight: "98.84% test accuracy",
    description: [
      "An intelligent web application that predicts possible diseases from the symptoms a user describes in free text. The goal was to take a real machine learning pipeline all the way from raw data to a usable product.",
      "I preprocessed and cleaned the dataset, turned symptom descriptions into numerical features with TF-IDF, then trained and tuned several classification algorithms and compared them on the same evaluation metrics. The best-performing model reached 98.84% accuracy on the test set.",
      "The model is served through a Python Flask service and integrated into a full-stack application built with ASP.NET Core, React and SQL Server. The application supports both English and Albanian input.",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Flask",
      "ASP.NET Core",
      "React",
      "SQL Server",
    ],
    features: [
      "Data cleaning & preprocessing",
      "TF-IDF feature extraction",
      "Multiple classifiers compared",
      "Hyperparameter tuning",
      "Model evaluation & selection",
      "Flask prediction API",
      "English & Albanian support",
      "Full-stack integration",
    ],
    github: "https://github.com/Elsaterziu/Disease-Prediction-ML.git",
  },
  {
    title: "Technology Job Market Trends Analysis",
    category: "Data Analysis · EDA",
    highlight: "224,000+ survey responses",
    description: [
      "An exploratory data analysis of the Stack Overflow Developer Survey, a dataset with more than 224,000 responses, to understand where the technology industry is heading.",
      "I cleaned and preprocessed the raw survey data (missing values, inconsistent categories, multi-answer columns) and ran statistical analysis on programming language popularity, developer roles and job market trends.",
      "The findings are presented through Matplotlib visualizations and a full written report that summarizes the key insights for students and developers choosing what to learn next.",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "Jupyter Notebook"],
    features: [
      "Large dataset cleaning",
      "Data preprocessing",
      "Statistical analysis",
      "Language popularity trends",
      "Developer role analysis",
      "Job market insights",
      "Data visualizations",
      "Written findings report",
    ],
    github: "https://github.com/Elsaterziu/python-data-visualization-project.git",
  },
  {
    title: "Clinic Management System",
    category: "Healthcare Platform · Team Project",
    highlight: "4-member team",
    description: [
      "A full-stack healthcare management application developed as part of a four-member team, designed to digitize the daily work of a clinic: doctors, patients, medical records and appointments in one place.",
      "I worked on authentication with JWT, role-based authorization and user management, along with the features for managing doctors, patients and medical records through a layered ASP.NET Core API using Entity Framework Core.",
      "The system includes appointment scheduling, administrative dashboards and an integrated machine learning assistant, written in Python, that suggests possible diseases based on symptoms.",
    ],
    technologies: [
      "ASP.NET Core",
      "React",
      "SQL Server",
      "Entity Framework Core",
      "JWT",
      "REST APIs",
      "Python",
    ],
    features: [
      "JWT authentication",
      "Role-based authorization",
      "User management",
      "Doctor & patient management",
      "Medical records",
      "Appointment scheduling",
      "Admin dashboards",
      "ML symptom assistant",
    ],
    github: "https://github.com/Elsaterziu/clinic-management-system.git",
  },
  {
    title: "FinalsTrack – Exam Management System",
    category: "Academic Platform",
    highlight: "3 user roles",
    description: [
      "A full-stack academic management platform that simplifies exam organization and helps students manage their academic activities.",
      "I implemented RESTful APIs with ASP.NET Core and Entity Framework Core, the SQL Server database, JWT authentication and role-based access for three types of users: administrators, professors and students.",
      "The platform offers exam scheduling, subject management, personalized dashboards for each role and study planning features, with the work organized through GitHub and Trello.",
    ],
    technologies: [
      "ASP.NET Core",
      "React",
      "SQL Server",
      "Entity Framework Core",
      "JWT",
      "REST APIs",
      "GitHub",
    ],
    features: [
      "JWT authentication",
      "Admin / professor / student roles",
      "Exam scheduling",
      "Subject management",
      "Personalized dashboards",
      "Study planning",
      "RESTful APIs",
      "DTOs & repository pattern",
    ],
    github: "https://github.com/Elsaterziu/finalstrack.git",
  },
  {
    title: "Event Management System",
    category: "Event Platform · Tectigon Internship",
    highlight: "Built during internship",
    description: [
      "A full-stack event management application developed during my professional training program at Tectigon Academy.",
      "Users can create an account, browse events, view details, register or cancel their participation and follow everything in a personal \"My Events\" section. Administrators get a dashboard for creating, updating and deleting events and managing participants.",
      "The backend is a Laravel REST API secured with Laravel Sanctum, and the app includes an interactive assistant that helps users discover events by location, date and personal preferences.",
    ],
    technologies: [
      "Laravel",
      "React.js",
      "MySQL",
      "Laravel Sanctum",
      "REST APIs",
      "GitHub",
    ],
    features: [
      "User authentication",
      "Event registration",
      "Cancel participation",
      "My Events section",
      "Participant management",
      "Admin dashboard (CRUD)",
      "RESTful APIs",
      "Interactive event assistant",
    ],
    github: "https://github.com/Elsaterziu/event_management-system.git",
  },
  {
    title: "SceneCritics – Movie Review Platform",
    category: "Movie Review Website",
    highlight: "PHP & MySQL",
    description: [
      "A dynamic movie review website where users can create accounts, browse movies, submit ratings and share their reviews with others.",
      "I implemented user authentication, the database operations behind ratings and comments, and an administrative panel for managing movies, users and comments.",
      "The interactive interface is built with HTML, CSS and JavaScript and connected to a PHP and MySQL backend with a relational database structure.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    features: [
      "User registration & login",
      "Movie browsing",
      "Rating system",
      "Reviews & comments",
      "Admin panel",
      "CRUD operations",
      "Role-based access",
      "Relational database",
    ],
    github: "https://github.com/Elsaterziu/SceneCritics-web.git",
  },
];

const otherProjects = [
  {
    title: "Temperature Control System",
    category: "AI / Fuzzy Logic",
    description:
      "A Python temperature controller using fuzzy logic: it reads temperature and its rate of change, evaluates fuzzy rules and calculates heating power through defuzzification.",
    technologies: ["Python", "Fuzzy Logic"],
    github: "https://github.com/Elsaterziu/temperature-control-system.git",
  },
  {
    title: "E-Clinic",
    category: "Patient & Appointment Management",
    description:
      "A PHP clinic system for patient registration, appointment scheduling and medical records, with input validation and duplicate-patient prevention.",
    technologies: ["PHP", "HTML", "CSS", "MySQL"],
    github: "https://github.com/arnisab/E-Clinic.git",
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
                Open to internships & junior roles in AI, data and full-stack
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
              Data Engineering & AI · Full Stack Developer
            </h2>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10">
              Computer Science and Engineering student who builds{" "}
              <span className="text-white font-semibold">
                machine learning solutions
              </span>{" "}
              with Python, Pandas and Scikit-learn, and{" "}
              <span className="text-white font-semibold">
                full-stack web applications
              </span>{" "}
              with React, Laravel and .NET.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/20"
              >
                View Projects →
              </a>

              <a
                href="/ElsaTerziuResume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 px-6 py-3 font-semibold text-slate-200 hover:border-emerald-400/50 hover:bg-white/5 transition"
              >
                Download CV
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
                <CodeLine k="name" v='"Elsa Terziu"' />
                <CodeLine k="field" v='"Data Engineering & AI"' />
                <CodeLine k="education" v='"BSc CSE @ UBT"' />
                <CodeLine k="experience" v='"Full Stack Intern @ Tectigon"' />
                <CodeLine k="ai" v='["Pandas", "Scikit-learn", "NLP"]' />
                <CodeLine k="web" v='["React", "Laravel", ".NET"]' />
                <CodeLine k="goal" v='"Internship / Junior Role"' />
                <p>{"}"}</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <MiniStat number="6+" label="Featured Projects" />
                <MiniStat number="98.84%" label="ML Model Accuracy" />
                <MiniStat number="3 mo" label="Full Stack Internship" />
                <MiniStat number="4" label="Certificates" />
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
                  </span>{" "}
                  with hands-on experience in software development, data
                  management and web application development. My main focus is{" "}
                  <span className="text-emerald-400 font-semibold">
                    Artificial Intelligence and Machine Learning
                  </span>
                  .
                </p>

                <p>
                  On the data side, I use{" "}
                  <span className="text-white">
                    Python, Pandas, Matplotlib and Scikit-learn
                  </span>{" "}
                  to clean and analyse data, train and evaluate models and turn
                  the results into something useful. My symptom-based disease
                  prediction system, for example, compares several classifiers
                  on TF-IDF features and reaches 98.84% accuracy on the test
                  set.
                </p>

                <p>
                  On the engineering side, I build full-stack applications with{" "}
                  <span className="text-white">
                    React.js, Laravel and .NET
                  </span>{" "}
                  on top of relational databases like MySQL and SQL Server:
                  REST APIs, JWT and Sanctum authentication, role-based access
                  and admin dashboards. I strengthened these skills during my
                  full-stack internship at Tectigon Academy.
                </p>

                <p>
                  I care about writing clean, maintainable and efficient code,
                  working well in teams and delivering tasks on time.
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
                <FactItem label="Graduation" value="Dec 2026" />
                <FactItem label="Field" value="Data Engineering & AI" />
                <FactItem label="Experience" value="Tectigon Academy" />
                <FactItem label="Albanian" value="Native" />
                <FactItem label="English" value="Advanced" />
                <FactItem label="Status" value="Open to work" highlight />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="02 — Experience" title="Professional Experience" />

          <div className="mt-10 space-y-6">
            {experience.map((job) => (
              <article
                key={job.company}
                className="rounded-3xl border border-white/10 bg-[#0d121c] p-6 md:p-8 shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-2xl font-bold">{job.company}</h3>
                    <p className="text-emerald-300 mt-1">
                      {job.role}{" "}
                      <span className="text-slate-500">· {job.type}</span>
                    </p>
                  </div>

                  <span className="text-sm text-emerald-400 font-mono whitespace-nowrap">
                    {job.date}
                  </span>
                </div>

                <p className="text-slate-400 leading-relaxed mb-5">
                  {job.summary}
                </p>

                <ul className="space-y-3 mb-6">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-slate-300">
                      <span className="text-emerald-400 mt-0.5">›</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <TechList items={job.tech} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="03 — Skills" title="Technical Skills" />

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-10">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="group rounded-2xl border border-white/10 bg-[#0d121c] p-5 shadow-lg hover:-translate-y-1 hover:border-emerald-400/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 font-mono text-sm font-bold group-hover:bg-emerald-400 group-hover:text-slate-950 transition">
                    {skill.icon}
                  </div>

                  <h3 className="text-base font-bold">{skill.title}</h3>
                </div>

                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  {skill.description}
                </p>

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

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h3 className="text-sm font-bold mb-3">Soft Skills</h3>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="04 — Projects" title="Selected Projects" />

          <p className="text-base md:text-lg text-slate-400 mt-5 max-w-3xl leading-relaxed">
            A mix of machine learning, data analysis and full-stack
            applications. Each project explains what it does, how I built it,
            the technologies used and its main features.
          </p>

          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col rounded-3xl border border-white/10 bg-[#0d121c] p-6 shadow-xl hover:-translate-y-1 hover:border-emerald-400/40 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                  <div>
                    <p className="text-xs text-emerald-400 font-mono mb-2">
                      {project.category}
                    </p>

                    <h3 className="text-2xl font-bold group-hover:text-emerald-300 transition">
                      {project.title}
                    </h3>

                    {project.highlight && (
                      <span className="inline-block mt-3 rounded-full bg-emerald-400/10 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                        {project.highlight}
                      </span>
                    )}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300 transition"
                  >
                    GitHub ↗
                  </a>
                </div>

                <div className="space-y-3 text-sm md:text-base text-slate-400 leading-relaxed mb-5">
                  {project.description.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mb-5">
                  <h4 className="text-sm font-bold text-white mb-3">
                    Technologies
                  </h4>
                  <TechList items={project.technologies} />
                </div>

                <div className="mt-auto">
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

          <h3 className="text-xl font-bold mt-14 mb-5">Other Projects</h3>

          <div className="grid md:grid-cols-2 gap-4">
            {otherProjects.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-emerald-400/40 transition"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-xs text-emerald-400 font-mono mb-1">
                      {project.category}
                    </p>
                    <h4 className="font-bold text-lg">{project.title}</h4>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-sm text-slate-400 hover:text-emerald-300 transition"
                  >
                    GitHub ↗
                  </a>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {project.description}
                </p>
                <TechList items={project.technologies} />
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
          <SectionTitle
            eyebrow="05 — Education"
            title="Education & Certificates"
          />

          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            <div className="rounded-3xl border border-white/10 bg-[#0d121c] p-6 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest text-emerald-400 font-mono mb-5">
                Education
              </h3>
              <div className="space-y-5">
                {education.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-white/10 pb-6 last:border-0 last:pb-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <h4 className="font-bold text-white">{item.title}</h4>

                      <span className="text-sm text-emerald-400 font-mono whitespace-nowrap">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-slate-400">{item.place}</p>
                    {item.detail && (
                      <p className="text-sm text-slate-500 mt-2">
                        {item.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0d121c] p-6 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest text-emerald-400 font-mono mb-5">
                Certificates
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {certificates.map((course) => (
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
          <SectionTitle eyebrow="06 — Contact" title="Let's connect" centered />

          <p className="text-base md:text-lg text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            I am open to internships and junior roles in AI, data engineering
            and full-stack development, as well as collaboration on interesting
            projects. Feel free to reach out.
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

                <SocialLink href={GITHUB_PROFILE} label="GitHub" />

                <SocialLink href="/ElsaTerziuResume.pdf" label="CV / Resume" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const CodeLine = ({ k, v }) => {
  return (
    <p className="pl-6">
      {k}: <span className="text-emerald-300">{v}</span>,
    </p>
  );
};

const TechList = ({ items }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300 font-mono"
        >
          {tech}
        </span>
      ))}
    </div>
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
  const isExternal = href.startsWith("http") || href.endsWith(".pdf");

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
