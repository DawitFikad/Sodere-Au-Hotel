const STORAGE_KEY = 'auhotel_reviews';

const seedReviews = [
  {
    id: 1,
    name: 'Alastair C.',
    rating: 5,
    text: 'Good rooms, great very friendly staff, tasty food, excellent value - this was the perfect and most welcoming base for the time spent in Addis.',
    date: '2026-05-15',
    source: 'Tripadvisor',
  },
  {
    id: 2,
    name: 'John Doe',
    rating: 4,
    text: 'Great location in the Kirkos neighborhood. Close to Meskel Square and museums. The staff is very helpful.',
    date: '2026-05-20',
    source: 'Google Reviews',
  },
  {
    id: 3,
    name: 'Sarah Miller',
    rating: 5,
    text: 'A true boutique gem in Addis. The atmosphere is cozy and the service is personalized. Highly recommend the coffee shop!',
    date: '2026-05-10',
    source: 'Booking.com',
  },
  {
    id: 4,
    name: 'Michael T.',
    rating: 4,
    text: 'Excellent service and very clean rooms. The breakfast was delicious and had many options.',
    date: '2026-04-25',
    source: 'Google Reviews',
  },
  {
    id: 5,
    name: 'Elena R.',
    rating: 5,
    text: 'Best stay in Addis Ababa! The staff goes above and beyond to make you feel at home.',
    date: '2026-04-15',
    source: 'Expedia',
  },
  {
    id: 6,
    name: 'David K.',
    rating: 4,
    text: 'Very convenient location for business travelers. Fast Wi-Fi and quiet environment.',
    date: '2026-03-30',
    source: 'Google Reviews',
  },
  {
    id: 7,
    name: 'Sophia L.',
    rating: 5,
    text: 'Beautifully decorated rooms and very comfortable beds. Loved the traditional touch.',
    date: '2026-03-10',
    source: 'Hotels.com',
  },
  {
    id: 8,
    name: 'James O.',
    rating: 4,
    text: 'Friendly atmosphere and great value for money. Will definitely come back.',
    date: '2026-02-20',
    source: 'Google Reviews',
  }
];

// Add more mock reviews to reach 32 reviews with a 4.5 average
const generateMockReviews = () => {
  const reviews = [...seedReviews];
  const targetCount = 32;
  const currentCount = reviews.length;
  
  for (let i = currentCount + 1; i <= targetCount; i++) {
    const rating = i % 2 === 0 ? 5 : 4; // Alternate between 4 and 5 to get ~4.5 average
    reviews.push({
      id: i,
      name: `Guest ${i}`,
      rating: rating,
      text: 'Wonderful experience at Sodere Hotel AU. The hospitality was exceptional and the facilities were top-notch.',
      date: `2026-01-${(i % 28) + 1}`,
      source: 'Google Reviews',
    });
  }
  return reviews;
};

const finalSeedReviews = generateMockReviews();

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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(finalSeedReviews));
  return finalSeedReviews;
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
