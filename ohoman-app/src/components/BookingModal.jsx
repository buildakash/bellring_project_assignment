function BookingModal({ provider, onConfirm, onCancel }) {
  if (!provider) return null;

  return (
    <div className="modal-overlay">
      <div className="booking-modal">
        <h2>Confirm Booking</h2>

        <div className="booking-summary">
          <h3>{provider.name}</h3>
          <p>Service: {provider.service}</p>
          <p>Rating: ⭐ {provider.rating}</p>
          <p>Distance: {provider.distance} km</p>
          <p className="price">Total Price: ₹{provider.price}</p>
        </div>

        <div className="modal-actions">
          <button onClick={onConfirm}>Confirm Booking</button>
          <button className="secondary-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;