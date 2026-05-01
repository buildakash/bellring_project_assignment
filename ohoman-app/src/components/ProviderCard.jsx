function ProviderCard({ provider, onBook }) {
  return (
    <div className="provider-card" loading="lazy">
      <div className="card-top">
        <div>
          <h3>{provider.name}</h3>
          <p>{provider.service}</p>
        </div>

        <span className={provider.available ? "status active" : "status inactive"}>
          {provider.available ? "Available" : "Busy"}
        </span>
      </div>

      <div className="card-info">
        <p>⭐ {provider.rating} Rating</p>
        <p>📍 {provider.distance} km away</p>
        <p>💰 ₹{provider.price}</p>
      </div>

      <button onClick={() => onBook(provider)}>Book Now</button>
    </div>
  );
}

export default ProviderCard;