export interface Patient {
  id: string;
  name: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  phone?: string;
  email?: string;
  address?: string;
  scans: Array<{
    id: string;
    date: string;
    imageName: string;
    resultId?: string;
  }>;
}
