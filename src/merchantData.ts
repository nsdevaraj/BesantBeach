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
  // Besant Nagar (approx. 13.0010, 80.2710)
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
  },
  
  // Adyar (approx. 13.0050, 80.2580)
  {
    id: '11',
    name: 'Sangeetha Veg Restaurant',
    category: 'Restaurant',
    address: 'Gandhi Nagar, 1st Main Rd, Adyar',
    lat: 13.0080,
    lng: 80.2570,
    accepts: ['Pluxee Card', 'Sodexo Meal Pass'],
  },
  {
    id: '12',
    name: 'Kovai Pazhamudir Nilayam',
    category: 'Grocery',
    address: 'LB Road, Adyar',
    lat: 13.0040,
    lng: 80.2560,
    accepts: ['Pluxee Card'],
  },
  {
    id: '13',
    name: 'Cafe Coffee Day',
    category: 'Cafe/Dessert',
    address: 'Sardar Patel Road, Adyar',
    lat: 13.0075,
    lng: 80.2585,
    accepts: ['Pluxee Card'],
  },
  {
    id: '14',
    name: 'Nithya Amirtham',
    category: 'Restaurant',
    address: 'Kasturba Nagar, Adyar',
    lat: 13.0065,
    lng: 80.2555,
    accepts: ['Pluxee Card', 'Sodexo Premium Pass'],
  },

  // Thiruvanmiyur (approx. 12.9850, 80.2590)
  {
    id: '15',
    name: "Domino's Pizza",
    category: 'Restaurant',
    address: 'LB Road, Thiruvanmiyur',
    lat: 12.9860,
    lng: 80.2580,
    accepts: ['Pluxee Card'],
  },
  {
    id: '16',
    name: 'Reliance Smart Point',
    category: 'Grocery',
    address: 'Kamaraj Nagar, Thiruvanmiyur',
    lat: 12.9840,
    lng: 80.2600,
    accepts: ['Pluxee Card', 'Sodexo Premium Pass'],
  },
  {
    id: '17',
    name: 'Hot Breads',
    category: 'Cafe/Dessert',
    address: 'East Coast Road (ECR), Thiruvanmiyur',
    lat: 12.9870,
    lng: 80.2575,
    accepts: ['Pluxee Card'],
  },
  {
    id: '18',
    name: 'Taco Bell',
    category: 'Restaurant',
    address: 'OMR, near Thiruvanmiyur Depot',
    lat: 12.9820,
    lng: 80.2550,
    accepts: ['Pluxee Card'],
  },

  // Mylapore (approx. 13.0330, 80.2680)
  {
    id: '19',
    name: 'Ratna Cafe',
    category: 'Restaurant',
    address: 'South Mada Street, Mylapore',
    lat: 13.0350,
    lng: 80.2675,
    accepts: ['Pluxee Card', 'Sodexo Meal Pass'],
  },
  {
    id: '20',
    name: 'Nilgiris Supermarket',
    category: 'Grocery',
    address: 'Luz Church Road, Mylapore',
    lat: 13.0320,
    lng: 80.2680,
    accepts: ['Pluxee Card'],
  },
  {
    id: '21',
    name: 'Vasantha Bhavan',
    category: 'Restaurant',
    address: 'RK Salai, Mylapore',
    lat: 13.0380,
    lng: 80.2650,
    accepts: ['Pluxee Card'],
  },

  // Velachery (approx. 12.9790, 80.2210)
  {
    id: '22',
    name: 'KFC',
    category: 'Restaurant',
    address: 'Velachery Main Road, Velachery',
    lat: 12.9780,
    lng: 80.2220,
    accepts: ['Pluxee Card', 'Sodexo Meal Pass'],
  },
  {
    id: '23',
    name: 'Spar Hypermarket',
    category: 'Grocery',
    address: 'Phoenix Marketcity, Velachery',
    lat: 12.9800,
    lng: 80.2200,
    accepts: ['Pluxee Card', 'Sodexo Premium Pass'],
  },
  {
    id: '24',
    name: 'Copper Chimney',
    category: 'Restaurant',
    address: 'Phoenix Marketcity, Velachery',
    lat: 12.9805,
    lng: 80.2205,
    accepts: ['Pluxee Card'],
  },

  // Kotturpuram (approx. 13.0230, 80.2440)
  {
    id: '25',
    name: 'Madras Square',
    category: 'Restaurant',
    address: 'Nawab Habibullah Ave, Kotturpuram',
    lat: 13.0232,
    lng: 80.2443,
    accepts: ['Pluxee Card'],
  },
  {
    id: '26',
    name: 'Gourmet Basket',
    category: 'Grocery',
    address: 'Ponnappa Street, Kotturpuram',
    lat: 13.0240,
    lng: 80.2450,
    accepts: ['Pluxee Card'],
  }
];
