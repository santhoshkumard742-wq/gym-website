
export interface Program {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  socials: {
    instagram: string;
    twitter: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  image: string;
}
