export type PetStatus = 'available' | 'pending' | 'sold';

export interface Pet {
  id: number;
  name: string;
  photoUrls: string[];
  status: PetStatus;
  category?: { id: number; name: string };
  tags?: Array<{ id: number; name: string }>;
}