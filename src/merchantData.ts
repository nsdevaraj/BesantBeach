export type Category = 'Restaurant' | 'Grocery' | 'Cafe/Dessert';

export interface Merchant {
  id: string;
  name: string;
  category: Category;
  address: string;
  lat: number;
  lng: number;
  accepts: string[];
}

export const merchants: Merchant[] = [
  {
    id: '1',
    name: "Domino's Pizza",
    category: 'Restaurant',
    address: 'No 66, 2nd Ave, GOCHS Colony, Besant Nagar',
    lat: 13.0016,
    lng: 80.2690,
    accepts: ['Pluxee Card', 'Sodexo Meal Pass'],
  },
  {
    id: '2',
    name: 'KFC',
    category: 'Restaurant',
    address: "5th Avenue, Elliot's Beach, Besant Nagar",
    lat: 13.0010,
    lng: 80.2721,
    accepts: ['Pluxee Card'],
  },
  {
    id: '3',
    name: 'Burger King',
    category: 'Restaurant',
    address: "Elliot's Beach Promenade, Besant Nagar",
    lat: 13.0003,
    lng: 80.2735,
    accepts: ['Pluxee Card', 'Sodexo Meal Pass'],
  },
  {
    id: '4',
    name: 'Subway',
    category: 'Restaurant',
    address: '2nd Avenue, Besant Nagar',
    lat: 13.0022,
    lng: 80.2685,
    accepts: ['Pluxee Card', 'Sodexo Meal Pass'],
  },
  {
    id: '5',
    name: 'Adyar Ananda Bhavan (A2B)',
    category: 'Restaurant',
    address: '1st Avenue, Besant Nagar',
    lat: 12.9997,
    lng: 80.2690,
    accepts: ['Pluxee Card'],
  },
  {
    id: '6',
    name: 'Grace Super Market',
    category: 'Grocery',
    address: '4th Main Road, Besant Nagar',
    lat: 13.0035,
    lng: 80.2680,
    accepts: ['Pluxee Card', 'Sodexo Premium Pass'],
  },
  {
    id: '7',
    name: 'Murugan Idli Shop',
    category: 'Restaurant',
    address: '2nd Avenue, Besant Nagar',
    lat: 13.0012,
    lng: 80.2695,
    accepts: ['Pluxee Card'],
  },
  {
    id: '8',
    name: 'Nilgiris Supermarket',
    category: 'Grocery',
    address: '3rd Avenue, Besant Nagar',
    lat: 13.0008,
    lng: 80.2675,
    accepts: ['Pluxee Card'],
  },
  {
    id: '9',
    name: 'Starbucks Coffee',
    category: 'Cafe/Dessert',
    address: '5th Avenue, Besant Nagar',
    lat: 13.0005,
    lng: 80.2725,
    accepts: ['Pluxee Card'],
  },
  {
    id: '10',
    name: 'Ibaco',
    category: 'Cafe/Dessert',
    address: '2nd Avenue, Besant Nagar',
    lat: 13.0018,
    lng: 80.2692,
    accepts: ['Pluxee Card'],
  }
];
