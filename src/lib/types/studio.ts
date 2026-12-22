export interface IStudio {
  _id: string;
  title: string;
  category: string;
  hourlyRate: string;
  securityDeposit: string;
  maxCapacity: string;
  location: string;
  imageUrl: string;
  amenitiesList: string;
  detailedOverview: string;
  userName: string;
  email: string;
  ownerEmail?: string;
  images?: string[];
}
