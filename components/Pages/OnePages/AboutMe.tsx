"use client";
import CountUp from "react-countup";
import Image from "next/image";
import me from "@/public/images/avatar/me.jpeg";

export default function AboutMe() {
  return (
    <section id="about" className="about-area">
      <div className="container">
        <div className="row">
          <div className="col-xl-12 col-lg-12">
            <div className="section-title section-white-title wow fadeInUp delay-0-2s">
              <h2>About Me</h2>
            </div>
          </div>
        </div>
        <div className="row">
          {/* <!-- START ABOUT TEXT DESIGN AREA --> */}
          <div className="col-lg-4 col-sm-12 about-image">
            <Image
              className="aboutimages"
              src={me}
              alt="Sangram Kumar Patra"
            />
          </div>
          <div className="col-lg-8 col-sm-12">
            <div className="about-content-part wow fadeInUp delay-0-2s">
              <p>
                I’m <strong>Sangram Kumar Patra</strong>, a React Developer with{" "}
                <strong>3.1 years</strong> of experience building scalable,
                responsive web applications using <strong>React.js</strong>,{" "}
                <strong>Next.js</strong>, and modern JavaScript. I care about
                API integration, SEO, performance, maintainable code, and smooth
                user experiences.
              </p>
              <p>
                <strong>Education:</strong> MCA (Master of Computer
                Applications), BPUT, Odisha.
              </p>
              <p>
                <strong>Technical skills:</strong> React.js, React Native,
                JavaScript, TypeScript, HTML, CSS; Next.js, SSR, SSG; Jest &
                React Testing Library; MUI, Tailwind CSS, Bootstrap, responsive
                design; REST & GraphQL, API integration, social login &
                authentication; SEO & performance optimization, accessibility;
                Redux, Context API, React Query, Zustand; micro frontends; Git,
                GitHub, GitLab, Agile, CI/CD.
              </p>
              <p>
                <strong>Soft skills:</strong> problem-solving, collaboration,
                communication, mentorship, team lead responsibilities, project
                management, code reviews, client demos, adaptability, attention
                to detail, time management, and reusable component design.
              </p>
            </div>
            {/* <!-- START COUNTER DESIGN AREA --> */}
            <div className="hero-counter-area d-flex justify-content-between wow fadeInUp delay-0-4s">
              <div className="counter-item counter-text-wrap">
                <CountUp
                  className="count-text plus"
                  start={0}
                  end={3.1}
                  decimals={1}
                  enableScrollSpy
                />
                <span className="counter-title">Years Of Experience</span>
              </div>
              <div className="counter-item counter-text-wrap">
                <CountUp
                  className="count-text plus"
                  start={0}
                  end={6}
                  enableScrollSpy
                />
                <span className="counter-title">Products &amp; Projects</span>
              </div>
              <div className="counter-item counter-text-wrap">
                <CountUp
                  className="count-text percent"
                  start={0}
                  end={30}
                  enableScrollSpy
                />
                <span className="counter-title">Performance gain (typical)</span>
              </div>
            </div>
            {/* <!-- / END COUNTER DESIGN AREA --> */}
          </div>
          {/* <!-- / END ABOUT TEXT DESIGN AREA --> */}
        </div>
      </div>
    </section>
  );
}
