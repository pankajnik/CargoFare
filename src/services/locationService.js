const MOCK_LOCATIONS = [
  "Mumbai, India",
  "Delhi, India",
  "Bangalore, India",
  "Hyderabad, India",
  "Chennai, India",
  "Pune, India",
  "Ahmedabad, India",
  "Kolkata, India",
  "Jaipur, India",
  "Indore, India",
  "Nagpur, India",
  "Noida, India",
  "Gurgaon, India",
];

export function fetchLocations(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = MOCK_LOCATIONS.filter((loc) =>
        loc.toLowerCase().includes(query.toLowerCase()),
      ).slice(0, 6);

      resolve(results);
    }, 500); // simulate network delay
  });
}
