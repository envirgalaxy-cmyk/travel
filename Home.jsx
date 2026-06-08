function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span>Welcome To TravelGo</span>
          <h1>Discover The World With Us</h1>
          <p>
            Best tour packages, flight booking, hotel booking and complete
            travel services at one place.
          </p>
          <button>Book Your Trip</button>
        </div>
      </section>

      <section className="services">
        <h2>Our Travel Services</h2>
        <p className="section-text">
          We provide complete travel solutions for family trips, honeymoon,
          corporate tours and group travel.
        </p>

        <div className="service-grid">
          <div className="service-card">
            <h3>✈ Flight Booking</h3>
            <p>Domestic and international flight booking at best prices.</p>
          </div>

          <div className="service-card">
            <h3>🏨 Hotel Booking</h3>
            <p>Luxury, budget and family hotel booking for all destinations.</p>
          </div>

          <div className="service-card">
            <h3>🚌 Tour Packages</h3>
            <p>Customized holiday packages for India and abroad tours.</p>
          </div>

          <div className="service-card">
            <h3>🚖 Cab Service</h3>
            <p>Comfortable taxi and cab service for local and outstation travel.</p>
          </div>

          <div className="service-card">
            <h3>🌍 Visa Assistance</h3>
            <p>Easy visa guidance and documentation support.</p>
          </div>

          <div className="service-card">
            <h3>💑 Honeymoon Package</h3>
            <p>Special romantic packages for newly married couples.</p>
          </div>
        </div>
      </section>

      <section className="destinations-home">
        <h2>Popular Destinations</h2>

        <div className="destination-grid">
          <div className="destination-card">
            <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da" />
            <h3>India Tour</h3>
          </div>

          <div className="destination-card">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />
            <h3>Maldives</h3>
          </div>

          <div className="destination-card">
            <img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" />
            <h3>Europe</h3>
          </div>
        </div>
      </section>

      <section className="why-us">
        <h2>Why Choose Us?</h2>

        <div className="why-grid">
          <div>
            <h3>✅ Best Price</h3>
            <p>Affordable packages with transparent pricing.</p>
          </div>

          <div>
            <h3>✅ Trusted Service</h3>
            <p>Professional travel planning and customer support.</p>
          </div>

          <div>
            <h3>✅ Custom Packages</h3>
            <p>Travel plans designed according to your budget and needs.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready For Your Next Trip?</h2>
        <p>Contact us today and plan your dream holiday.</p>
        <button>Contact Now</button>
      </section>
    </>
  );
}

export default Home;