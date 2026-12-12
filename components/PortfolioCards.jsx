import ServiceArt from "./ServiceArt";

const services = [
  {
    title: "Full-Stack Web Apps",
    model: "stack",
    accent: "violet",
    description:
      "End-to-end MERN applications with secure authentication, database modeling, and performant state management.",
    features: [
      "MERN Stack Development",
      "User Auth & Session Management",
      "Database Schema Design",
    ],
    tools: ["React", "Node", "Mongo"],
  },
  {
    title: "Responsive UI / UX",
    model: "devices",
    accent: "pink",
    description:
      "Mobile-first interfaces designed for maximum clarity, speed, and seamless interaction across all device screens.",
    features: [
      "Mobile, Tablet, Desktop",
      "Tailwind Design Systems",
      "Micro-interactions & Polish",
    ],
    tools: ["Tailwind", "CSS3", "HTML5"],
  },
  {
    title: "REST APIs & Backend",
    model: "database",
    accent: "blue",
    description:
      "Creating robust server endpoints, consuming external APIs, and processing data with clean error handling.",
    features: [
      "RESTful Architecture",
      "Third-Party Integrations",
      "Async Request Pipelines",
    ],
    tools: ["Express", "JSON", "Fetch/Axios"],
  },
  {
    title: "Deploy & Optimize",
    model: "cloud",
    accent: "teal",
    description:
      "Hosting web apps on modern cloud platforms with continuous deployment, fast load times, and Lighthouse speed.",
    features: [
      "Vercel & Netlify Hosting",
      "Lighthouse 95+ Performance",
      "Git CI/CD Automation",
    ],
    tools: ["Vercel", "Netlify", "Git"],
  },
];

const projects = [
  {
    title: "Social Scheduler",
    category: "fullstack web",
    label: "Full-Stack",
    accent: "violet",
    image: "/images/work-01.webp",
    alt: "Social Scheduler application preview",
    screenshot: true,
    description:
      "Full-stack platform to connect social accounts, create posts, upload media and schedule publishing from one dashboard. Integrates with social platforms through the Zernio SDK.",
    tools: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Zernio SDK",
      "Cloudinary",
    ],
    live: "https://social-sehedulerr.vercel.app/",
    liveLabel: "Live Demo",
    source: "https://github.com/Hiten372/social-seheduler",
  },
  {
    title: "Expense Tracker",
    category: "fullstack web",
    label: "Personal Finance",
    accent: "pink",
    image: "/images/ledger.webp",
    alt: "Ledger expense dashboard with sample transactions",
    screenshot: true,
    description:
      "Track income, expenses, and transfers in rupees. Compare monthly cash flow and see spending by category.",
    tools: ["NextJs", "Express", "MongoDB"],
    live: "https://expense-tracker-eight-chi-95.vercel.app/",
    source: "https://github.com/Hiten372/expense_Tracker",
  },
  ,
  {
    title: "AI Chat Assistant",
    category: "fullstack web",
    label: "AI & LLM",
    accent: "teal",
    image: "/images/work-1.webp",
    alt: "AI Chat Interface Project",
    screenshot: true,
    description:
      "Conversational AI interface connected with LLM APIs. Supports real-time streaming replies and prompt history.",
    tools: ["React", "LLM API", "Tailwind"],
    live: "https://ai-chat-advanced-llma.vercel.app/",
    source: "https://github.com/Hiten372",
  },

  {
    title: "Movies Finder Web App",
    category: "web",
    label: "REST API",
    accent: "blue",
    image: "/images/work-2.webp",
    alt: "Movies Finder Project",
    description:
      "Movie discovery portal consuming third-party REST APIs with instant search, genre filters and cast details.",
    tools: ["JavaScript", "REST API", "Async/Await"],
    live: "https://movies-finder-bice.vercel.app",
    source: "https://github.com/Hiten372",
  },
];

const steps = [
  {
    title: "Architecture & Plan",
    description:
      "Analyzing requirements, mapping user journeys, choosing the right stack, and structuring clean data models.",
    accent: "violet",
  },
  {
    title: "Clean Development",
    description:
      "Writing maintainable, modular frontend components paired with secure backend endpoints and solid validations.",
    accent: "pink",
  },
  {
    title: "Testing & Polish",
    description:
      "Cross-browser testing, mobile responsiveness audits, Lighthouse performance tuning, and edge-case testing.",
    accent: "blue",
  },
  {
    title: "Deploy & Scale",
    description:
      "Seamless cloud deployment via Vercel/Netlify with automated CI/CD pipelines and ongoing maintenance.",
    accent: "teal",
  },
];

function ToolList({ tools }) {
  return (
    <ul className="tool-list flex flex-wrap gap-1.5">
      {tools.map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  );
}

export function ServiceCards() {
  return (
    <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {services.map(
        ({ title, model, accent, description, features, tools }) => (
          <article
            key={model}
            data-accent={accent}
            className="spotlight-card service-card flex flex-col p-6"
          >
            <ServiceArt model={model} />
            <h3 className="card-title">{title}</h3>
            <p className="card-description grow">{description}</p>
            <ul className="mb-6 mt-5 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 18 18"
                    className="mt-0.5 size-4 shrink-0 text-[var(--accent)]"
                  >
                    <circle
                      cx="9"
                      cy="9"
                      r="9"
                      fill="currentColor"
                      opacity=".14"
                    />
                    <path
                      d="m5 9 2.6 2.5 5.4-5.4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      fill="none"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <ToolList tools={tools} />
          </article>
        ),
      )}
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links flex flex-wrap items-center gap-2">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.liveLabel || "Live"} — ${project.title}`}
        >
          {project.liveLabel || "Live"}
          <svg
            aria-hidden="true"
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
      )}
      <a
        href={project.source}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Source — ${project.title}`}
      >
        <svg
          aria-hidden="true"
          className="size-4 fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
        Source
      </a>
    </div>
  );
}

export function ProjectCards() {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-5">
      {projects.map((project) => (
        <article
          key={project.title}
          data-category={project.category}
          data-accent={project.accent}
          className="spotlight-card project-card flex flex-col"
        >
          <div
            className={`project-preview ${project.screenshot ? "browser-preview" : ""}`}
          >
            <img src={project.image} alt={project.alt} loading="lazy" />
          </div>
          <div className="flex grow flex-col p-4 xl:p-5">
            <span className="project-label">{project.label}</span>
            <h3 className="card-title">{project.title}</h3>
            <p className="card-description mb-4">{project.description}</p>
            <ToolList tools={project.tools} />
            <ProjectLinks project={project} />
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProcessCards() {
  return (
    <ol className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {steps.map(({ title, description, accent }, index) => (
        <li
          key={title}
          className="spotlight-card process-card p-6"
          data-accent={accent}
        >
          <div className="step-index">{String(index + 1).padStart(2, "0")}</div>
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
        </li>
      ))}
    </ol>
  );
}
