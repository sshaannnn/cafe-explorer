export interface Review {
  id: string;
  cafeId: string;
  userId: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  hasPower?: boolean;
  isMine?: boolean;
}

export interface Cafe {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address?: string;
  rating: number;
  reviews: Review[];
}
