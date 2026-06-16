export type Gender = 'male' | 'female';

export type MemberLevel = 'OW' | 'AOW' | 'Rescue' | 'DiveMaster' | 'Instructor';

export type MemberStatus = 'active' | 'inactive' | 'suspended';

export type CertificationStatus = 'pending' | 'approved' | 'expired' | 'rejected';

export type EquipmentCategory = 'BCD' | 'Regulator' | 'Wetsuit' | 'Mask' | 'Fins' | 'Tank' | 'Other';

export type EquipmentStatus = 'in_stock' | 'rented' | 'maintenance' | 'retired';

export type TankMaterial = 'Steel' | 'Aluminum';

export type RentStatus = 'active' | 'returned' | 'overdue' | 'damaged';

export type TripDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'technical';

export type TripStatus = 'draft' | 'open' | 'closed' | 'ongoing' | 'completed' | 'cancelled';

export type PaymentStatus = 'pending' | 'paid' | 'refunded';

export type ParticipantStatus = 'pending' | 'approved' | 'waitlist' | 'cancelled';

export type FillingMedium = 'Air' | 'Nitrox32' | 'Nitrox36' | 'Trimix' | 'Oxygen';

export type DiveSiteDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type CurrentLevel = 'none' | 'mild' | 'strong';

export type IncidentType = 'injury' | 'illness' | 'equipment_failure' | 'near_miss' | 'dcs' | 'drowning' | 'other';

export type IncidentSeverity = 'minor' | 'moderate' | 'severe' | 'fatal';

export type IncidentStatus = 'reported' | 'investigating' | 'resolved' | 'closed';

export type SafetyTrainingType = 'first_aid' | 'cpr' | 'oxygen' | 'rescue' | 'dcs' | 'emergency_protocol' | 'other';

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface MedicalInfo {
  conditions: string[];
  allergies: string[];
}

export interface TrainingRecord {
  courseName: string;
  startDate: string;
  endDate: string;
  instructor: string;
  score: number;
}

export interface Certification {
  id: string;
  memberId: string;
  type: string;
  certNumber: string;
  issueDate: string;
  expiryDate: string;
  issuer: string;
  status: CertificationStatus;
  reviewNotes?: string;
  trainingRecord?: TrainingRecord;
}

export interface Member {
  id: string;
  name: string;
  gender: Gender;
  phone: string;
  email: string;
  level: MemberLevel;
  levelDate: string;
  totalDives: number;
  certifications: Certification[];
  emergencyContact: EmergencyContact;
  medicalInfo: MedicalInfo;
  status: MemberStatus;
  joinDate: string;
  avatar?: string;
}

export interface TankInfo {
  capacity: number;
  material: TankMaterial;
  hydroTestDate: string;
  nextHydroTestDate: string;
  visualTestDate: string;
  workingPressure: number;
}

export interface RentCondition {
  rent: string;
  return?: string;
}

export interface RentRecord {
  id: string;
  equipmentId: string;
  memberId: string;
  tripId?: string;
  rentDate: string;
  dueDate: string;
  returnDate?: string;
  condition: RentCondition;
  status: RentStatus;
}

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  status: EquipmentStatus;
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  tankInfo?: TankInfo;
  rentRecords?: RentRecord[];
}

export interface TripParticipant {
  memberId: string;
  signupDate: string;
  paymentStatus: PaymentStatus;
  status: ParticipantStatus;
  notes?: string;
}

export interface EquipmentListItem {
  equipmentId: string;
  quantity: number;
}

export interface BuddyPair {
  member1Id: string;
  member2Id: string;
}

export interface Trip {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  location: string;
  diveSites: string[];
  startDate: string;
  endDate: string;
  difficulty: TripDifficulty;
  minLevel: string;
  capacity: number;
  price: number;
  instructorIds: string[];
  participants: TripParticipant[];
  status: TripStatus;
  equipmentList: EquipmentListItem[];
  buddyPairs?: BuddyPair[];
}

export interface FillingRecord {
  id: string;
  tankId: string;
  memberId?: string;
  tripId?: string;
  medium: FillingMedium;
  startPressure: number;
  endPressure: number;
  temperature: number;
  operatorId: string;
  startTime: string;
  endTime: string;
  notes?: string;
  inspectionPassed: boolean;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface DiveSite {
  id: string;
  name: string;
  location: string;
  coordinates: Coordinates;
  maxDepth: number;
  avgVisibility: number;
  avgTemperature: number;
  difficulty: DiveSiteDifficulty;
  description: string;
  highlights: string[];
  marineLife: string[];
}

export interface SafetyStop {
  depth: number;
  time: number;
}

export interface DiveConditions {
  current: CurrentLevel;
  surge: CurrentLevel;
}

export interface DiveLog {
  id: string;
  memberId: string;
  tripId?: string;
  diveSiteId: string;
  date: string;
  diveNumber: number;
  buddyName: string;
  maxDepth: number;
  avgDepth: number;
  bottomTime: number;
  totalTime: number;
  safetyStop: SafetyStop[];
  startPressure: number;
  endPressure: number;
  waterTemp: number;
  airTemp: number;
  visibility: number;
  weight: number;
  conditions: DiveConditions;
  marineLife: string[];
  photos?: string[];
  notes: string;
  instructorVerified: boolean;
  instructorId?: string;
  verifiedDate?: string;
}

export interface Witness {
  name: string;
  contact: string;
  statement: string;
}

export interface Investigation {
  investigator: string;
  startDate: string;
  endDate?: string;
  findings: string;
  rootCause: string;
}

export interface CorrectiveAction {
  action: string;
  responsible: string;
  dueDate: string;
  completed: boolean;
  completedDate?: string;
}

export interface Incident {
  id: string;
  type: IncidentType;
  severity: IncidentSeverity;
  date: string;
  time: string;
  location: string;
  diveSiteId?: string;
  tripId?: string;
  involvedMembers: string[];
  reporterId: string;
  description: string;
  immediateActions: string;
  photos?: string[];
  witnesses: Witness[];
  status: IncidentStatus;
  investigation?: Investigation;
  correctiveActions?: CorrectiveAction[];
  lessonsLearned?: string;
}

export interface TrainingParticipant {
  memberId: string;
  passed: boolean;
  score?: number;
}

export interface SafetyTraining {
  id: string;
  title: string;
  type: SafetyTrainingType;
  date: string;
  duration: number;
  instructor: string;
  participants: TrainingParticipant[];
  materials: string[];
  notes: string;
}
