import errorImage from '../assets/error.png';

function NotFound() {
  return (
    <section className="notfound-section d-flex align-items-center justify-content-center text-center">
      <div className="container">
        <img src={errorImage} alt="404 Not Found" className="img-fluid mb-4" style={{ maxWidth: '350px' }} />
        <h2 className="text-uppercase fw-bold text-dark mb-3" style={{ fontSize: '2rem' }}>
          Oops! Page Not Found
        </h2>
        <p className="text-muted mb-4">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <a href="/" className="btn error-btn text-uppercase px-4 py-2">
          Back to Home
        </a>
      </div>
    </section>
  );
}

export default NotFound;