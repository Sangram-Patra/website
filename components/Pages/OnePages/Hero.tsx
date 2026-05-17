import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="main-hero-area">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="hero-content wow fadeInUp text-center delay-0-2s">
              <h2>Sangram Kumar Patra</h2>
              <p className="mb-2">React Developer · Bengaluru, 560076</p>
              <p className="mx-auto" style={{ maxWidth: "42rem" }}>
                Experienced React Developer with 3.1 years building scalable,
                responsive web apps with React.js, Next.js, and modern
                JavaScript—focused on API integration, SEO, performance, and
                polished UX.
              </p>
              <Link className="theme-btn" href="#contact">
                Get In touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
