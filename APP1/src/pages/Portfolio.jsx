import { useState } from 'react';
import image1 from '../assets/11.png';
import image2 from '../assets/12.png';
import image3 from '../assets/13.png';

function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (img) => setSelectedImage(img);
  const closeModal = () => setSelectedImage(null);

  return (
    <>
      <section className="portfolio-section  text-center mt-4" id="portfolio">
        <div className="container pt-5">
          <h2 className="text-uppercase text-dark fw-bold my-4" style={{ fontSize: '2.5rem' }}>portfolio component</h2>

          <div className="divider-custom d-flex justify-content-center align-items-center mb-5">
            <div className="divider-custom-line me-3 bg-dark"></div>
            <div className="divider-custom-icon text-dark">
              <i className="fas fa-star"></i>
            </div>
            <div className="divider-custom-line ms-3 bg-dark"></div>
          </div>

          <div className="row justify-content-center">
            {[image1, image2, image3,image1, image2, image3].map((img, index) => (
              <div key={index} className="col-md-6 col-lg-4 mb-5">
                <div className="portfolio-item position-relative" onClick={() => openModal(img)}>
                  <img src={img} alt={`Portfolio ${index + 1}`} className="img-fluid rounded" />
                  <div className="portfolio-hover d-flex align-items-center justify-content-center">
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {selectedImage && (
        <div className="portfolio-modal" onClick={closeModal}>
          <div className="portfolio-modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Selected" className="img-fluid rounded" />
          </div>
        </div>
      )}
    </>
  );
}

export default Portfolio;