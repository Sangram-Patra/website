import Link from "next/link";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="footer-top">
              <p>Have a project in mind?</p>
              <h2>
                <Link href="mailto:sangramkumarp530@gmail.com">
                  Contact Me
                </Link>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 col-sm-6">
            <p className="copy-left-text">
              Sangram Kumar Patra · React Developer · Bengaluru
            </p>
          </div>
          <div className="col-lg-6 col-sm-6">
            <p className="copy-right-text">
              &copy; {new Date().getFullYear()} Sangram Kumar Patra
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
