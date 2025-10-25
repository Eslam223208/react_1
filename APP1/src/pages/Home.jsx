import img from '../assets/avataaars.svg'
function Home() {
  return (
    <header className="home-section text-white text-center d-flex align-items-center justify-content-center" id="home">
      <div className="container">
        {/* Avatar */}
        <img
          className="avatar mb-5"
          src={img}
          alt="Avatar"
        />

        {/* Heading */}
        <h1 className="text-uppercase fw-bold mb-3" style={{ fontSize: '2.5rem' }}>
          Start Framework
        </h1>

        <div className="divider-custom d-flex justify-content-center align-items-center mb-3">
          <div className="divider-custom-line me-3"></div>
          <div className="divider-custom-icon fs-6 color-white">
            <i className="fas fa-star"></i>
          </div>
          <div className="divider-custom-line ms-3"></div>
        </div>

        <p className="lead mb-0 fs-6">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </header>
  );
}

export default Home;