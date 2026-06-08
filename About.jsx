function About() {
  return (
    <>
      <section className="about-hero">
        <h1>About TravelGo</h1>
        <p>Your trusted partner for memorable journeys.</p>
      </section>

      <section className="about-section">
        <div className="about-text">
          <h2>We Make Your Travel Easy</h2>
          <p>
            TravelGo provides complete travel solutions including tour packages,
            hotel booking, flight booking, cab service, visa assistance and
            honeymoon packages.
          </p>

          <p>
            Our goal is to give every customer a smooth, safe and affordable
            travel experience with professional planning and trusted support.
          </p>

          <button>Plan Your Trip</button>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828"
            alt="Travel"
          />
        </div>
      </section>

      <section className="popular-destinations">
        <h2>Popular Destinations</h2>

        <div className="destination-grid">
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da"
              alt="India"
            />
            <h3>India Tour</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              alt="Maldives"
            />
            <h3>Maldives</h3>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
              alt="Europe"
            />
            <h3>Europe</h3>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;