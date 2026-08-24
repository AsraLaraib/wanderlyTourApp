// Destination data — used by Home, Destinations, and Tours pages.
// Each object has an `id` so React can use stable keys when rendering lists
export const destinations = [
  {
    id: 1,
    name: 'Hunza Valley',
    country: 'Pakistan',
    category: 'Mountains',
    image: 'https://images.pexels.com/photos/15916728/pexels-photo-15916728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A breathtaking valley of snow-capped peaks, terraced fields, and ancient forts in northern Pakistan.',
    price: 899,
    rating: 4.9,
    popular: true,
  },
  {
    id: 2,
    name: 'Skardu',
    country: 'Pakistan',
    category: 'Mountains',
    image: 'https://images.pexels.com/photos/19442074/pexels-photo-19442074.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Gateway to the Karakoram, with serene alpine lakes, deserts, and the world\'s most dramatic mountains.',
    price: 1099,
    rating: 4.8,
    popular: true,
  },
  {
    id: 3,
    name: 'Murree',
    country: 'Pakistan',
    category: 'Hill Stations',
    image: 'https://images.pexels.com/photos/13458601/pexels-photo-13458601.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'A classic hill station with pine forests, cool breezes, and panoramic views just outside Islamabad.',
    price: 399,
    rating: 4.5,
    popular: true,
  },
  {
    id: 4,
    name: 'Swat Valley',
    country: 'Pakistan',
    category: 'Hill Stations',
    image: 'https://images.pexels.com/photos/38278953/pexels-photo-38278953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'The "Switzerland of the East" — emerald rivers, alpine meadows, and ancient Buddhist heritage.',
    price: 599,
    rating: 4.7,
    popular: true,
  },
  {
    id: 5,
    name: 'Istanbul',
    country: 'Turkey',
    category: 'Cities',
    image: 'https://images.pexels.com/photos/34461178/pexels-photo-34461178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Where two continents meet — grand mosques, bustling bazaars, and the shimmering Bosphorus.',
    price: 1299,
    rating: 4.8,
    popular: true,
  },
  {
    id: 6,
    name: 'Dubai',
    country: 'UAE',
    category: 'Cities',
    image: 'https://images.pexels.com/photos/19612315/pexels-photo-19612315.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Futuristic skylines, golden deserts, luxury shopping, and world-class entertainment in the Gulf.',
    price: 1599,
    rating: 4.9,
    popular: true,
  },
];

// Unique category list for filter dropdowns — derived from the data so it
// stays in sync automatically
export const destinationCategories = [
  'All',
  ...new Set(destinations.map((d) => d.category)),
];
