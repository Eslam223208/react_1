function Footer() {
  return (
    <footer className="footer text-white text-center pt-5">
      <div className="container-fluid p-4">
        <div className="row py-5">

          <div className="col-md-4 mb-4">
            <h4 className="text-uppercase mb-3">Location</h4>
            <p className="mb-0">
              2215 John Daniel Drive<br />
              Clark, MO 65243
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="text-uppercase mb-3">Around the Web</h4>
            <div className="d-flex justify-content-center gap-3">
              <a className="btn btn-outline-light btn-social rounded-circle" href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="btn btn-outline-light btn-social rounded-circle" href="#">
                <i className="fab fa-twitter"></i>
              </a>
              <a className="btn btn-outline-light btn-social rounded-circle" href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a className="btn btn-outline-light btn-social rounded-circle" href="#">
                <i className="fab fa-dribbble"></i>
              </a>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <h4 className="text-uppercase mb-3">About Freelancer</h4>
            <p className="mb-0">
              Freelance is a free to use, MIT licensed Bootstrap theme created by Start Bootstrap.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom py-4">
        <div className="container">
          <p className="mb-0 small">Copyright © Your Website 2021.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;