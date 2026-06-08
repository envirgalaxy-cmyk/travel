function Contact() {
  return (
    <>
      <section className="contact-hero">
        <h1>Contact & Register</h1>
        <p>Plan your trip with us. Send your inquiry today.</p>
      </section>

      <section className="contact-page">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>📍 Ahmedabad, Gujarat, India</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 info@travelgo.com</p>
          <p>🕒 Mon - Sat: 9:00 AM - 7:00 PM</p>

          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Ahmedabad%20Gujarat%20India&output=embed"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: "15px", marginTop: "20px" }}
            loading="lazy"
          ></iframe>
        </div>

        <form className="register-form">
          <h2>Travel Registration Form</h2>

          <input type="text" placeholder="Full Name" required />
          <input type="tel" placeholder="Mobile Number" required />
          <input type="email" placeholder="Email Address" required />

          <select required>
            <option value="">Select Destination</option>
            <option>Goa</option>
            <option>Manali</option>
            <option>Dubai</option>
            <option>Maldives</option>
            <option>Singapore</option>
            <option>Europe</option>
          </select>

          <input type="date" required />

          <select required>
            <option value="">Select Package Type</option>
            <option>Family Tour</option>
            <option>Honeymoon Tour</option>
            <option>Corporate Tour</option>
            <option>Group Tour</option>
          </select>

          <textarea
            rows="5"
            placeholder="Write your message / requirement"
          ></textarea>

         <button type="submit">
  Submit Registration
</button>
        </form>
      </section>
    </>
  );
}

export default Contact;