import Link from "next/link";

type ExperienceItem = {
  label: string;
  period: string;
  title: string;
  description: string;
  href?: string;
};

const experiences: ExperienceItem[] = [
  {
    label: "Current role",
    period: "July 2023 – Present · Bengaluru",
    title: "Codewave Technology — Web Developer",
    description:
      "Leading requirement clarifications and client demos, proposing solutions for the team, and contributing to code review. Shipping products including Gearx, Fynxt, Nomigo, Glue, Mintmoves, and AI work on Amplif / Prompt360.ai.",
    href: "https://codewave.com/",
  },
  {
    label: "Earlier role",
    period: "March 2023 – June 2023 · Bhubaneswar",
    title: "Apie Tech — Software Developer",
    description:
      "Built features for Pickup Ninja, a neighborhood services and delivery platform—end-to-end UI flows and integrations for riders and customers.",
    href: "https://apie.tech/",
  },
  {
    label: "Teaching & entrepreneurship",
    period: "June 2017 – May 2022 · Bhubaneswar",
    title:
      "Arya School of Management & Information Technology (ASMIT) — Faculty",
    description:
      "Faculty member at ASMIT (BBA, BCA, and management programs). In parallel, ran my own coaching institute—mentoring students while building entrepreneurial and classroom leadership experience.",
    href: "https://www.aryamgt.ac.in/",
  },
  {
    label: "Education",
    period: "BPUT, Odisha",
    title: "MCA — Master of Computer Applications",
    description:
      "Strong foundation in software engineering, algorithms, and systems—applied daily in React, Next.js, and full-stack integration work.",
  },
];

export default function Stories() {
  return (
    <section id="experience" className="blog-area experience-area">
      <div className="container">
        <div className="row">
          <div className="col-xl-12 col-lg-12">
            <div className="section-title section-white-title wow fadeInUp delay-0-2s">
              <h2>Experience &amp; Education</h2>
            </div>
          </div>
        </div>
        <div className="row g-4">
          {experiences.map((item) => (
            <div key={item.title} className="col-md-6 col-lg-4">
              <div className="project-link-card experience-card h-100 d-flex flex-column">
                <span className="experience-badge">{item.label}</span>
                <p className="experience-period">{item.period}</p>
                <h4>{item.title}</h4>
                <p className="flex-grow-1">{item.description}</p>
                {item.href && (
                  <Link
                    className="theme-btn align-self-start"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View company
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
