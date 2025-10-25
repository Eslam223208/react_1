function About() {
  return (
    <section className="about-section text-white ">
      <div className="container text-center pt-5 mt-5">
        <h1 className="mb-4">ABOUT COMPONENT</h1>
        <div className="divider d-flex justify-content-center align-items-center mb-4">
          <div className="line bg-white me-3" />
          <i className="fa-solid fa-star fs-6" />
          <div className="line bg-white ms-3" />
        </div>
        <div className="row text-md-start">
          <div className="col-md-6 ps-md-5">
            <p>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="col-md-6 pe-md-5">
            <p>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;