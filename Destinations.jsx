function Destinations() {
  const destinations = [
    {
      title: "Goa",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
      price: "₹9,999",
      days: "4 Days / 3 Nights",
    },
    {
      title: "Manali",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
      price: "₹12,999",
      days: "5 Days / 4 Nights",
    },
    {
      title: "Maldives",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      price: "₹49,999",
      days: "5 Days / 4 Nights",
    },
    {
      title: "Dubai",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      price: "₹39,999",
      days: "4 Days / 3 Nights",
    },
    {
      title: "Singapore",
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
      price: "₹44,999",
      days: "5 Days / 4 Nights",
    },
    {
      title: "Paris",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      price: "₹89,999",
      days: "6 Days / 5 Nights",
    },
  ];

  return (
    <>
      <section className="destination-hero">
        <h1>Popular Destinations</h1>
        <p>Choose your dream destination and start your journey with us.</p>
      </section>

      <section className="destination-page">
        <h2>Explore Our Best Tour Packages</h2>
        <p className="section-text">
          We offer domestic and international travel packages with hotel,
          transport, sightseeing and full travel support.
        </p>

        <div className="destination-grid">
          {destinations.map((place, index) => (
            <div className="destination-card" key={index}>
              <img src={place.image} alt={place.title} />

              <div className="destination-info">
                <h3>{place.title}</h3>
                <p>{place.days}</p>
                <h4>Starting From {place.price}</h4>
                <button>View Package</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="tour-types">
        <h2>Tour Categories</h2>

        <div className="tour-grid">
          <div>
            <h3>💑 Honeymoon Tours</h3>
            <p>Romantic destinations for newly married couples.</p>
          </div>

          <div>
            <h3>👨‍👩‍👧 Family Tours</h3>
            <p>Safe and comfortable family holiday packages.</p>
          </div>

          <div>
            <h3>🏢 Corporate Tours</h3>
            <p>Group travel and corporate outing management.</p>
          </div>

          <div>
            <h3>🌍 International Tours</h3>
            <p>Dubai, Maldives, Singapore, Europe and more.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Destinations;