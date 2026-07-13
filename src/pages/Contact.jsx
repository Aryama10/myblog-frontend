function Contact() {
  return (
    <div className="container py-5">

      <h1 className="text-center mb-4">
        Contact Us
      </h1>

      <form className="col-md-6 mx-auto">

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Your Name"
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
        />

        <textarea
          className="form-control mb-3"
          rows="5"
          placeholder="Your Message"
        ></textarea>

        <button className="btn btn-danger w-100">
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;