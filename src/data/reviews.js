const STORAGE_KEY = 'auhotel_reviews';

const seedReviews = [
  {
    id: 1,
    name: 'Alastair C.',
    rating: 5,
    text: 'Good rooms, great very friendly staff, tasty food, excellent value - this was the perfect and most welcoming base for the time spent in Addis.',
    date: '2025-12-15',
    source: 'Tripadvisor',
  },
  {
    id: 2,
    name: 'John Doe',
    rating: 4,
    text: 'Great location in the Kirkos neighborhood. Close to Meskel Square and museums. The staff is very helpful.',
    date: '2026-01-20',
    source: 'Google Reviews',
  },
  {
    id: 3,
    name: 'Sarah Miller',
    rating: 5,
    text: 'A true boutique gem in Addis. The atmosphere is cozy and the service is personalized. Highly recommend the coffee shop!',
    date: '2026-02-10',
    source: 'Booking.com',
  },
];

const getStoredReviews = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return null;
};

export const getReviews = () => {
  const stored = getStoredReviews();
  if (stored) return stored.sort((a, b) => new Date(b.date) - new Date(a.date));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedReviews));
  return seedReviews;
};

export const getOverallRating = () => {
  const reviews = getReviews();
  if (!reviews.length) return { average: 0, count: 0 };
  const total = reviews.reduce((sum, r) => sum + r.rating, 0);
  return { average: (total / reviews.length).toFixed(1), count: reviews.length };
};

export const getRatingDistribution = () => {
  const reviews = getReviews();
  const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => { if (dist[r.rating] !== undefined) dist[r.rating]++; });
  return dist;
};

export const addReview = (review) => {
  const reviews = getReviews();
  const newReview = {
    ...review,
    id: Date.now(),
    date: new Date().toISOString().split('T')[0],
  };
  reviews.unshift(newReview);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  return newReview;
};
