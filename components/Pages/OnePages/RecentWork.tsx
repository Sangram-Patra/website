import Link from "next/link";

const projects = [
  {
    title: "Gearx",
    description:
      "SEO-focused eCommerce platform on Next.js—helped raise Lighthouse SEO score by about 40%.",
    href: "https://github.com/Sangram-Patra",
    linkLabel: "GitHub",
  },
  {
    title: "Amplif & Prompt360.ai",
    description:
      "AI product work: integrations, dashboards, and fast UI layers for prompt and workflow tooling.",
    href: "https://www.linkedin.com/in/sangram-patra/",
    linkLabel: "LinkedIn",
  },
  {
    title: "Nomigo",
    description:
      "Social food-blog style app—social features, content feeds, and responsive mobile-first UI.",
    href: "https://www.linkedin.com/in/sangram-patra/",
    linkLabel: "Highlights",
  },
  {
    title: "Glue",
    description:
      "Employee management product—scheduling, profiles, and internal workflows with React.",
    href: "https://www.linkedin.com/in/sangram-patra/",
    linkLabel: "Highlights",
  },
  {
    title: "Mintmoves",
    description:
      "Fitness application—tracking, goals, and engaging UX for end users.",
    href: "https://www.linkedin.com/in/sangram-patra/",
    linkLabel: "Highlights",
  },
  {
    title: "Pickup Ninja",
    description:
      "Delivery application at Apie Tech, Bhubaneswar—logistics flows and rider/customer-facing UI.",
    href: "https://www.linkedin.com/in/sangram-patra/",
    linkLabel: "Highlights",
  },
];

export default function RecentWork() {
  return (
    <section className="projects-area" id="projects">
      <div className="row">
        <div className="col-xl-12 col-lg-12">
          <div className="section-title section-white-title wow fadeInUp delay-0-2s text-center">
            <h2>Projects</h2>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row g-4">
          {projects.map((project) => (
            <div key={project.title} className="col-md-6 col-xl-4">
              <div className="project-link-card h-100 d-flex flex-column">
                <h4>{project.title}</h4>
                <p className="flex-grow-1">{project.description}</p>
                <Link
                  className="theme-btn align-self-start"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.linkLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
