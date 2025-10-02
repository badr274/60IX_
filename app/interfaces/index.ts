export interface IClaimData {
  id: number;
  location: string;
  status: "used" | "new" | "canceled";
  title: string;
  discount: number;
  price: number;
}
interface WorkingHour {
  day: string;
  from: string;
  to: string;
}

interface BranchDetails {
  thumbnail: string;
  branchType: string;
  desc: string;
  images: string[];
  workingHours: WorkingHour[];
  address: string;
  lat: number;
  lng: number;
  contact: string;
}

export interface IBranch {
  id: number;
  name: string;
  region: string;
  open: boolean;
  details: BranchDetails;
}
