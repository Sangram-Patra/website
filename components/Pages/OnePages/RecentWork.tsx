import Link from "next/link";

type Project = {
  title: string;
  description: string;
  href?: string;
  restricted?: boolean;
  restrictedLabel?: string;
};

const projects: Project[] = [
  {
    title: "Gearx",
    description:
      "Musical instruments marketplace on Next.js—eCommerce flows, SEO, and performance work that helped raise Lighthouse SEO scores by about 40%.",
    href: "https://gearx.ai/",
  },
  {
    title: "Amplif & Prompt360.ai",
    description:
      "AI product admin dashboards—integrations, prompt workflows, and analytics UI. Access is subscription-only; demos available on request.",
    restricted: true,
    restrictedLabel: "Subscription only",
  },
  {
    title: "Nomigo",
    description:
      "Food social network—dining discovery, reviews, feeds, and mobile-first experiences for restaurant-goers.",
    href: "https://www.nomigo.ai/",
  },
  {
    title: "Glue",
    description:
      "Company-internal self-management web app—employee workflows, scheduling, and profiles built with React.",
    href: "https://glueapp.co/",
  },
  {
    title: "Pickup Ninja",
    description:
      "Neighborhood services platform—book verified local pros for delivery, repairs, and home services with real-time tracking.",
    href: "https://pickup.ninja/",
  },
  {
    title: "Mintmoves",
    description:
      "Move-to-earn fitness product—consumer app at mintmoves.life; I led front-end work on the subscription admin panel.",
    href: "https://mintmoves.life/",
  },
  {
    title: "Fynxt",
    description:
      "Modular fintech platform for FX/CFD brokers—CRM, client portal, IB manager, onboarding, and trading operations at scale.",
    href: "https://fynxt.com/",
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
                {project.restricted ? (
                  <span
                    className="project-access-badge align-self-start"
                    title={project.description}
                  >
                    {project.restrictedLabel ?? "Private access"}
                  </span>
                ) : (
                  project.href && (
                    <Link
                      className="theme-btn align-self-start"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View app
                    </Link>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
