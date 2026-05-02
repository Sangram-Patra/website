const achievements = [
  {
    title: "Performance",
    body: "Improved application performance by about 30% using code splitting and lazy loading.",
    col: "col-lg-6 col-md-6",
    delay: "delay-0-2s",
  },
  {
    title: "Leadership & delivery",
    body: "Led a team of three developers and successfully delivered five or more production projects.",
    col: "col-lg-6 col-md-6",
    delay: "delay-0-4s",
  },
  {
    title: "SEO & Next.js",
    body: "Raised SEO scores from 60 to 100 on key surfaces using Next.js SSR and optimization patterns.",
    col: "col-lg-4 col-md-6",
    delay: "delay-0-6s",
  },
  {
    title: "eCommerce SEO (Gearx)",
    body: "Built an SEO-optimized eCommerce experience in Next.js with a roughly 40% Lighthouse SEO improvement.",
    col: "col-lg-4 col-md-6",
    delay: "delay-0-8s",
  },
  {
    title: "Team & stakeholders",
    body: "Code reviews, solution design, client demos, and day-to-day collaboration at Codewave Technology.",
    col: "col-lg-4 col-md-6",
    delay: "delay-0-9s",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-area" id="achievements">
      <div className="container">
        <div className="row">
          <div className="col-xl-12 col-lg-12">
            <div className="section-title section-black-title wow fadeInUp delay-0-2s">
              <h2>Key Achievements</h2>
            </div>
          </div>
        </div>
        <div className="row">
          {achievements.map((item) => (
            <div key={item.title} className={item.col}>
              <div
                className={`testimonial-item wow fadeInUp ${item.delay}`}
              >
                <div className="text">
                  <strong>{item.title}</strong>
                  <span className="d-block mt-2">{item.body}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
