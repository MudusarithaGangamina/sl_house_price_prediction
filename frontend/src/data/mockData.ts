export const districtAreaMap: Record<string, string[]> = {
  Colombo: [
    "Bambalapitiya",
    "Borella",
    "Dehiwala",
    "Kollupitiya",
    "Mount Lavinia",
    "Narahenpita",
    "Nugegoda",
    "Rajagiriya",
    "Wellawatte",
  ],
  Galle: ["Galle Fort", "Hikkaduwa", "Karapitiya", "Unawatuna"],
  Kandy: ["Kandy City", "Katugastota", "Peradeniya", "Tennekumbura", "Gatambe"],
  Gampaha: [
    "Ja-Ela",
    "Kadawatha",
    "Negombo",
    "Ragama",
    "Wattala",
    "Gampaha Town",
  ],
  Hambantota: ["Ambalantota", "Tangalle", "Hambantota Town"],
  Jaffna: ["Jaffna Town", "Chunnakam", "Nallur", "Kokuvil"],
  "Nuwara Eliya": ["Nuwara Eliya Central"],
  Ratnapura: ["Ratnapura Town", "Pelmadulla", "Kuruwita"],
};

export const waterSupplyOptions = ["Pipe-borne", "Well Water"];
export const electricityOptions = ["Single Phase", "Three Phase"];

export interface PropertyFormData {
  perch: number;
  bedrooms: number;
  bathrooms: number;
  kitchen_area_sqft: number;
  parking_spots: number;
  has_garden: boolean;
  has_ac: boolean;
  floors: number;
  year_built: number;
  district: string;
  area: string;
  water_supply: string;
  electricity: string;
}

export const defaultFormData: PropertyFormData = {
  perch: 15,
  bedrooms: 3,
  bathrooms: 2,
  kitchen_area_sqft: 112,
  parking_spots: 2,
  has_garden: true,
  has_ac: false,
  floors: 2,
  year_built: 2022,
  district: "Colombo",
  area: "Borella",
  water_supply: "Pipe-borne",
  electricity: "Three Phase",
};

export interface PredictionResult {
  predictedPrice: number;
  confidence: number;
  rangeLow: number;
  rangeHigh: number;
}
