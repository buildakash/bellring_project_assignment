const API_BASE_URL = "http://localhost:5000/api";

export const signupUser = async (userData) => {
  const res = await fetch(`${API_BASE_URL}/users/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });

  return res.json();
};

export const loginUser = async (loginData) => {
  const res = await fetch(`${API_BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(loginData)
  });

  return res.json();
};

export const getProviders = async (
  service,
  location,
  sortBy,
  availableOnly
) => {
  const params = new URLSearchParams();

  if (service) params.append("service", service);
  if (location) params.append("location", location);
  if (sortBy) params.append("sortBy", sortBy);
  if (availableOnly) params.append("available", "true");

  const res = await fetch(`${API_BASE_URL}/providers?${params.toString()}`);
  const result = await res.json();

  return result.data || [];
};

export const createBooking = async (bookingData) => {
  const res = await fetch(`${API_BASE_URL}/bookings/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookingData)
  });

  return res.json();
};