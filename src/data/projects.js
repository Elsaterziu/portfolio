export const projects = [
  {
    slug: "event-management-system",
    title: "Event Management System",
    description:
      "A full-stack web application for creating, managing, and registering for events with role-based access.",
    longDescription:
      "Event Management System is a full-stack web application that allows users to browse events, register for events, and manage their participation. Admin users can create, update, and delete events, while also viewing participant lists.",
    cover: "/projects/event-management.png",
    gallery: [
      "/projects/event-management.png",
      "/projects/event-management-2.png",
    ],
    tech: ["React", "Laravel", "MySQL", "REST API"],
    role: "Full Stack Developer",
    year: "2025",
    features: [
      "User authentication",
      "Role-based access",
      "Event creation and management",
      "Event registration",
      "Participants list",
      "Responsive UI",
    ],
    challenges:
      "One of the main challenges was connecting the frontend with the Laravel API, managing authentication tokens, and handling role-based permissions correctly.",
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    slug: "clinic-management-system",
    title: "Clinic Management System",
    description:
      "A clinic platform for managing patients, doctors, appointments, and medical records.",
    longDescription:
      "Clinic Management System is a web application designed to help clinics manage patients, doctors, appointments, and medical records in a structured and efficient way.",
    cover: "/projects/clinic-management.png",
    gallery: [
      "/projects/clinic-management.png",
      "/projects/clinic-management-2.png",
    ],
    tech: ["React", ".NET Web API", "SQL Server"],
    role: "Backend & Frontend Developer",
    year: "2026",
    features: [
      "Patient management",
      "Doctor management",
      "Appointment scheduling",
      "Medical records",
      "Authentication",
      "API integration",
    ],
    challenges:
      "The main challenge was organizing the backend structure with DTOs, services, repositories, and secure API endpoints.",
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    slug: "finalstrack",
    title: "FinalsTrack",
    description:
      "An exam management and study tracking system built with a modern full-stack architecture.",
    longDescription:
      "FinalsTrack is an exam management platform that helps students organize exams, study blocks, subjects, and stress logs.",
    cover: "/projects/finalstrack.png",
    gallery: [
      "/projects/finalstrack.png",
      "/projects/finalstrack-2.png",
    ],
    tech: ["React", ".NET", "SQL Server", "JWT"],
    role: "Full Stack Developer",
    year: "2025",
    features: [
      "JWT authentication",
      "Role-based authorization",
      "Exam management",
      "Study block tracking",
      "Stress logs",
      "Admin features",
    ],
    challenges:
      "The most important challenge was implementing authentication, refresh tokens, and role-based access in a clean backend architecture.",
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    slug: "scenecritics",
    title: "SceneCritics",
    description:
      "A movie review website with authentication, movie management, and admin features.",
    longDescription:
      "SceneCritics is a movie review website where users can browse movies, read movie details, and admins can manage movie content.",
    cover: "/projects/scenecritics.png",
    gallery: [
      "/projects/scenecritics.png",
      "/projects/scenecritics-2.png",
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    role: "Web Developer",
    year: "2025",
    features: [
      "Movie listing",
      "Movie details page",
      "Login and signup",
      "Admin dashboard",
      "CRUD operations",
      "Database integration",
    ],
    challenges:
      "The main challenge was building CRUD functionality and connecting the frontend pages with the MySQL database using PHP.",
    github: "https://github.com/",
    demo: "https://example.com",
  },
];

export const getProject = (slug) => {
  return projects.find((project) => project.slug === slug);
};