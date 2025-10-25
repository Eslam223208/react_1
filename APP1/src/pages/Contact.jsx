function Contact() {
  return (
    <section className="contact-section py-5" id="contact">
      <div className="container pt-5">
        <h2 className="text-uppercase text-dark fw-bold text-center mb-4" style={{ fontSize: '2.5rem' }}>
          Contact Me
        </h2>

        <div className="divider-custom d-flex justify-content-center align-items-center mb-5">
          <div className="divider-custom-line me-3"></div>
          <div className="divider-custom-icon text-dark">
            <i className="fas fa-star"></i>
          </div>
          <div className="divider-custom-line ms-3"></div>
        </div>

        {/* Form */}
        <form className="contact-form mx-auto" style={{ maxWidth: '600px' }}>
          {[
            { id: 'username', label: 'userName', type: 'text' },
            { id: 'userage', label: 'userAge', type: 'text' },
            { id: 'useremail', label: 'userEmail', type: 'text' },
            { id: 'userpassword', label: 'userPassword', type: 'password' },
          ].map((field) => (
            <div key={field.id} className="form-group mb-4 position-relative">
              <input
                type={field.type}
                id={field.id}
                className="form-control custom-input"
                placeholder={field.label}
                required
              />
              <label htmlFor={field.id} className="custom-label">{field.label}</label>
            </div>
          ))}

          <button type="submit" className="btn send-btn text-uppercase px-4 py-2">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;