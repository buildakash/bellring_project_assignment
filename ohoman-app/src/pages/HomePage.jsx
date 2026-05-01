import { useState } from "react";
import SearchBox from "../components/SearchBox";
import ProviderCard from "../components/ProviderCard";
import BookingModal from "../components/BookingModal";
import { getProviders, createBooking } from "../services/api";

function HomePage({ user }) {
  const [location, setLocation] = useState(user?.location || "");
  const [service, setService] = useState("");
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("ohomanUser");
    window.location.reload();
  };

  const handleSearch = async () => {
    setLoading(true);
    setMessage("");

    const data = await getProviders(service, location, sortBy, availableOnly);
    setProviders(data);

    setLoading(false);
  };

  const handleBooking = async () => {
    await createBooking({
      userId: user._id,
      providerId: selectedProvider._id,
      service: selectedProvider.service,
      price: selectedProvider.price
    });

    setMessage("Booking confirmed successfully ✅");
    setSelectedProvider(null);
  };

  return (
    <div className="home-page">
      <nav className="top-nav">
        <div>
          <h2>OhoMAN</h2>
          <p>Local services, booked faster</p>
        </div>

        <div className="user-chip">
          <span>{user.name?.charAt(0).toUpperCase()}</span>
          <div>
            <b>{user.name}</b>
            <small>{user.location || "Location not set"}</small>
          </div>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <section className="home-hero">
        <div>
          <span className="badge">Trusted Local Services</span>
          <h1>Find the right service provider near you</h1>
          <p>
            Search by location and service, compare rating, distance and
            availability, then confirm your booking in a few clicks.
          </p>
        </div>

        <div className="hero-stats">
          <div>
            <h3>3+</h3>
            <p>Service Categories</p>
          </div>
          <div>
            <h3>Fast</h3>
            <p>Booking Flow</p>
          </div>
          <div>
            <h3>Smart</h3>
            <p>Sort & Filters</p>
          </div>
        </div>
      </section>

   

      <SearchBox
        location={location}
        service={service}
        setLocation={setLocation}
        setService={setService}
        sortBy={sortBy}
        setSortBy={setSortBy}
        availableOnly={availableOnly}
        setAvailableOnly={setAvailableOnly}
        onSearch={handleSearch}
      />

      {message && <div className="message">{message}</div>}

      {loading && <div className="loader">Finding best providers near you...</div>}

      {!loading && providers.length === 0 && (
        <div className="empty-state">
          <h3>Start your search</h3>
          <p>Select a service and enter your location to view matching providers.</p>
        </div>
      )}

      {providers.length > 0 && (
        <div className="result-heading">
          <h2>Available Providers</h2>
          <p>{providers.length} providers found</p>
        </div>
      )}

      <div className="provider-grid">
        {providers.map((p) => (
          <ProviderCard key={p._id} provider={p} onBook={setSelectedProvider} />
        ))}
      </div>

      <BookingModal
        provider={selectedProvider}
        onConfirm={handleBooking}
        onCancel={() => setSelectedProvider(null)}
      />
    </div>
  );
}

export default HomePage;