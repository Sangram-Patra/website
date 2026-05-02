import Image from "next/image";
import Link from "next/link";
import blog1 from "@/public/images/blog/blog1.jpg";
import blog2 from "@/public/images/blog/blog2.jpg";
import blog3 from "@/public/images/blog/blog3.jpg";

const experiences = [
  {
    image: blog1,
    category: "Current role",
    date: "July 2023 – Present",
    title: "Codewave Technology — Web Developer, Bengaluru",
    summary:
      "Leading requirement clarifications and client demos, proposing solutions for the team, and contributing to code review. Shipping products including Gearx (Next.js eCommerce), AI work on Amplif / Prompt360.ai, Nomigo (social food blog), Glue (employee management), and Mintmoves (fitness).",
    href: "#projects",
    cta: "See projects",
  },
  {
    image: blog2,
    category: "Earlier role",
    date: "March 2023 – June 2023",
    title: "Apie Tech — Software Developer, Bhubaneswar",
    summary:
      "Built features for Pickup Ninja, a delivery application—end-to-end UI flows and integrations for riders and customers.",
    href: "#projects",
    cta: "Pickup Ninja",
  },
  {
    image: blog3,
    category: "Education",
    date: "BPUT, Odisha",
    title: "MCA — Master of Computer Applications",
    summary:
      "Strong foundation in software engineering, algorithms, and systems—applied daily in React, Next.js, and full-stack integration work.",
    href: "#about",
    cta: "About me",
  },
];

export default function Stories() {
  return (
    <section id="experience" className="blog-area">
      <div className="container">
        <div className="row">
          <div className="col-xl-12 col-lg-12">
            <div className="section-title section-white-title wow fadeInUp delay-0-2s">
              <h2>Experience &amp; Education</h2>
            </div>
          </div>
        </div>
        <div className="row ">
          {experiences.map((item) => (
            <div key={item.title} className="col-md-6 col-lg-4">
              <div className="blog-post-box">
                <div className="blog-post-img">
                  <Link href={item.href}>
                    <Image className="bimages" src={item.image} alt="" />
                  </Link>
                  <div className="blog-post-category">
                    <Link href={item.href}>{item.category}</Link>
                  </div>
                </div>
                <div className="blog-post-caption">
                  <h3>{item.date}</h3>
                  <h2>
                    <Link className="link-decoration" href={item.href}>
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mb-3 small text-opacity-75">{item.summary}</p>
                  <Link className="theme-btn" href={item.href}>
                    {item.cta} <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
