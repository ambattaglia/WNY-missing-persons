export type CaseType = 'Missing Person' | 'Unidentified Person';
export type CaseStatus = 'Active' | 'Cold Case' | 'Resolved';

export interface CaseRecord {
  id: string;
  type: CaseType;
  status: CaseStatus;
  name: string;
  ageAtIncident: string;
  currentAge?: string;
  incidentDate: string;
  county: string;
  city: string;
  photoUrl: string;
  gender: 'Female' | 'Male' | 'Other' | 'Unknown';
  height?: string;
  weight?: string;
  hairColor?: string;
  eyeColor?: string;
  identifyingFeatures: string[];
  summary: string;
  fullNarrative: string;
  investigatingAgency: string;
  agencyPhone: string;
  caseNumber: string;
  namusId?: string;
  ncmecId?: string;
  isUrgent?: boolean;
}

export const WNY_COUNTIES = [
  'All Counties',
  'Erie County',
  'Monroe County',
  'Niagara County',
  'Chautauqua County',
  'Cattaraugus County',
  'Allegany County',
  'Genesee County',
  'Orleans County',
  'Wyoming County',
] as const;

// ============================================================================
// WEEKLY CASES DATABASE
// To add a new case, copy the template below and paste it into the casesData array:
//
// {
//   id: "wny-" + Date.now(),
//   type: "Missing Person", // or "Unidentified Person"
//   status: "Active",       // "Active" | "Cold Case" | "Resolved"
//   name: "Person's Name",
//   ageAtIncident: "25",
//   currentAge: "25",
//   incidentDate: "Month DD, YYYY",
//   county: "Erie County",  // Choose from WNY_COUNTIES above
//   city: "Buffalo, NY",
//   photoUrl: "https://your-photo-url-here.jpg",
//   gender: "Female",       // "Female" | "Male" | "Other" | "Unknown"
//   height: "5'6\"",
//   weight: "130 lbs",
//   hairColor: "Brown",
//   eyeColor: "Brown",
//   identifyingFeatures: ["Tattoo on left wrist", "Last seen wearing gray coat"],
//   summary: "Short 1-2 sentence description for the card.",
//   fullNarrative: "Detailed explanation of when and where they were last seen.",
//   investigatingAgency: "Buffalo Police Department",
//   agencyPhone: "(716) 851-4444",
//   caseNumber: "BPD-2024-00000",
//   namusId: "MP12345", // Optional: NamUs ID if available
//   isUrgent: false
// },
// ============================================================================

export const casesData: CaseRecord[] = [
  {
    id: 'wny-mp-judith-threlkeld',
    type: 'Missing Person',
    status: 'Cold Case',
    name: 'Judith Threlkeld',
    ageAtIncident: '22',
    incidentDate: 'March 8, 1976',
    county: 'Chautauqua County',
    city: 'Silver Creek, NY',
    photoUrl: '/judith-threlkeld.png',
    gender: 'Female',
    height: '5\'11"',
    weight: '180 lbs',
    hairColor: 'Brown',
    eyeColor: 'Blue',
    identifyingFeatures: [
      'Last seen wearing blue jeans, a khaki shirt, a blue sweater, and navy blue suede coat',
      'Carrying a brown purse',
      'Last seen by her brother while walking home on Central Avenue',
    ],
    summary: 'Judith Threlkeld was 22 when she disappeared from Silver Creek, New York, on March 8, 1976.',
    fullNarrative: 'Judith Threlkeld was last seen by her brother walking home on Central Avenue from the Anderson-Lee Library in Silver Creek, New York. Investigators are seeking information about a person who may have been driving a dump truck on Howard Street in 1976. The person was described as a male in his mid-twenties with sandy blonde hair.',
    investigatingAgency: 'Chautauqua County investigative lead - Detective Tarpley',
    agencyPhone: '(716) 753-4578',
    caseNumber: '1976-Missing-Person',
    isUrgent: false,
  },
];
