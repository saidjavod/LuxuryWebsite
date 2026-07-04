export interface PropertySpec {
  label: string;
  value: string;
  category: 'location' | 'size' | 'price' | 'bedrooms' | 'bathrooms' | 'garage' | 'views' | 'year';
}

export interface Property {
  id: string;
  name: string;
  headline: string;
  description: string;
  price: string;
  priceNumeric: number;
  location: string;
  imageUrl: string;
  specs: {
    location: string;
    size: string;
    price: string;
    bedrooms: string;
    bathrooms: string;
    garage: string;
    views: string;
    year: string;
  };
  details: string[];
}
