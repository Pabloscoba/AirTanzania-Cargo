
export enum Language {
  EN = 'English',
  SW = 'Kiswahili'
}

export interface ShipmentStatus {
  awb: string;
  status: 'Pending' | 'In Transit' | 'Arrived' | 'Cleared' | 'Delivered';
  origin: string;
  destination: string;
  weight: number;
  pieces: number;
  lastUpdated: string;
  history: {
    date: string;
    location: string;
    description: string;
  }[];
}

export interface CargoProduct {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface User {
  id: string;
  name: string;
  role: 'Agent' | 'Corporate' | 'Forwarder';
  email: string;
  company: string;
}
