export type DiverLevel = 'OW' | 'AOW' | 'Rescue' | 'DiveMaster' | 'Instructor';
export type CertificateStatus = '待审核' | '已通过' | '已过期' | '已驳回';
export type CertificateType = 'OW' | 'AOW' | 'Rescue' | 'DiveMaster' | 'Instructor' | '高氧空气' | '深潜' | '沉船潜水' | '水下摄影' | '夜潜';
export type EquipmentCategory = 'BCD' | '调节器' | '潜水服' | '面镜' | '脚蹼' | '气瓶' | '潜水电脑表' | '呼吸管';
export type EquipmentStatus = '可用' | '租借中' | '维修中' | '已报废';
export type RentalStatus = '进行中' | '已归还' | '逾期';
export type TripStatus = '报名中' | '已满员' | '进行中' | '已完成' | '已取消';
export type FillMedium = '压缩空气' | '高氧32' | '高氧36' | '三混气' | '纯氧';
export type LogEntryType = '训练潜' | '休闲潜' | '技术潜' | '夜潜' | '深潜' | '沉船潜';
export type IncidentType = '装备故障' | '减压病' | '溺水险情' | '海洋生物伤害' | '迷路失散' | '其他';
export type IncidentSeverity = '轻微' | '一般' | '严重' | '致命';
export type TrainingType = 'EFR紧急第一反应' | 'CPR心肺复苏' | '救援潜水员' | '氧气急救' | '水下导航' | '海洋生物识别';

export interface Member {
  id: string;
  name: string;
  phone: string;
  email: string;
  level: DiverLevel;
  totalDives: number;
  joinDate: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalInfo: {
    allergies: string[];
    chronicDiseases: string[];
    medications: string[];
    lastPhysicalDate: string;
    notes: string;
  };
  avatar?: string;
}

export interface Certificate {
  id: string;
  memberId: string;
  memberName: string;
  type: CertificateType;
  certNumber: string;
  issueDate: string;
  expiryDate: string;
  status: CertificateStatus;
  instructorName: string;
  trainingCenter: string;
  submitDate: string;
  reviewDate?: string;
  rejectReason?: string;
  documentUrl: string;
}

export interface Equipment {
  id: string;
  category: EquipmentCategory;
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  status: EquipmentStatus;
  size?: string;
  color?: string;
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  notes?: string;
  cylinderInfo?: {
    volume: number;
    material: '铝合金' | '钢';
    workingPressure: number;
    lastHydroTestDate: string;
    nextHydroTestDate: string;
    lastVisualInspectionDate: string;
    nextVisualInspectionDate: string;
  };
}

export interface RentalRecord {
  id: string;
  memberId: string;
  memberName: string;
  equipmentIds: string[];
  equipmentNames: string[];
  rentDate: string;
  expectedReturnDate: string;
  actualReturnDate?: string;
  status: RentalStatus;
  totalFee: number;
  deposit: number;
  depositRefunded: boolean;
  notes?: string;
  handledBy: string;
}

export interface TripParticipant {
  memberId: string;
  memberName: string;
  level: DiverLevel;
  buddyId?: string;
  buddyName?: string;
  signupDate: string;
  paymentStatus: '已支付' | '待支付' | '已退款';
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  maxParticipants: number;
  participants: TripParticipant[];
  diveSites: string[];
  price: number;
  includedItems: string[];
  organizer: string;
  description: string;
  meetingPoint: string;
  meetingTime: string;
}

export interface CylinderFillRecord {
  id: string;
  cylinderSerialNumber: string;
  equipmentId: string;
  medium: FillMedium;
  fillDate: string;
  fillPressure: number;
  targetPressure: number;
  operatorName: string;
  temperature: number;
  oxygenPercentage?: number;
  heliumPercentage?: number;
  notes?: string;
}

export interface DiveSite {
  id: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  maxDepth: number;
  avgDepth: number;
  waterTempMin: number;
  waterTempMax: number;
  visibilityMin: number;
  visibilityMax: number;
  difficulty: '初级' | '中级' | '高级' | '专家级';
  currentLevel: '无流' | '弱流' | '中等流' | '强流';
  marineLife: string[];
  highlights: string[];
  hazards: string[];
  bestSeason: string;
  description: string;
}

export interface DiveLog {
  id: string;
  memberId: string;
  memberName: string;
  diveNumber: number;
  date: string;
  diveSiteId: string;
  diveSiteName: string;
  entryType: '船潜' | '岸潜';
  entryTime: string;
  exitTime: string;
  maxDepth: number;
  avgDepth: number;
  bottomTime: number;
  surfaceInterval?: number;
  waterTemp: number;
  airTemp: number;
  visibility: number;
  startPressure: number;
  endPressure: number;
  gasUsed: number;
  weights: number;
  suitThickness: string;
  buddyName?: string;
  buddyLevel?: DiverLevel;
  guideName?: string;
  type: LogEntryType;
  conditions: string[];
  marineLifeSeen: string[];
  equipmentUsed: string[];
  safetyStop: boolean;
  safetyStopDepth?: number;
  safetyStopTime?: number;
  decoStops?: Array<{
    depth: number;
    time: number;
  }>;
  incidents: string[];
  notes: string;
  photos?: string[];
}

export interface IncidentRecord {
  id: string;
  date: string;
  time: string;
  type: IncidentType;
  severity: IncidentSeverity;
  location: string;
  diveSiteName?: string;
  involvedMembers: Array<{
    memberId: string;
    memberName: string;
    role: string;
  }>;
  description: string;
  immediateActions: string;
  injuries: string;
  medicalTreatment: string;
  witnesses: string[];
  reportedBy: string;
  reportDate: string;
  followUpRequired: boolean;
  followUpActions?: string;
  resolved: boolean;
  resolutionDate?: string;
  notes: string;
}

export interface SafetyTrainingRecord {
  id: string;
  memberId: string;
  memberName: string;
  type: TrainingType;
  trainingDate: string;
  completionDate?: string;
  expiryDate?: string;
  instructorName: string;
  trainingCenter: string;
  status: '培训中' | '已通过' | '未通过' | '已过期';
  score?: number;
  certificateNumber?: string;
  topicsCovered: string[];
  practicalAssessment: boolean;
  writtenAssessment: boolean;
  notes: string;
}

export const members: Member[] = [
  {
    id: 'M001',
    name: '张伟',
    phone: '13800138001',
    email: 'zhangwei@example.com',
    level: 'Instructor',
    totalDives: 486,
    joinDate: '2024-01-15',
    emergencyContact: {
      name: '李芳',
      phone: '13900139001',
      relationship: '妻子'
    },
    medicalInfo: {
      allergies: ['青霉素'],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2025-12-01',
      notes: '身体健康，无手术史'
    }
  },
  {
    id: 'M002',
    name: '王芳',
    phone: '13800138002',
    email: 'wangfang@example.com',
    level: 'DiveMaster',
    totalDives: 312,
    joinDate: '2024-02-20',
    emergencyContact: {
      name: '王建国',
      phone: '13900139002',
      relationship: '父亲'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: ['过敏性鼻炎'],
      medications: ['氯雷他定'],
      lastPhysicalDate: '2025-11-15',
      notes: '季节性过敏，不影响潜水'
    }
  },
  {
    id: 'M003',
    name: '李明',
    phone: '13800138003',
    email: 'liming@example.com',
    level: 'Rescue',
    totalDives: 156,
    joinDate: '2024-03-10',
    emergencyContact: {
      name: '张静',
      phone: '13900139003',
      relationship: '女友'
    },
    medicalInfo: {
      allergies: ['海鲜过敏'],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2026-01-10',
      notes: '海鲜过敏，需注意饮食'
    }
  },
  {
    id: 'M004',
    name: '刘洋',
    phone: '13800138004',
    email: 'liuyang@example.com',
    level: 'AOW',
    totalDives: 87,
    joinDate: '2024-04-05',
    emergencyContact: {
      name: '刘父',
      phone: '13900139004',
      relationship: '父亲'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: ['哮喘（轻度）'],
      medications: ['沙丁胺醇气雾剂'],
      lastPhysicalDate: '2025-10-20',
      notes: '轻度哮喘，潜水时携带急救药物，需医生评估'
    }
  },
  {
    id: 'M005',
    name: '陈静',
    phone: '13800138005',
    email: 'chenjing@example.com',
    level: 'OW',
    totalDives: 23,
    joinDate: '2024-05-12',
    emergencyContact: {
      name: '陈伟',
      phone: '13900139005',
      relationship: '哥哥'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2026-02-01',
      notes: '2024年开始学习潜水，初级水平'
    }
  },
  {
    id: 'M006',
    name: '杨帆',
    phone: '13800138006',
    email: 'yangfan@example.com',
    level: 'AOW',
    totalDives: 65,
    joinDate: '2024-06-18',
    emergencyContact: {
      name: '杨母',
      phone: '13900139006',
      relationship: '母亲'
    },
    medicalInfo: {
      allergies: ['花粉过敏'],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2025-12-20',
      notes: '春季花粉过敏，不影响潜水活动'
    }
  },
  {
    id: 'M007',
    name: '赵磊',
    phone: '13800138007',
    email: 'zhaolei@example.com',
    level: 'Rescue',
    totalDives: 198,
    joinDate: '2024-07-22',
    emergencyContact: {
      name: '赵丽',
      phone: '13900139007',
      relationship: '姐姐'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: ['高血压（控制中）'],
      medications: ['氨氯地平'],
      lastPhysicalDate: '2026-01-15',
      notes: '高血压控制良好，血压稳定在正常范围'
    }
  },
  {
    id: 'M008',
    name: '黄丽',
    phone: '13800138008',
    email: 'huangli@example.com',
    level: 'DiveMaster',
    totalDives: 287,
    joinDate: '2024-08-09',
    emergencyContact: {
      name: '黄父',
      phone: '13900139008',
      relationship: '父亲'
    },
    medicalInfo: {
      allergies: ['磺胺类药物'],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2025-11-30',
      notes: '资深潜水员，曾参加多项技术潜水培训'
    }
  },
  {
    id: 'M009',
    name: '周杰',
    phone: '13800138009',
    email: 'zhoujie@example.com',
    level: 'OW',
    totalDives: 12,
    joinDate: '2024-09-15',
    emergencyContact: {
      name: '周母',
      phone: '13900139009',
      relationship: '母亲'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2026-02-10',
      notes: '新考取OW证书，需多积累经验'
    }
  },
  {
    id: 'M010',
    name: '吴敏',
    phone: '13800138010',
    email: 'wumin@example.com',
    level: 'Instructor',
    totalDives: 523,
    joinDate: '2024-10-01',
    emergencyContact: {
      name: '吴强',
      phone: '13900139010',
      relationship: '丈夫'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2025-12-15',
      notes: 'PADI课程总监，教学经验丰富'
    }
  },
  {
    id: 'M011',
    name: '徐强',
    phone: '13800138011',
    email: 'xuqiang@example.com',
    level: 'AOW',
    totalDives: 94,
    joinDate: '2024-11-20',
    emergencyContact: {
      name: '徐父',
      phone: '13900139011',
      relationship: '父亲'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: ['腰椎间盘突出（轻度）'],
      medications: [],
      lastPhysicalDate: '2025-10-25',
      notes: '搬重物需注意，潜水后注意休息'
    }
  },
  {
    id: 'M012',
    name: '孙艳',
    phone: '13800138012',
    email: 'sunyan@example.com',
    level: 'Rescue',
    totalDives: 167,
    joinDate: '2024-12-08',
    emergencyContact: {
      name: '孙伟',
      phone: '13900139012',
      relationship: '弟弟'
    },
    medicalInfo: {
      allergies: ['芒果'],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2026-01-20',
      notes: '热爱水下摄影，持有水下摄影证书'
    }
  },
  {
    id: 'M013',
    name: '马超',
    phone: '13800138013',
    email: 'machao@example.com',
    level: 'OW',
    totalDives: 18,
    joinDate: '2025-01-25',
    emergencyContact: {
      name: '马父',
      phone: '13900139013',
      relationship: '父亲'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2026-02-05',
      notes: '2025年1月完成OW课程'
    }
  },
  {
    id: 'M014',
    name: '朱琳',
    phone: '13800138014',
    email: 'zhulin@example.com',
    level: 'AOW',
    totalDives: 71,
    joinDate: '2025-02-14',
    emergencyContact: {
      name: '朱母',
      phone: '13900139014',
      relationship: '母亲'
    },
    medicalInfo: {
      allergies: ['青霉素', '头孢'],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2025-12-25',
      notes: '对抗生素过敏，用药需特别注意'
    }
  },
  {
    id: 'M015',
    name: '胡晓东',
    phone: '13800138015',
    email: 'huxiaodong@example.com',
    level: 'DiveMaster',
    totalDives: 342,
    joinDate: '2025-03-20',
    emergencyContact: {
      name: '胡雪',
      phone: '13900139015',
      relationship: '妹妹'
    },
    medicalInfo: {
      allergies: [],
      chronicDiseases: [],
      medications: [],
      lastPhysicalDate: '2026-01-05',
      notes: '技术潜水爱好者，持有多种专长证书'
    }
  }
];

export const certificates: Certificate[] = [
  { id: 'C001', memberId: 'M001', memberName: '张伟', type: 'Instructor', certNumber: 'PADI-INS-2024-000123', issueDate: '2020-06-15', expiryDate: '2026-06-15', status: '已通过', instructorName: '陈教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-01-20', reviewDate: '2024-01-22', documentUrl: '/certs/C001.pdf' },
  { id: 'C002', memberId: 'M001', memberName: '张伟', type: '高氧空气', certNumber: 'PADI-NIT-2021-000456', issueDate: '2021-03-10', expiryDate: '2026-03-10', status: '已通过', instructorName: '李教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-01-20', reviewDate: '2024-01-22', documentUrl: '/certs/C002.pdf' },
  { id: 'C003', memberId: 'M002', memberName: '王芳', type: 'DiveMaster', certNumber: 'SSI-DM-2022-000789', issueDate: '2022-08-20', expiryDate: '2027-08-20', status: '已通过', instructorName: '王教练', trainingCenter: '深蓝潜水学校', submitDate: '2024-02-25', reviewDate: '2024-02-28', documentUrl: '/certs/C003.pdf' },
  { id: 'C004', memberId: 'M003', memberName: '李明', type: 'Rescue', certNumber: 'PADI-RE-2023-000321', issueDate: '2023-09-05', expiryDate: '2028-09-05', status: '已通过', instructorName: '张教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-03-15', reviewDate: '2024-03-18', documentUrl: '/certs/C004.pdf' },
  { id: 'C005', memberId: 'M003', memberName: '李明', type: '深潜', certNumber: 'PADI-DD-2023-000654', issueDate: '2023-11-12', expiryDate: '2028-11-12', status: '已通过', instructorName: '张教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-03-15', reviewDate: '2024-03-18', documentUrl: '/certs/C005.pdf' },
  { id: 'C006', memberId: 'M004', memberName: '刘洋', type: 'AOW', certNumber: 'PADI-AOW-2024-000987', issueDate: '2024-02-28', expiryDate: '2029-02-28', status: '已通过', instructorName: '赵教练', trainingCenter: '海洋之星潜水俱乐部', submitDate: '2024-03-01', reviewDate: '2024-03-03', documentUrl: '/certs/C006.pdf' },
  { id: 'C007', memberId: 'M005', memberName: '陈静', type: 'OW', certNumber: 'PADI-OW-2024-000234', issueDate: '2024-05-20', expiryDate: '2029-05-20', status: '已通过', instructorName: '陈教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-05-21', reviewDate: '2024-05-23', documentUrl: '/certs/C007.pdf' },
  { id: 'C008', memberId: 'M006', memberName: '杨帆', type: 'AOW', certNumber: 'SSI-AOW-2024-000567', issueDate: '2024-07-01', expiryDate: '2029-07-01', status: '已通过', instructorName: '李教练', trainingCenter: '深蓝潜水学校', submitDate: '2024-07-02', reviewDate: '2024-07-04', documentUrl: '/certs/C008.pdf' },
  { id: 'C009', memberId: 'M006', memberName: '杨帆', type: '水下摄影', certNumber: 'PADI-UW-2024-000890', issueDate: '2024-08-15', expiryDate: '2029-08-15', status: '待审核', instructorName: '孙教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-08-16', documentUrl: '/certs/C009.pdf' },
  { id: 'C010', memberId: 'M007', memberName: '赵磊', type: 'Rescue', certNumber: 'PADI-RE-2024-000123', issueDate: '2024-09-10', expiryDate: '2029-09-10', status: '已通过', instructorName: '张教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-09-11', reviewDate: '2024-09-13', documentUrl: '/certs/C010.pdf' },
  { id: 'C011', memberId: 'M007', memberName: '赵磊', type: '夜潜', certNumber: 'PADI-ND-2024-000456', issueDate: '2024-10-05', expiryDate: '2029-10-05', status: '已通过', instructorName: '王教练', trainingCenter: '海洋之星潜水俱乐部', submitDate: '2024-10-06', reviewDate: '2024-10-08', documentUrl: '/certs/C011.pdf' },
  { id: 'C012', memberId: 'M008', memberName: '黄丽', type: 'DiveMaster', certNumber: 'PADI-DM-2023-000789', issueDate: '2023-12-01', expiryDate: '2028-12-01', status: '已通过', instructorName: '陈教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-08-15', reviewDate: '2024-08-18', documentUrl: '/certs/C012.pdf' },
  { id: 'C013', memberId: 'M008', memberName: '黄丽', type: '沉船潜水', certNumber: 'TDI-WR-2024-000321', issueDate: '2024-04-18', expiryDate: '2029-04-18', status: '已通过', instructorName: '赵教练', trainingCenter: '技术潜水国际', submitDate: '2024-08-15', reviewDate: '2024-08-18', documentUrl: '/certs/C013.pdf' },
  { id: 'C014', memberId: 'M009', memberName: '周杰', type: 'OW', certNumber: 'SSI-OW-2024-000654', issueDate: '2024-09-25', expiryDate: '2029-09-25', status: '已通过', instructorName: '李教练', trainingCenter: '深蓝潜水学校', submitDate: '2024-09-26', reviewDate: '2024-09-28', documentUrl: '/certs/C014.pdf' },
  { id: 'C015', memberId: 'M010', memberName: '吴敏', type: 'Instructor', certNumber: 'PADI-INS-2019-000987', issueDate: '2019-05-10', expiryDate: '2025-05-10', status: '已过期', instructorName: '陈总监', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-10-05', reviewDate: '2024-10-07', documentUrl: '/certs/C015.pdf' },
  { id: 'C016', memberId: 'M010', memberName: '吴敏', type: 'Instructor', certNumber: 'PADI-INS-2025-000234', issueDate: '2025-03-15', expiryDate: '2030-03-15', status: '已通过', instructorName: '陈总监', trainingCenter: '蓝海潜水培训中心', submitDate: '2025-03-10', reviewDate: '2025-03-18', documentUrl: '/certs/C016.pdf' },
  { id: 'C017', memberId: 'M010', memberName: '吴敏', type: '高氧空气', certNumber: 'PADI-NIT-2020-000567', issueDate: '2020-08-22', expiryDate: '2025-08-22', status: '已过期', instructorName: '王教练', trainingCenter: '海洋之星潜水俱乐部', submitDate: '2024-10-05', reviewDate: '2024-10-07', documentUrl: '/certs/C017.pdf' },
  { id: 'C018', memberId: 'M011', memberName: '徐强', type: 'AOW', certNumber: 'PADI-AOW-2025-000890', issueDate: '2025-01-20', expiryDate: '2030-01-20', status: '已通过', instructorName: '孙教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2025-01-21', reviewDate: '2025-01-23', documentUrl: '/certs/C018.pdf' },
  { id: 'C019', memberId: 'M011', memberName: '徐强', type: '高氧空气', certNumber: 'NAUI-NIT-2025-000123', issueDate: '2025-05-10', expiryDate: '2030-05-10', status: '待审核', instructorName: '赵教练', trainingCenter: '国际潜水联盟', submitDate: '2025-05-12', documentUrl: '/certs/C019.pdf' },
  { id: 'C020', memberId: 'M012', memberName: '孙艳', type: 'Rescue', certNumber: 'SSI-RE-2025-000456', issueDate: '2025-02-28', expiryDate: '2030-02-28', status: '已通过', instructorName: '张教练', trainingCenter: '深蓝潜水学校', submitDate: '2025-03-01', reviewDate: '2025-03-03', documentUrl: '/certs/C020.pdf' },
  { id: 'C021', memberId: 'M012', memberName: '孙艳', type: '水下摄影', certNumber: 'PADI-UW-2024-000789', issueDate: '2024-12-15', expiryDate: '2029-12-15', status: '已驳回', instructorName: '孙教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2024-12-16', reviewDate: '2024-12-18', rejectReason: '提交的考核视频不完整，缺少水下构图实操环节，建议重新录制后再次提交', documentUrl: '/certs/C021.pdf' },
  { id: 'C022', memberId: 'M013', memberName: '马超', type: 'OW', certNumber: 'PADI-OW-2025-000321', issueDate: '2025-02-10', expiryDate: '2030-02-10', status: '已通过', instructorName: '王教练', trainingCenter: '海洋之星潜水俱乐部', submitDate: '2025-02-11', reviewDate: '2025-02-13', documentUrl: '/certs/C022.pdf' },
  { id: 'C023', memberId: 'M014', memberName: '朱琳', type: 'AOW', certNumber: 'SSI-AOW-2025-000654', issueDate: '2025-04-05', expiryDate: '2030-04-05', status: '已通过', instructorName: '李教练', trainingCenter: '深蓝潜水学校', submitDate: '2025-04-06', reviewDate: '2025-04-08', documentUrl: '/certs/C023.pdf' },
  { id: 'C024', memberId: 'M014', memberName: '朱琳', type: '深潜', certNumber: 'PADI-DD-2025-000987', issueDate: '2025-06-12', expiryDate: '2030-06-12', status: '待审核', instructorName: '陈教练', trainingCenter: '蓝海潜水培训中心', submitDate: '2025-06-13', documentUrl: '/certs/C024.pdf' },
  { id: 'C025', memberId: 'M015', memberName: '胡晓东', type: 'DiveMaster', certNumber: 'TDI-DM-2024-000234', issueDate: '2024-11-20', expiryDate: '2029-11-20', status: '已通过', instructorName: '赵教练', trainingCenter: '技术潜水国际', submitDate: '2025-03-22', reviewDate: '2025-03-25', documentUrl: '/certs/C025.pdf' }
];

export const equipments: Equipment[] = [
  { id: 'E001', category: 'BCD', brand: 'Scubapro', model: 'Hydros Pro', serialNumber: 'BCD-HP-2024-001', purchaseDate: '2024-01-10', status: '可用', size: 'L', color: '黑色', lastMaintenanceDate: '2025-12-15', nextMaintenanceDate: '2026-06-15', notes: '集成配重系统，状态良好' },
  { id: 'E002', category: 'BCD', brand: 'Aqualung', model: 'Axiom', serialNumber: 'BCD-AX-2024-002', purchaseDate: '2024-02-05', status: '租借中', size: 'M', color: '深蓝色', lastMaintenanceDate: '2025-11-20', nextMaintenanceDate: '2026-05-20' },
  { id: 'E003', category: 'BCD', brand: 'Mares', model: 'Rogue', serialNumber: 'BCD-RG-2024-003', purchaseDate: '2024-03-12', status: '可用', size: 'XL', color: '灰色', lastMaintenanceDate: '2025-12-01', nextMaintenanceDate: '2026-06-01', notes: '背飞式BCD' },
  { id: 'E004', category: 'BCD', brand: 'Cressi', model: 'Patrol', serialNumber: 'BCD-PT-2024-004', purchaseDate: '2024-04-18', status: '维修中', size: 'S', color: '黑色', lastMaintenanceDate: '2025-08-10', nextMaintenanceDate: '2026-02-10', notes: '充气阀漏气，正在维修' },
  { id: 'E005', category: 'BCD', brand: 'Scubapro', model: 'Classic', serialNumber: 'BCD-CL-2024-005', purchaseDate: '2024-05-22', status: '可用', size: 'M', color: '蓝色', lastMaintenanceDate: '2025-10-15', nextMaintenanceDate: '2026-04-15' },
  { id: 'E006', category: '调节器', brand: 'Scubapro', model: 'MK25 EVO/S600', serialNumber: 'REG-SP-2024-006', purchaseDate: '2024-01-15', status: '可用', lastMaintenanceDate: '2025-12-20', nextMaintenanceDate: '2026-06-20', notes: '旗舰级调节器，呼吸顺畅' },
  { id: 'E007', category: '调节器', brand: 'Aqualung', model: 'Leg3nd MBS', serialNumber: 'REG-AL-2024-007', purchaseDate: '2024-02-20', status: '租借中', lastMaintenanceDate: '2025-11-25', nextMaintenanceDate: '2026-05-25' },
  { id: 'E008', category: '调节器', brand: 'Mares', model: 'Abyss 22', serialNumber: 'REG-MR-2024-008', purchaseDate: '2024-03-25', status: '可用', lastMaintenanceDate: '2025-12-10', nextMaintenanceDate: '2026-06-10', notes: '适合冷水域' },
  { id: 'E009', category: '调节器', brand: 'Hollis', model: 'DC7', serialNumber: 'REG-HL-2024-009', purchaseDate: '2024-06-01', status: '可用', lastMaintenanceDate: '2025-09-15', nextMaintenanceDate: '2026-03-15' },
  { id: 'E010', category: '调节器', brand: 'Atomic Aquatics', model: 'T3', serialNumber: 'REG-AT-2024-010', purchaseDate: '2024-07-10', status: '维修中', lastMaintenanceDate: '2025-06-20', nextMaintenanceDate: '2025-12-20', notes: '二级头漏气，需要更换密封件' },
  { id: 'E011', category: '潜水服', brand: 'Scubapro', model: 'Everflex', serialNumber: 'WS-SP-2024-011', purchaseDate: '2024-01-20', status: '可用', size: 'L', color: '黑色', lastMaintenanceDate: '2025-12-01', nextMaintenanceDate: '2026-06-01', notes: '3mm连体湿式潜水服' },
  { id: 'E012', category: '潜水服', brand: 'O\'Three', model: 'MSF1000', serialNumber: 'WS-OT-2024-012', purchaseDate: '2024-03-15', status: '租借中', size: 'M', color: '黑色', lastMaintenanceDate: '2025-11-10', nextMaintenanceDate: '2026-05-10', notes: '干式潜水服' },
  { id: 'E013', category: '潜水服', brand: 'Cressi', model: 'Morea', serialNumber: 'WS-CR-2024-013', purchaseDate: '2024-04-22', status: '可用', size: 'XL', color: '蓝色迷彩', lastMaintenanceDate: '2025-10-20', nextMaintenanceDate: '2026-04-20', notes: '5mm湿式潜水服' },
  { id: 'E014', category: '潜水服', brand: 'Mares', model: 'Flexa', serialNumber: 'WS-MR-2024-014', purchaseDate: '2024-08-05', status: '已报废', size: 'S', color: '黑色', notes: '拉链损坏，多处磨损，已报废' },
  { id: 'E015', category: '潜水服', brand: 'Bare', model: 'Revel', serialNumber: 'WS-BR-2024-015', purchaseDate: '2024-09-12', status: '可用', size: 'M', color: '黑色/蓝色', lastMaintenanceDate: '2025-11-25', nextMaintenanceDate: '2026-05-25', notes: '7mm半干式' },
  { id: 'E016', category: '面镜', brand: 'Tusa', model: 'M1001 Paragon', serialNumber: 'MK-TS-2024-016', purchaseDate: '2024-01-25', status: '可用', color: '黑色', lastMaintenanceDate: '2025-12-10', nextMaintenanceDate: '2026-06-10', notes: '低容积面镜，适合摄影' },
  { id: 'E017', category: '面镜', brand: 'Scubapro', model: 'Crystal Vu', serialNumber: 'MK-SP-2024-017', purchaseDate: '2024-02-28', status: '租借中', color: '透明', lastMaintenanceDate: '2025-11-15', nextMaintenanceDate: '2026-05-15' },
  { id: 'E018', category: '面镜', brand: 'Cressi', model: 'Big Eyes Evolution', serialNumber: 'MK-CR-2024-018', purchaseDate: '2024-05-10', status: '可用', color: '黑色', lastMaintenanceDate: '2025-12-05', nextMaintenanceDate: '2026-06-05' },
  { id: 'E019', category: '面镜', brand: 'Apeks', model: 'VX1', serialNumber: 'MK-AP-2024-019', purchaseDate: '2024-07-20', status: '维修中', color: '黑色', notes: '面镜带断裂，待更换' },
  { id: 'E020', category: '脚蹼', brand: 'Scubapro', model: 'Jet Fin', serialNumber: 'FN-SP-2024-020', purchaseDate: '2024-01-30', status: '可用', size: 'L', color: '黑色', lastMaintenanceDate: '2025-12-15', nextMaintenanceDate: '2026-06-15', notes: '弹簧带，经典喷射式' },
  { id: 'E021', category: '脚蹼', brand: 'Mares', model: 'Avanti Quattro+', serialNumber: 'FN-MR-2024-021', purchaseDate: '2024-03-20', status: '租借中', size: 'M', color: '蓝色', lastMaintenanceDate: '2025-11-20', nextMaintenanceDate: '2026-05-20' },
  { id: 'E022', category: '脚蹼', brand: 'Tusa', model: 'Solla', serialNumber: 'FN-TS-2024-022', purchaseDate: '2024-06-15', status: '可用', size: 'XL', color: '白色', lastMaintenanceDate: '2025-10-25', nextMaintenanceDate: '2026-04-25', notes: '分体式脚蹼' },
  { id: 'E023', category: '气瓶', brand: 'Luxfer', model: 'Aluminum 80', serialNumber: 'CYL-LX-2024-023', purchaseDate: '2024-01-05', status: '可用', lastMaintenanceDate: '2025-12-20', nextMaintenanceDate: '2026-06-20', cylinderInfo: { volume: 11.1, material: '铝合金', workingPressure: 207, lastHydroTestDate: '2024-01-05', nextHydroTestDate: '2029-01-05', lastVisualInspectionDate: '2025-12-20', nextVisualInspectionDate: '2026-12-20' }, notes: '标准铝合金气瓶' },
  { id: 'E024', category: '气瓶', brand: 'Faber', model: 'Steel 12L', serialNumber: 'CYL-FB-2024-024', purchaseDate: '2024-02-10', status: '租借中', lastMaintenanceDate: '2025-11-15', nextMaintenanceDate: '2026-05-15', cylinderInfo: { volume: 12, material: '钢', workingPressure: 232, lastHydroTestDate: '2023-08-10', nextHydroTestDate: '2028-08-10', lastVisualInspectionDate: '2025-11-15', nextVisualInspectionDate: '2026-11-15' } },
  { id: 'E025', category: '气瓶', brand: 'Luxfer', model: 'Aluminum 63', serialNumber: 'CYL-LX-2024-025', purchaseDate: '2024-04-15', status: '可用', lastMaintenanceDate: '2025-12-10', nextMaintenanceDate: '2026-06-10', cylinderInfo: { volume: 8.9, material: '铝合金', workingPressure: 207, lastHydroTestDate: '2022-06-15', nextHydroTestDate: '2027-06-15', lastVisualInspectionDate: '2025-12-10', nextVisualInspectionDate: '2026-12-10' }, notes: '小容量气瓶，适合女性或青少年' },
  { id: 'E026', category: '气瓶', brand: 'Faber', model: 'Steel 15L', serialNumber: 'CYL-FB-2024-026', purchaseDate: '2024-05-20', status: '可用', lastMaintenanceDate: '2025-11-25', nextMaintenanceDate: '2026-05-25', cylinderInfo: { volume: 15, material: '钢', workingPressure: 232, lastHydroTestDate: '2024-03-20', nextHydroTestDate: '2029-03-20', lastVisualInspectionDate: '2025-11-25', nextVisualInspectionDate: '2026-11-25' }, notes: '大容量钢瓶，适合深潜' },
  { id: 'E027', category: '气瓶', brand: 'Luxfer', model: 'Aluminum 80', serialNumber: 'CYL-LX-2024-027', purchaseDate: '2024-07-01', status: '维修中', notes: '瓶阀泄漏，待更换', cylinderInfo: { volume: 11.1, material: '铝合金', workingPressure: 207, lastHydroTestDate: '2021-10-01', nextHydroTestDate: '2026-10-01', lastVisualInspectionDate: '2025-07-01', nextVisualInspectionDate: '2026-07-01' } },
  { id: 'E028', category: '潜水电脑表', brand: 'Suunto', model: 'D5', serialNumber: 'DC-SU-2024-028', purchaseDate: '2024-02-01', status: '可用', color: '黑色', lastMaintenanceDate: '2025-12-01', nextMaintenanceDate: '2026-06-01', notes: '内置指南针，支持高氧' },
  { id: 'E029', category: '潜水电脑表', brand: 'Garmin', model: 'Descent Mk2S', serialNumber: 'DC-GM-2024-029', purchaseDate: '2024-04-10', status: '租借中', color: '银色', lastMaintenanceDate: '2025-11-20', nextMaintenanceDate: '2026-05-20', notes: '多功能GPS潜水电脑' },
  { id: 'E030', category: '呼吸管', brand: 'Scubapro', model: 'Spectra', serialNumber: 'SN-SP-2024-030', purchaseDate: '2024-01-15', status: '可用', color: '黑色', lastMaintenanceDate: '2025-12-15', nextMaintenanceDate: '2026-06-15', notes: '干式呼吸管' }
];

export const rentalRecords: RentalRecord[] = [
  { id: 'R001', memberId: 'M005', memberName: '陈静', equipmentIds: ['E002', 'E007', 'E011', 'E016', 'E021', 'E023'], equipmentNames: ['BCD-Axiom(M)', '调节器-Leg3nd', '潜水服-3mm(L)', '面镜-Paragon', '脚蹼-Avanti+(M)', '气瓶-Al80'], rentDate: '2024-06-15 08:30', expectedReturnDate: '2024-06-16 18:00', actualReturnDate: '2024-06-16 16:30', status: '已归还', totalFee: 320, deposit: 1000, depositRefunded: true, handledBy: '张伟' },
  { id: 'R002', memberId: 'M009', memberName: '周杰', equipmentIds: ['E001', 'E006', 'E013', 'E017', 'E020', 'E025'], equipmentNames: ['BCD-Hydros Pro(L)', '调节器-MK25/S600', '潜水服-5mm(XL)', '面镜-Crystal Vu', '脚蹼-Jet Fin(L)', '气瓶-Al63'], rentDate: '2024-07-20 09:00', expectedReturnDate: '2024-07-21 18:00', actualReturnDate: '2024-07-21 17:45', status: '已归还', totalFee: 360, deposit: 1000, depositRefunded: true, handledBy: '王芳' },
  { id: 'R003', memberId: 'M013', memberName: '马超', equipmentIds: ['E003', 'E008', 'E015', 'E018', 'E022', 'E026'], equipmentNames: ['BCD-Rogue(XL)', '调节器-Abyss22', '潜水服-7mm半干(M)', '面镜-Big Eyes', '脚蹼-Solla(XL)', '气瓶-Steel15L'], rentDate: '2024-08-10 07:30', expectedReturnDate: '2024-08-11 18:00', status: '进行中', totalFee: 420, deposit: 1500, depositRefunded: false, notes: '深潜训练使用', handledBy: '张伟' },
  { id: 'R004', memberId: 'M006', memberName: '杨帆', equipmentIds: ['E005', 'E009', 'E011', 'E016', 'E021', 'E024'], equipmentNames: ['BCD-Classic(M)', '调节器-DC7', '潜水服-3mm(L)', '面镜-Paragon', '脚蹼-Avanti+(M)', '气瓶-Steel12L'], rentDate: '2024-09-05 08:00', expectedReturnDate: '2024-09-06 18:00', actualReturnDate: '2024-09-07 10:00', status: '逾期', totalFee: 450, deposit: 1200, depositRefunded: false, notes: '逾期归还，扣除押金200元', handledBy: '黄丽' },
  { id: 'R005', memberId: 'M004', memberName: '刘洋', equipmentIds: ['E002', 'E007', 'E012', 'E017', 'E020', 'E023'], equipmentNames: ['BCD-Axiom(M)', '调节器-Leg3nd', '干式潜水服(M)', '面镜-Crystal Vu', '脚蹼-Jet Fin(L)', '气瓶-Al80'], rentDate: '2024-10-12 08:30', expectedReturnDate: '2024-10-13 18:00', actualReturnDate: '2024-10-13 17:00', status: '已归还', totalFee: 520, deposit: 1500, depositRefunded: true, notes: '冷水域潜水，使用干衣', handledBy: '张伟' },
  { id: 'R006', memberId: 'M011', memberName: '徐强', equipmentIds: ['E001', 'E006', 'E013', 'E018', 'E021', 'E024'], equipmentNames: ['BCD-Hydros Pro(L)', '调节器-MK25/S600', '潜水服-5mm(XL)', '面镜-Big Eyes', '脚蹼-Avanti+(M)', '气瓶-Steel12L'], rentDate: '2024-11-08 09:00', expectedReturnDate: '2024-11-09 18:00', actualReturnDate: '2024-11-09 16:00', status: '已归还', totalFee: 380, deposit: 1200, depositRefunded: true, handledBy: '王芳' },
  { id: 'R007', memberId: 'M014', memberName: '朱琳', equipmentIds: ['E003', 'E008', 'E011', 'E016', 'E022', 'E025'], equipmentNames: ['BCD-Rogue(XL)', '调节器-Abyss22', '潜水服-3mm(L)', '面镜-Paragon', '脚蹼-Solla(XL)', '气瓶-Al63'], rentDate: '2024-12-01 07:30', expectedReturnDate: '2024-12-02 18:00', actualReturnDate: '2024-12-02 17:30', status: '已归还', totalFee: 340, deposit: 1000, depositRefunded: true, handledBy: '张伟' },
  { id: 'R008', memberId: 'M003', memberName: '李明', equipmentIds: ['E002', 'E007', 'E015', 'E017', 'E020', 'E026'], equipmentNames: ['BCD-Axiom(M)', '调节器-Leg3nd', '潜水服-7mm半干(M)', '面镜-Crystal Vu', '脚蹼-Jet Fin(L)', '气瓶-Steel15L'], rentDate: '2024-12-20 08:00', expectedReturnDate: '2024-12-21 18:00', actualReturnDate: '2024-12-21 18:00', status: '已归还', totalFee: 460, deposit: 1500, depositRefunded: true, notes: '冬季深潜活动', handledBy: '黄丽' },
  { id: 'R009', memberId: 'M007', memberName: '赵磊', equipmentIds: ['E005', 'E009', 'E013', 'E018', 'E021', 'E023'], equipmentNames: ['BCD-Classic(M)', '调节器-DC7', '潜水服-5mm(XL)', '面镜-Big Eyes', '脚蹼-Avanti+(M)', '气瓶-Al80'], rentDate: '2025-01-15 08:30', expectedReturnDate: '2025-01-16 18:00', actualReturnDate: '2025-01-16 15:30', status: '已归还', totalFee: 360, deposit: 1200, depositRefunded: true, handledBy: '张伟' },
  { id: 'R010', memberId: 'M012', memberName: '孙艳', equipmentIds: ['E001', 'E006', 'E011', 'E016', 'E022', 'E024'], equipmentNames: ['BCD-Hydros Pro(L)', '调节器-MK25/S600', '潜水服-3mm(L)', '面镜-Paragon', '脚蹼-Solla(XL)', '气瓶-Steel12L'], rentDate: '2025-02-10 09:00', expectedReturnDate: '2025-02-11 18:00', actualReturnDate: '2025-02-11 16:45', status: '已归还', totalFee: 380, deposit: 1200, depositRefunded: true, notes: '水下摄影活动', handledBy: '王芳' },
  { id: 'R011', memberId: 'M005', memberName: '陈静', equipmentIds: ['E003', 'E008', 'E013', 'E017', 'E020', 'E025'], equipmentNames: ['BCD-Rogue(XL)', '调节器-Abyss22', '潜水服-5mm(XL)', '面镜-Crystal Vu', '脚蹼-Jet Fin(L)', '气瓶-Al63'], rentDate: '2025-03-08 07:30', expectedReturnDate: '2025-03-09 18:00', actualReturnDate: '2025-03-09 17:00', status: '已归还', totalFee: 360, deposit: 1000, depositRefunded: true, handledBy: '张伟' },
  { id: 'R012', memberId: 'M013', memberName: '马超', equipmentIds: ['E002', 'E007', 'E011', 'E018', 'E021', 'E023'], equipmentNames: ['BCD-Axiom(M)', '调节器-Leg3nd', '潜水服-3mm(L)', '面镜-Big Eyes', '脚蹼-Avanti+(M)', '气瓶-Al80'], rentDate: '2025-04-12 08:00', expectedReturnDate: '2025-04-13 18:00', status: '进行中', totalFee: 340, deposit: 1000, depositRefunded: false, handledBy: '黄丽' },
  { id: 'R013', memberId: 'M009', memberName: '周杰', equipmentIds: ['E005', 'E009', 'E015', 'E016', 'E022', 'E026'], equipmentNames: ['BCD-Classic(M)', '调节器-DC7', '潜水服-7mm半干(M)', '面镜-Paragon', '脚蹼-Solla(XL)', '气瓶-Steel15L'], rentDate: '2025-05-01 08:30', expectedReturnDate: '2025-05-03 18:00', actualReturnDate: '2025-05-03 14:00', status: '已归还', totalFee: 680, deposit: 1500, depositRefunded: true, notes: '五一假期长周末活动', handledBy: '张伟' },
  { id: 'R014', memberId: 'M011', memberName: '徐强', equipmentIds: ['E001', 'E006', 'E012', 'E017', 'E020', 'E024'], equipmentNames: ['BCD-Hydros Pro(L)', '调节器-MK25/S600', '干式潜水服(M)', '面镜-Crystal Vu', '脚蹼-Jet Fin(L)', '气瓶-Steel12L'], rentDate: '2025-05-20 09:00', expectedReturnDate: '2025-05-21 18:00', actualReturnDate: '2025-05-21 17:30', status: '已归还', totalFee: 540, deposit: 1500, depositRefunded: true, notes: '冷水域高氧潜水', handledBy: '王芳' },
  { id: 'R015', memberId: 'M006', memberName: '杨帆', equipmentIds: ['E003', 'E008', 'E013', 'E018', 'E021', 'E025'], equipmentNames: ['BCD-Rogue(XL)', '调节器-Abyss22', '潜水服-5mm(XL)', '面镜-Big Eyes', '脚蹼-Avanti+(M)', '气瓶-Al63'], rentDate: '2025-06-08 07:30', expectedReturnDate: '2025-06-09 18:00', actualReturnDate: '2025-06-09 16:00', status: '已归还', totalFee: 360, deposit: 1000, depositRefunded: true, handledBy: '张伟' },
  { id: 'R016', memberId: 'M014', memberName: '朱琳', equipmentIds: ['E002', 'E007', 'E011', 'E016', 'E020', 'E023'], equipmentNames: ['BCD-Axiom(M)', '调节器-Leg3nd', '潜水服-3mm(L)', '面镜-Paragon', '脚蹼-Jet Fin(L)', '气瓶-Al80'], rentDate: '2025-07-15 08:00', expectedReturnDate: '2025-07-16 18:00', actualReturnDate: '2025-07-16 18:30', status: '逾期', totalFee: 380, deposit: 1000, depositRefunded: false, notes: '迟归30分钟，扣除押金100元', handledBy: '黄丽' },
  { id: 'R017', memberId: 'M004', memberName: '刘洋', equipmentIds: ['E005', 'E009', 'E013', 'E017', 'E022', 'E026'], equipmentNames: ['BCD-Classic(M)', '调节器-DC7', '潜水服-5mm(XL)', '面镜-Crystal Vu', '脚蹼-Solla(XL)', '气瓶-Steel15L'], rentDate: '2025-08-10 08:30', expectedReturnDate: '2025-08-11 18:00', actualReturnDate: '2025-08-11 16:30', status: '已归还', totalFee: 440, deposit: 1200, depositRefunded: true, handledBy: '张伟' },
  { id: 'R018', memberId: 'M007', memberName: '赵磊', equipmentIds: ['E003', 'E008', 'E015', 'E018', 'E020', 'E025'], equipmentNames: ['BCD-Rogue(XL)', '调节器-Abyss22', '潜水服-7mm半干(M)', '面镜-Big Eyes', '脚蹼-Jet Fin(L)', '气瓶-Al63'], rentDate: '2025-09-05 07:30', expectedReturnDate: '2025-09-06 18:00', actualReturnDate: '2025-09-06 15:00', status: '已归还', totalFee: 420, deposit: 1200, depositRefunded: true, notes: '救援潜水训练', handledBy: '王芳' },
  { id: 'R019', memberId: 'M012', memberName: '孙艳', equipmentIds: ['E001', 'E006', 'E011', 'E016', 'E021', 'E024'], equipmentNames: ['BCD-Hydros Pro(L)', '调节器-MK25/S600', '潜水服-3mm(L)', '面镜-Paragon', '脚蹼-Avanti+(M)', '气瓶-Steel12L'], rentDate: '2025-10-18 09:00', expectedReturnDate: '2025-10-19 18:00', status: '进行中', totalFee: 380, deposit: 1200, depositRefunded: false, notes: '水下摄影周末活动', handledBy: '黄丽' },
  { id: 'R020', memberId: 'M003', memberName: '李明', equipmentIds: ['E002', 'E007', 'E013', 'E017', 'E022', 'E023'], equipmentNames: ['BCD-Axiom(M)', '调节器-Leg3nd', '潜水服-5mm(XL)', '面镜-Crystal Vu', '脚蹼-Solla(XL)', '气瓶-Al80'], rentDate: '2025-11-22 08:00', expectedReturnDate: '2025-11-23 18:00', actualReturnDate: '2025-11-23 17:15', status: '已归还', totalFee: 380, deposit: 1000, depositRefunded: true, handledBy: '张伟' }
];

export const trips: Trip[] = [
  {
    id: 'T001',
    name: '三亚蜈支洲岛周末潜水之旅',
    destination: '海南三亚蜈支洲岛',
    startDate: '2024-07-13',
    endDate: '2024-07-14',
    status: '已完成',
    maxParticipants: 12,
    participants: [
      { memberId: 'M005', memberName: '陈静', level: 'OW', buddyId: 'M009', buddyName: '周杰', signupDate: '2024-06-20', paymentStatus: '已支付' },
      { memberId: 'M009', memberName: '周杰', level: 'OW', buddyId: 'M005', buddyName: '陈静', signupDate: '2024-06-20', paymentStatus: '已支付' },
      { memberId: 'M006', memberName: '杨帆', level: 'AOW', buddyId: 'M011', buddyName: '徐强', signupDate: '2024-06-25', paymentStatus: '已支付' },
      { memberId: 'M011', memberName: '徐强', level: 'AOW', buddyId: 'M006', buddyName: '杨帆', signupDate: '2024-06-25', paymentStatus: '已支付' },
      { memberId: 'M013', memberName: '马超', level: 'OW', signupDate: '2024-06-28', paymentStatus: '已支付' }
    ],
    diveSites: ['DS001', 'DS002', 'DS003'],
    price: 2680,
    includedItems: ['2晚住宿', '4次船潜', '装备租借', '午餐', '保险', '领队全程陪同'],
    organizer: '张伟',
    description: '周末蜈支洲岛体验之旅，适合OW及以上级别潜水员，探索珊瑚礁与丰富海洋生物',
    meetingPoint: '三亚凤凰机场国内到达出口',
    meetingTime: '2024-07-13 08:00'
  },
  {
    id: 'T002',
    name: '西沙群岛深海探险5日游',
    destination: '海南西沙群岛',
    startDate: '2024-10-01',
    endDate: '2024-10-05',
    status: '已完成',
    maxParticipants: 16,
    participants: [
      { memberId: 'M001', memberName: '张伟', level: 'Instructor', signupDate: '2024-08-10', paymentStatus: '已支付' },
      { memberId: 'M002', memberName: '王芳', level: 'DiveMaster', signupDate: '2024-08-12', paymentStatus: '已支付' },
      { memberId: 'M003', memberName: '李明', level: 'Rescue', buddyId: 'M007', buddyName: '赵磊', signupDate: '2024-08-15', paymentStatus: '已支付' },
      { memberId: 'M007', memberName: '赵磊', level: 'Rescue', buddyId: 'M003', buddyName: '李明', signupDate: '2024-08-15', paymentStatus: '已支付' },
      { memberId: 'M008', memberName: '黄丽', level: 'DiveMaster', buddyId: 'M015', buddyName: '胡晓东', signupDate: '2024-08-18', paymentStatus: '已支付' },
      { memberId: 'M015', memberName: '胡晓东', level: 'DiveMaster', buddyId: 'M008', buddyName: '黄丽', signupDate: '2024-08-18', paymentStatus: '已支付' },
      { memberId: 'M010', memberName: '吴敏', level: 'Instructor', signupDate: '2024-08-20', paymentStatus: '已支付' }
    ],
    diveSites: ['DS004', 'DS005', 'DS006', 'DS007', 'DS008'],
    price: 12800,
    includedItems: ['5天4晚游轮住宿', '10次潜水（含夜潜）', '全套装备', '全程餐饮', '专业摄影跟拍', '保险'],
    organizer: '张伟',
    description: '西沙群岛深海探险，探索神秘的蓝洞与沉船遗迹，体验顶级潜水胜地',
    meetingPoint: '三亚凤凰岛国际邮轮码头',
    meetingTime: '2024-10-01 07:00'
  },
  {
    id: 'T003',
    name: '深圳大鹏湾岸潜基础训练',
    destination: '广东深圳大鹏新区',
    startDate: '2024-11-16',
    endDate: '2024-11-17',
    status: '已完成',
    maxParticipants: 10,
    participants: [
      { memberId: 'M004', memberName: '刘洋', level: 'AOW', signupDate: '2024-10-20', paymentStatus: '已支付' },
      { memberId: 'M012', memberName: '孙艳', level: 'Rescue', signupDate: '2024-10-22', paymentStatus: '已支付' },
      { memberId: 'M014', memberName: '朱琳', level: 'AOW', signupDate: '2024-10-25', paymentStatus: '已支付' }
    ],
    diveSites: ['DS009', 'DS010'],
    price: 1580,
    includedItems: ['2次岸潜', '装备租借', '教练指导', '午餐', '保险'],
    organizer: '王芳',
    description: '大鹏湾岸潜训练，专为新手潜水员设计的巩固课程',
    meetingPoint: '深圳大鹏杨梅坑潜水基地',
    meetingTime: '2024-11-16 08:30'
  },
  {
    id: 'T004',
    name: '马尔代夫船宿潜水8天7晚',
    destination: '马尔代夫',
    startDate: '2025-02-08',
    endDate: '2025-02-15',
    status: '已完成',
    maxParticipants: 20,
    participants: [
      { memberId: 'M001', memberName: '张伟', level: 'Instructor', signupDate: '2024-11-15', paymentStatus: '已支付' },
      { memberId: 'M010', memberName: '吴敏', level: 'Instructor', signupDate: '2024-11-15', paymentStatus: '已支付' },
      { memberId: 'M002', memberName: '王芳', level: 'DiveMaster', buddyId: 'M008', buddyName: '黄丽', signupDate: '2024-11-20', paymentStatus: '已支付' },
      { memberId: 'M008', memberName: '黄丽', level: 'DiveMaster', buddyId: 'M002', buddyName: '王芳', signupDate: '2024-11-20', paymentStatus: '已支付' },
      { memberId: 'M015', memberName: '胡晓东', level: 'DiveMaster', signupDate: '2024-11-25', paymentStatus: '已支付' },
      { memberId: 'M003', memberName: '李明', level: 'Rescue', buddyId: 'M007', buddyName: '赵磊', signupDate: '2024-12-01', paymentStatus: '已支付' },
      { memberId: 'M007', memberName: '赵磊', level: 'Rescue', buddyId: 'M003', buddyName: '李明', signupDate: '2024-12-01', paymentStatus: '已支付' },
      { memberId: 'M004', memberName: '刘洋', level: 'AOW', signupDate: '2024-12-05', paymentStatus: '待支付' }
    ],
    diveSites: ['DS004', 'DS005', 'DS006'],
    price: 32800,
    includedItems: ['7晚豪华游轮住宿', '20次潜水', '全餐饮', '装备租借', '海洋公园门票', '水上活动', '国际机票'],
    organizer: '吴敏',
    description: '马尔代夫豪华船宿之旅，探索曼塔礁和鲸鲨通道，体验顶级潜水',
    meetingPoint: '马累维拉纳国际机场',
    meetingTime: '2025-02-08 10:00'
  },
  {
    id: 'T005',
    name: '端午小长假珠海庙湾岛',
    destination: '广东珠海庙湾岛',
    startDate: '2025-05-31',
    endDate: '2025-06-02',
    status: '已满员',
    maxParticipants: 14,
    participants: [
      { memberId: 'M005', memberName: '陈静', level: 'OW', buddyId: 'M013', buddyName: '马超', signupDate: '2025-04-20', paymentStatus: '已支付' },
      { memberId: 'M013', memberName: '马超', level: 'OW', buddyId: 'M005', buddyName: '陈静', signupDate: '2025-04-20', paymentStatus: '已支付' },
      { memberId: 'M006', memberName: '杨帆', level: 'AOW', buddyId: 'M014', buddyName: '朱琳', signupDate: '2025-04-25', paymentStatus: '已支付' },
      { memberId: 'M014', memberName: '朱琳', level: 'AOW', buddyId: 'M006', buddyName: '杨帆', signupDate: '2025-04-25', paymentStatus: '已支付' },
      { memberId: 'M011', memberName: '徐强', level: 'AOW', signupDate: '2025-04-28', paymentStatus: '已支付' },
      { memberId: 'M012', memberName: '孙艳', level: 'Rescue', signupDate: '2025-05-01', paymentStatus: '已支付' },
      { memberId: 'M009', memberName: '周杰', level: 'OW', signupDate: '2025-05-05', paymentStatus: '已支付' },
      { memberId: 'M004', memberName: '刘洋', level: 'AOW', signupDate: '2025-05-08', paymentStatus: '已支付' }
    ],
    diveSites: ['DS001', 'DS002', 'DS009'],
    price: 2280,
    includedItems: ['2晚海岛住宿', '5次潜水', '装备租借', '全程餐饮', '快艇接送', '保险'],
    organizer: '张伟',
    description: '庙湾岛小长假潜水体验，清澈海水与珊瑚礁，品尝地道海鲜',
    meetingPoint: '珠海香洲港码头',
    meetingTime: '2025-05-31 07:30'
  },
  {
    id: 'T006',
    name: '广西涠洲岛暑期潜水营',
    destination: '广西北海涠洲岛',
    startDate: '2025-07-20',
    endDate: '2025-07-24',
    status: '报名中',
    maxParticipants: 16,
    participants: [
      { memberId: 'M013', memberName: '马超', level: 'OW', signupDate: '2025-06-10', paymentStatus: '已支付' },
      { memberId: 'M009', memberName: '周杰', level: 'OW', signupDate: '2025-06-12', paymentStatus: '待支付' }
    ],
    diveSites: ['DS001', 'DS003', 'DS010'],
    price: 3880,
    includedItems: ['4晚住宿', '8次潜水', 'OW进阶理论课', '装备租借', '餐饮', '保险'],
    organizer: '黄丽',
    description: '涠洲岛暑期潜水训练营，适合想提升技能的潜水员，含AOW理论学习',
    meetingPoint: '北海国际客运港',
    meetingTime: '2025-07-20 09:00'
  },
  {
    id: 'T007',
    name: '国庆菲律宾薄荷岛技术潜水',
    destination: '菲律宾薄荷岛',
    startDate: '2025-10-01',
    endDate: '2025-10-07',
    status: '报名中',
    maxParticipants: 12,
    participants: [
      { memberId: 'M015', memberName: '胡晓东', level: 'DiveMaster', signupDate: '2025-06-15', paymentStatus: '已支付' },
      { memberId: 'M008', memberName: '黄丽', level: 'DiveMaster', signupDate: '2025-06-18', paymentStatus: '已支付' }
    ],
    diveSites: ['DS007', 'DS008'],
    price: 18800,
    includedItems: ['6晚住宿', '12次技术潜水', '沉船探索', '三混气培训', '装备租借', '餐饮', '国际机票'],
    organizer: '张伟',
    description: '薄荷岛技术潜水行程，挑战40米深潜与沉船探索，需AOW以上级别',
    meetingPoint: '塔比拉兰机场',
    meetingTime: '2025-10-01 12:00'
  },
  {
    id: 'T008',
    name: '五一泰国普吉岛亲子潜水',
    destination: '泰国普吉岛',
    startDate: '2026-05-01',
    endDate: '2026-05-05',
    status: '已取消',
    maxParticipants: 14,
    participants: [],
    diveSites: ['DS005', 'DS006'],
    price: 8800,
    includedItems: ['4晚亲子度假村', '6次体验潜水', '亲子浮潜', '装备租借', '早餐', '保险'],
    organizer: '王芳',
    description: '普吉岛亲子潜水活动，含儿童体验潜水与海洋知识课程（活动取消：疫情政策变动）',
    meetingPoint: '普吉岛国际机场',
    meetingTime: '2026-05-01 10:30'
  }
];

export const cylinderFillRecords: CylinderFillRecord[] = [
  { id: 'F001', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2024-06-14 16:30', fillPressure: 200, targetPressure: 207, operatorName: '张伟', temperature: 28, notes: '标准充装，状态良好' },
  { id: 'F002', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '高氧32', fillDate: '2024-06-14 17:00', fillPressure: 220, targetPressure: 232, operatorName: '王芳', temperature: 27, oxygenPercentage: 32 },
  { id: 'F003', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '压缩空气', fillDate: '2024-07-19 14:00', fillPressure: 205, targetPressure: 207, operatorName: '张伟', temperature: 30 },
  { id: 'F004', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '高氧36', fillDate: '2024-08-09 15:30', fillPressure: 225, targetPressure: 232, operatorName: '张伟', temperature: 29, oxygenPercentage: 36 },
  { id: 'F005', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2024-09-04 13:00', fillPressure: 200, targetPressure: 207, operatorName: '黄丽', temperature: 27 },
  { id: 'F006', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '压缩空气', fillDate: '2024-10-11 16:00', fillPressure: 230, targetPressure: 232, operatorName: '张伟', temperature: 24, notes: '西沙行程前准备' },
  { id: 'F007', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '高氧32', fillDate: '2024-10-11 16:30', fillPressure: 200, targetPressure: 207, operatorName: '王芳', temperature: 24, oxygenPercentage: 32 },
  { id: 'F008', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '三混气', fillDate: '2024-10-12 08:00', fillPressure: 225, targetPressure: 232, operatorName: '张伟', temperature: 25, oxygenPercentage: 21, heliumPercentage: 35, notes: '西沙深潜用混合气' },
  { id: 'F009', cylinderSerialNumber: 'CYL-LX-2024-027', equipmentId: 'E027', medium: '压缩空气', fillDate: '2024-11-15 14:30', fillPressure: 195, targetPressure: 207, operatorName: '黄丽', temperature: 22, notes: '充装前检测到瓶阀微漏' },
  { id: 'F010', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2024-12-19 10:00', fillPressure: 205, targetPressure: 207, operatorName: '张伟', temperature: 18 },
  { id: 'F011', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '高氧32', fillDate: '2025-01-14 15:00', fillPressure: 228, targetPressure: 232, operatorName: '王芳', temperature: 16, oxygenPercentage: 32 },
  { id: 'F012', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '压缩空气', fillDate: '2025-02-07 09:00', fillPressure: 200, targetPressure: 207, operatorName: '张伟', temperature: 20, notes: '马尔代夫行程准备' },
  { id: 'F013', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '高氧36', fillDate: '2025-02-07 09:30', fillPressure: 230, targetPressure: 232, operatorName: '张伟', temperature: 20, oxygenPercentage: 36 },
  { id: 'F014', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2025-03-07 14:00', fillPressure: 207, targetPressure: 207, operatorName: '黄丽', temperature: 22, notes: '满压充装' },
  { id: 'F015', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '压缩空气', fillDate: '2025-04-11 11:30', fillPressure: 225, targetPressure: 232, operatorName: '王芳', temperature: 25 },
  { id: 'F016', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '高氧32', fillDate: '2025-04-30 16:00', fillPressure: 205, targetPressure: 207, operatorName: '张伟', temperature: 28, oxygenPercentage: 32, notes: '五一活动准备' },
  { id: 'F017', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '压缩空气', fillDate: '2025-04-30 16:30', fillPressure: 232, targetPressure: 232, operatorName: '张伟', temperature: 28, notes: '满压充装' },
  { id: 'F018', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '高氧32', fillDate: '2025-05-19 10:30', fillPressure: 200, targetPressure: 207, operatorName: '王芳', temperature: 27, oxygenPercentage: 32 },
  { id: 'F019', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '压缩空气', fillDate: '2025-06-07 14:00', fillPressure: 228, targetPressure: 232, operatorName: '黄丽', temperature: 30 },
  { id: 'F020', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '纯氧', fillDate: '2025-06-07 15:00', fillPressure: 130, targetPressure: 150, operatorName: '张伟', temperature: 29, oxygenPercentage: 100, notes: '减压氧气，限10米以上使用' },
  { id: 'F021', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '三混气', fillDate: '2025-07-14 08:30', fillPressure: 230, targetPressure: 232, operatorName: '张伟', temperature: 31, oxygenPercentage: 18, heliumPercentage: 40, notes: '暑期深潜训练用' },
  { id: 'F022', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2025-07-14 09:00', fillPressure: 205, targetPressure: 207, operatorName: '王芳', temperature: 31 },
  { id: 'F023', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '高氧36', fillDate: '2025-08-09 13:30', fillPressure: 225, targetPressure: 232, operatorName: '黄丽', temperature: 29, oxygenPercentage: 36 },
  { id: 'F024', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '压缩空气', fillDate: '2025-09-04 16:00', fillPressure: 200, targetPressure: 207, operatorName: '张伟', temperature: 27 },
  { id: 'F025', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '压缩空气', fillDate: '2025-10-17 10:00', fillPressure: 230, targetPressure: 232, operatorName: '王芳', temperature: 24, notes: '水下摄影活动' },
  { id: 'F026', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2025-11-21 14:30', fillPressure: 205, targetPressure: 207, operatorName: '张伟', temperature: 20 },
  { id: 'F027', cylinderSerialNumber: 'CYL-FB-2024-024', equipmentId: 'E024', medium: '高氧32', fillDate: '2025-12-15 11:00', fillPressure: 228, targetPressure: 232, operatorName: '黄丽', temperature: 17, oxygenPercentage: 32, notes: '冬季活动准备' },
  { id: 'F028', cylinderSerialNumber: 'CYL-LX-2024-025', equipmentId: 'E025', medium: '压缩空气', fillDate: '2026-01-10 15:30', fillPressure: 207, targetPressure: 207, operatorName: '张伟', temperature: 14, notes: '满压充装' },
  { id: 'F029', cylinderSerialNumber: 'CYL-FB-2024-026', equipmentId: 'E026', medium: '高氧36', fillDate: '2026-02-08 13:00', fillPressure: 232, targetPressure: 232, operatorName: '王芳', temperature: 16, oxygenPercentage: 36, notes: '满压充装，春节活动' },
  { id: 'F030', cylinderSerialNumber: 'CYL-LX-2024-023', equipmentId: 'E023', medium: '压缩空气', fillDate: '2026-03-12 10:00', fillPressure: 200, targetPressure: 207, operatorName: '黄丽', temperature: 19 }
];

export const diveSites: DiveSite[] = [
  {
    id: 'DS001',
    name: '蜈支洲岛情人岛',
    location: '海南三亚蜈支洲岛',
    latitude: 18.3088,
    longitude: 109.7615,
    maxDepth: 22,
    avgDepth: 12,
    waterTempMin: 22,
    waterTempMax: 29,
    visibilityMin: 8,
    visibilityMax: 20,
    difficulty: '初级',
    currentLevel: '弱流',
    marineLife: ['珊瑚礁', '热带鱼', '海葵', '小丑鱼', '蝴蝶鱼', '海星', '海参'],
    highlights: ['珊瑚花园', '海底佛像', '人工鱼礁', '浅水区适合新手'],
    hazards: ['注意船隻航道', '部分区域有海胆'],
    bestSeason: '4月-10月',
    description: '蜈支洲岛最受欢迎的潜点之一，水质清澈，海洋生物丰富，非常适合OW级别的潜水员进行体验潜水和进阶训练。'
  },
  {
    id: 'DS002',
    name: '蜈支洲岛后花园',
    location: '海南三亚蜈支洲岛',
    latitude: 18.3102,
    longitude: 109.7588,
    maxDepth: 30,
    avgDepth: 18,
    waterTempMin: 21,
    waterTempMax: 28,
    visibilityMin: 10,
    visibilityMax: 25,
    difficulty: '中级',
    currentLevel: '弱流',
    marineLife: ['珊瑚礁', '石斑鱼', '海龟', '狮子鱼', '海鳗', '章鱼', '龙虾'],
    highlights: ['大型珊瑚群', '海龜清洁站', '洞穴探索', '峭壁潜水'],
    hazards: ['深度变化大', '注意浮力控制'],
    bestSeason: '4月-11月',
    description: '蜈支洲岛的进阶潜点，拥有壮观的珊瑚峭壁和丰富的大型鱼类，是AOW级别潜水员的理想训练场地。'
  },
  {
    id: 'DS003',
    name: '涠洲岛滴水丹屏',
    location: '广西北海涠洲岛',
    latitude: 21.0222,
    longitude: 109.0944,
    maxDepth: 18,
    avgDepth: 10,
    waterTempMin: 18,
    waterTempMax: 28,
    visibilityMin: 5,
    visibilityMax: 15,
    difficulty: '初级',
    currentLevel: '无流',
    marineLife: ['珊瑚礁', '热带鱼', '海葵', '小丑鱼', '珊瑚鱼群', '螃蟹', '虾'],
    highlights: ['火山岩地貌', '彩色珊瑚', '浅滩鱼群', '适合教学'],
    hazards: ['部分区域有礁石', '退潮时注意浅滩'],
    bestSeason: '5月-10月',
    description: '涠洲岛著名的潜水点，独特的火山岩海底地貌，水质清澈，适合初级潜水员和OW课程教学。'
  },
  {
    id: 'DS004',
    name: '西沙永乐龙洞',
    location: '海南西沙群岛',
    latitude: 16.5214,
    longitude: 111.7333,
    maxDepth: 300,
    avgDepth: 40,
    waterTempMin: 24,
    waterTempMax: 28,
    visibilityMin: 20,
    visibilityMax: 40,
    difficulty: '专家级',
    currentLevel: '中等流',
    marineLife: ['珊瑚礁', '鲨鱼', '金枪鱼', '海龟', '鹰鳐', '深海鱼类', '珊瑚'],
    highlights: ['世界最深蓝洞', '深海探索', '顶级能见度', '大型海洋生物'],
    hazards: ['深度极大', '强流风险', '仅适合技术潜水', '减压病风险高'],
    bestSeason: '3月-5月',
    description: '世界上已知最深的海洋蓝洞，深度达300米，能见度极高，是技术潜水员的终极目标之一，需严格资质和装备。'
  },
  {
    id: 'DS005',
    name: '西沙北礁',
    location: '海南西沙群岛',
    latitude: 17.0500,
    longitude: 111.3500,
    maxDepth: 50,
    avgDepth: 25,
    waterTempMin: 24,
    waterTempMax: 30,
    visibilityMin: 15,
    visibilityMax: 35,
    difficulty: '高级',
    currentLevel: '中等流',
    marineLife: ['珊瑚礁', '鲨鱼', '鳐鱼', '海龟', '大型石斑鱼', '海豚', '金枪鱼'],
    highlights: ['环礁地貌', '外海峭壁', '大型鱼群风暴', '鲨鱼通道'],
    hazards: ['外海流强', '注意天气变化', '深度较大'],
    bestSeason: '3月-6月',
    description: '西沙群岛最北端的环礁，海底地貌壮观，外海峭壁是大型掠食者的聚集地，能见度极佳。'
  },
  {
    id: 'DS006',
    name: '西沙七连屿',
    location: '海南西沙群岛',
    latitude: 16.9200,
    longitude: 112.2800,
    maxDepth: 35,
    avgDepth: 15,
    waterTempMin: 24,
    waterTempMax: 30,
    visibilityMin: 15,
    visibilityMax: 30,
    difficulty: '中级',
    currentLevel: '弱流',
    marineLife: ['珊瑚礁', '热带鱼群', '海龟', '海葵', '海星', '海参', '珊瑚鱼'],
    highlights: ['七岛连珠', '浅滩珊瑚花园', '海龟产卵区', '水下摄影天堂'],
    hazards: ['部分区域很浅', '注意珊瑚保护'],
    bestSeason: '3月-10月',
    description: '由七座小岛组成的群岛，水质极佳，浅水区珊瑚保存完好，是水下摄影和休闲潜水的绝佳选择。'
  },
  {
    id: 'DS007',
    name: '薄荷岛巴里卡萨',
    location: '菲律宾薄荷岛',
    latitude: 9.5967,
    longitude: 123.8400,
    maxDepth: 60,
    avgDepth: 30,
    waterTempMin: 26,
    waterTempMax: 30,
    visibilityMin: 15,
    visibilityMax: 40,
    difficulty: '高级',
    currentLevel: '强流',
    marineLife: ['珊瑚礁', '海龟', '鲨鱼', '海豚', '金枪鱼', '鹰鳐', '鲸鲨（季节性）'],
    highlights: ['著名断崖', '海龜清洁站', '沙丁鱼风暴', '大断层潜水'],
    hazards: ['强流危险', '断崖深度大', '注意水面讯号'],
    bestSeason: '11月-5月',
    description: '世界著名的潜水胜地，3000英尺大断层蔚为壮观，海龟和鲨鱼是常客，沙丁鱼风暴令人震撼。'
  },
  {
    id: 'DS008',
    name: '薄荷岛帕米拉坎',
    location: '菲律宾薄荷岛',
    latitude: 9.4933,
    longitude: 123.8700,
    maxDepth: 45,
    avgDepth: 20,
    waterTempMin: 26,
    waterTempMax: 30,
    visibilityMin: 12,
    visibilityMax: 30,
    difficulty: '中级',
    currentLevel: '中等流',
    marineLife: ['珊瑚礁', '海蛇', '海龟', '狮子鱼', '海鳗', '花园鳗', '墨鱼'],
    highlights: ['沉船探索', '海洋生物多样性', '夜潜胜地', '微距天堂'],
    hazards: ['船隻出入频繁', '部分区域有暗礁'],
    bestSeason: '11月-6月',
    description: '以丰富的微距生物和沉船著称，是水下摄影师的乐园，夜潜可以看到很多独特的生物。'
  },
  {
    id: 'DS009',
    name: '深圳大鹏杨梅坑',
    location: '广东深圳大鹏新区',
    latitude: 22.5600,
    longitude: 114.5800,
    maxDepth: 15,
    avgDepth: 8,
    waterTempMin: 15,
    waterTempMax: 28,
    visibilityMin: 3,
    visibilityMax: 10,
    difficulty: '初级',
    currentLevel: '无流',
    marineLife: ['珊瑚', '热带鱼', '海胆', '海星', '螃蟹', '章鱼', '小鱼群'],
    highlights: ['岸潜方便', '教学场地', '近岸可达', '训练区域'],
    hazards: ['能见度变化大', '水下有渔网残骸'],
    bestSeason: '5月-10月',
    description: '深圳本地的潜水训练基地，岸潜方便，适合进行OW课程教学和基础训练，夏季能见度较好。'
  },
  {
    id: 'DS010',
    name: '珠海庙湾岛',
    location: '广东珠海庙湾岛',
    latitude: 21.9300,
    longitude: 114.2000,
    maxDepth: 25,
    avgDepth: 12,
    waterTempMin: 18,
    waterTempMax: 29,
    visibilityMin: 5,
    visibilityMax: 15,
    difficulty: '初级',
    currentLevel: '弱流',
    marineLife: ['珊瑚礁', '热带鱼', '海葵', '小丑鱼', '海胆', '海星', '小型鱼群'],
    highlights: ['广东最美海岛', '水质优良', '珊瑚保存完好', '海鲜美食'],
    hazards: ['船程较远', '部分区域有礁石'],
    bestSeason: '4月-11月',
    description: '被称为广东的马尔代夫，水质优良，珊瑚保存完好，是珠三角地区热门的周末潜水目的地。'
  }
];

export const diveLogs: DiveLog[] = [
  { id: 'L001', memberId: 'M005', memberName: '陈静', diveNumber: 1, date: '2024-05-21', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '09:15', exitTime: '09:55', maxDepth: 12.5, avgDepth: 8.2, bottomTime: 40, waterTemp: 26, airTemp: 30, visibility: 15, startPressure: 200, endPressure: 45, gasUsed: 155, weights: 4, suitThickness: '3mm', buddyName: '周杰', buddyLevel: 'OW', guideName: '张伟', type: '训练潜', conditions: ['浪小', '晴朗', '无流'], marineLifeSeen: ['小丑鱼', '珊瑚', '蝴蝶鱼', '海星'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: 'OW考核第一潜，完成水下技能：面罩排水、呼吸器寻回。水下浮力控制仍需练习。' },
  { id: 'L002', memberId: 'M005', memberName: '陈静', diveNumber: 2, date: '2024-05-21', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '11:20', exitTime: '12:00', maxDepth: 14.2, avgDepth: 9.5, bottomTime: 40, surfaceInterval: 85, waterTemp: 26, airTemp: 31, visibility: 16, startPressure: 205, endPressure: 50, gasUsed: 155, weights: 4, suitThickness: '3mm', buddyName: '周杰', buddyLevel: 'OW', guideName: '张伟', type: '训练潜', conditions: ['浪小', '晴朗'], marineLifeSeen: ['海葵', '小丑鱼', '狮子鱼', '珊瑚'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: 'OW考核第二潜，完成CESA和水面穿脱BCD。渐入佳境，呼吸更加平稳。' },
  { id: 'L003', memberId: 'M005', memberName: '陈静', diveNumber: 3, date: '2024-05-22', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '09:00', exitTime: '09:48', maxDepth: 16.8, avgDepth: 11.0, bottomTime: 48, surfaceInterval: 1260, waterTemp: 27, airTemp: 32, visibility: 18, startPressure: 207, endPressure: 48, gasUsed: 159, weights: 4, suitThickness: '3mm', buddyName: '周杰', buddyLevel: 'OW', guideName: '张伟', type: '训练潜', conditions: ['晴朗', '无流'], marineLifeSeen: ['珊瑚花园', '海星', '海参', '蝴蝶鱼', '海葵蟹'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: 'OW考核第三潜，顺利完成所有水下技巧，正式通过OW课程！兴奋！' },
  { id: 'L004', memberId: 'M009', memberName: '周杰', diveNumber: 4, date: '2024-05-22', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '09:05', exitTime: '09:52', maxDepth: 17.0, avgDepth: 10.8, bottomTime: 47, waterTemp: 27, airTemp: 32, visibility: 18, startPressure: 205, endPressure: 52, gasUsed: 153, weights: 5, suitThickness: '3mm', buddyName: '陈静', buddyLevel: 'OW', guideName: '张伟', type: '训练潜', conditions: ['晴朗', '无流'], marineLifeSeen: ['小丑鱼', '珊瑚', '海星', '海胆'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: 'OW毕业潜，顺利通过所有考核。与陈静在水下通过手势交流，非常默契。' },
  { id: 'L005', memberId: 'M006', memberName: '杨帆', diveNumber: 5, date: '2024-07-13', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '10:15', exitTime: '10:58', maxDepth: 18.5, avgDepth: 12.3, bottomTime: 43, waterTemp: 28, airTemp: 33, visibility: 14, startPressure: 207, endPressure: 55, gasUsed: 152, weights: 4, suitThickness: '3mm', buddyName: '徐强', buddyLevel: 'AOW', guideName: '王芳', type: '休闲潜', conditions: ['多云', '浪小'], marineLifeSeen: ['热带鱼群', '珊瑚礁', '章鱼', '石斑鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '周末蜈支洲岛潜水，第一次看到野生章鱼，非常聪明的生物，改变颜色和形态。' },
  { id: 'L006', memberId: 'M006', memberName: '杨帆', diveNumber: 6, date: '2024-07-13', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '14:20', exitTime: '15:05', maxDepth: 22.8, avgDepth: 16.0, bottomTime: 45, surfaceInterval: 202, waterTemp: 27, airTemp: 32, visibility: 20, startPressure: 207, endPressure: 48, gasUsed: 159, weights: 4, suitThickness: '3mm', buddyName: '徐强', buddyLevel: 'AOW', guideName: '王芳', type: '深潜', conditions: ['晴朗', '能见度极佳'], marineLifeSeen: ['海龟', '石斑鱼', '狮子鱼', '海鳗', '龙虾'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, incidents: [], notes: 'AOW深潜专长，第一次到达22米深度。能见度极好，看到了一只悠闲的海龟，距离不到2米！' },
  { id: 'L007', memberId: 'M011', memberName: '徐强', diveNumber: 7, date: '2024-07-14', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '09:30', exitTime: '10:18', maxDepth: 25.5, avgDepth: 18.2, bottomTime: 48, waterTemp: 26, airTemp: 31, visibility: 22, startPressure: 230, endPressure: 60, gasUsed: 170, weights: 5, suitThickness: '5mm', buddyName: '杨帆', buddyLevel: 'AOW', guideName: '张伟', type: '深潜', conditions: ['晴朗', '冷泉上涌'], marineLifeSeen: ['大群石斑鱼', '海龟清洁站', '珊瑚峭壁'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 10, time: 2 }], incidents: [], notes: '到达25.5米，在10米做了2分钟减压停留。水冷，下潜到15米后水温骤降2度，冷泉区域。' },
  { id: 'L008', memberId: 'M013', memberName: '马超', diveNumber: 8, date: '2024-07-14', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '09:45', exitTime: '10:25', maxDepth: 13.2, avgDepth: 8.8, bottomTime: 40, waterTemp: 28, airTemp: 32, visibility: 16, startPressure: 207, endPressure: 45, gasUsed: 162, weights: 5, suitThickness: '3mm', guideName: '王芳', type: '休闲潜', conditions: ['浪小', '晴朗'], marineLifeSeen: ['珊瑚', '小丑鱼', '蝴蝶鱼', '海星', '螃蟹'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: ['面镜轻微进水，已处理'], notes: '取得OW证后第一次独立潜水，虽然没有buddy，但有潜导陪同，很安心。' },
  { id: 'L009', memberId: 'M001', memberName: '张伟', diveNumber: 450, date: '2024-10-01', diveSiteId: 'DS004', diveSiteName: '西沙永乐龙洞', entryType: '船潜', entryTime: '08:30', exitTime: '09:20', maxDepth: 40.5, avgDepth: 30.0, bottomTime: 50, waterTemp: 26, airTemp: 29, visibility: 35, startPressure: 232, endPressure: 58, gasUsed: 174, weights: 6, suitThickness: '5mm', buddyName: '吴敏', buddyLevel: 'Instructor', type: '技术潜', conditions: ['平静如镜', '顶级能见度', '阳光穿透'], marineLifeSeen: ['深海珊瑚', '鲨鱼', '金枪鱼群', '鹰鳐'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '减压气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 8, decoStops: [{ depth: 21, time: 3 }, { depth: 12, time: 5 }, { depth: 9, time: 4 }, { depth: 6, time: 6 }], incidents: [], notes: '永乐龙洞40米探索，能见度35米，令人窒息的蓝。洞口有鲨鱼巡视，保持距离敬畏。' },
  { id: 'L010', memberId: 'M010', memberName: '吴敏', diveNumber: 500, date: '2024-10-01', diveSiteId: 'DS004', diveSiteName: '西沙永乐龙洞', entryType: '船潜', entryTime: '08:32', exitTime: '09:22', maxDepth: 39.8, avgDepth: 28.5, bottomTime: 50, waterTemp: 26, airTemp: 29, visibility: 35, startPressure: 232, endPressure: 62, gasUsed: 170, weights: 5, suitThickness: '5mm', buddyName: '张伟', buddyLevel: 'Instructor', type: '技术潜', conditions: ['平静', '顶级能见度'], marineLifeSeen: ['鲸鲨（距离远）', '金枪鱼群', '深海珊瑚', '深海鱼类'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 8, decoStops: [{ depth: 21, time: 3 }, { depth: 12, time: 5 }, { depth: 9, time: 4 }, { depth: 6, time: 6 }], incidents: [], notes: '第500潜纪念！在永乐龙洞完成，这是对潜水生涯最好的庆祝。看到远方鲸鲨的身影。' },
  { id: 'L011', memberId: 'M003', memberName: '李明', diveNumber: 120, date: '2024-10-02', diveSiteId: 'DS005', diveSiteName: '西沙北礁', entryType: '船潜', entryTime: '09:15', exitTime: '10:02', maxDepth: 32.0, avgDepth: 22.5, bottomTime: 47, waterTemp: 28, airTemp: 30, visibility: 28, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 5, suitThickness: '5mm', buddyName: '赵磊', buddyLevel: 'Rescue', guideName: '胡晓东', type: '深潜', conditions: ['外海有浪', '能见度良好'], marineLifeSeen: ['白鳍礁鲨', '海龟', '大型石斑鱼', '鹰鳐', '海豚（水面）'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 9, time: 2 }], incidents: [], notes: '北礁外海峭壁下潜，白鳍礁鲨从下方游过，距离约5米。海豚在水面跳跃迎接我们。' },
  { id: 'L012', memberId: 'M007', memberName: '赵磊', diveNumber: 180, date: '2024-10-02', diveSiteId: 'DS005', diveSiteName: '西沙北礁', entryType: '船潜', entryTime: '09:18', exitTime: '10:05', maxDepth: 30.5, avgDepth: 21.0, bottomTime: 47, waterTemp: 28, airTemp: 30, visibility: 28, startPressure: 230, endPressure: 58, gasUsed: 172, weights: 6, suitThickness: '5mm', buddyName: '李明', buddyLevel: 'Rescue', guideName: '胡晓东', type: '深潜', conditions: ['浪较大', '有流'], marineLifeSeen: ['礁鲨', '大型石斑', '鳐鱼', '金枪鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, incidents: ['下水时被浪打了一下'], notes: '有中等流，需要抓珊瑚稳定。下水被浪打了，装备全湿但很快适应。与李明默契很好。' },
  { id: 'L013', memberId: 'M008', memberName: '黄丽', diveNumber: 260, date: '2024-10-03', diveSiteId: 'DS006', diveSiteName: '西沙七连屿', entryType: '船潜', entryTime: '14:00', exitTime: '14:48', maxDepth: 18.5, avgDepth: 12.0, bottomTime: 48, waterTemp: 30, airTemp: 33, visibility: 25, startPressure: 207, endPressure: 42, gasUsed: 165, weights: 4, suitThickness: '3mm', buddyName: '胡晓东', buddyLevel: 'DiveMaster', type: '休闲潜', conditions: ['水晶般能见度', '温暖'], marineLifeSeen: ['海龟产卵区（保持距离）', '热带鱼风暴', '珊瑚花园', '彩色海葵'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '水下相机'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '七连屿珊瑚花园，色彩斑斓。拍摄了很多水下照片，鱼群风暴构图完美。' },
  { id: 'L014', memberId: 'M015', memberName: '胡晓东', diveNumber: 320, date: '2024-10-03', diveSiteId: 'DS007', diveSiteName: '薄荷岛巴里卡萨（模拟）', entryType: '船潜', entryTime: '19:30', exitTime: '20:15', maxDepth: 22.0, avgDepth: 14.5, bottomTime: 45, surfaceInterval: 282, waterTemp: 28, airTemp: 28, visibility: 18, startPressure: 207, endPressure: 50, gasUsed: 157, weights: 5, suitThickness: '3mm', buddyName: '黄丽', buddyLevel: 'DiveMaster', type: '夜潜', conditions: ['夜间潜水', '需要手电'], marineLifeSeen: ['鹦鹉鱼（睡眠）', '章鱼（活跃）', '海鳗（夜间觅食）', '虾虎鱼', '发光浮游生物'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水手电', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '西沙夜潜，天黑后海底完全是另一个世界。用手电照向水面时，看到发光的浮游生物，如同星空。' },
  { id: 'L015', memberId: 'M004', memberName: '刘洋', diveNumber: 60, date: '2024-11-16', diveSiteId: 'DS009', diveSiteName: '深圳大鹏杨梅坑', entryType: '岸潜', entryTime: '10:00', exitTime: '10:38', maxDepth: 10.2, avgDepth: 6.5, bottomTime: 38, waterTemp: 22, airTemp: 24, visibility: 6, startPressure: 205, endPressure: 50, gasUsed: 155, weights: 5, suitThickness: '5mm', buddyName: '孙艳', buddyLevel: 'Rescue', guideName: '王芳', type: '训练潜', conditions: ['多云', '能见度一般'], marineLifeSeen: ['珊瑚', '海胆', '海星', '小鱼群'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '深圳本地训练潜，能见度不高但水温尚可。练习了水下导航，根据罗盘定向返回。' },
  { id: 'L016', memberId: 'M012', memberName: '孙艳', diveNumber: 150, date: '2024-11-16', diveSiteId: 'DS009', diveSiteName: '深圳大鹏杨梅坑', entryType: '岸潜', entryTime: '10:02', exitTime: '10:40', maxDepth: 11.0, avgDepth: 7.0, bottomTime: 38, waterTemp: 22, airTemp: 24, visibility: 6, startPressure: 207, endPressure: 45, gasUsed: 162, weights: 4, suitThickness: '5mm', buddyName: '刘洋', buddyLevel: 'AOW', guideName: '王芳', type: '休闲潜', conditions: ['多云', '岸潜入水'], marineLifeSeen: ['礁石鱼群', '海葵', '章鱼', '裸鳃'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '水下相机'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '微距摄影练习，找到一只很漂亮的彩色裸鳃，拍了很多张。水下摄影需要更多耐心。' },
  { id: 'L017', memberId: 'M014', memberName: '朱琳', diveNumber: 50, date: '2024-11-17', diveSiteId: 'DS009', diveSiteName: '深圳大鹏杨梅坑', entryType: '岸潜', entryTime: '09:30', exitTime: '10:10', maxDepth: 8.5, avgDepth: 5.2, bottomTime: 40, waterTemp: 22, airTemp: 23, visibility: 5, startPressure: 207, endPressure: 52, gasUsed: 155, weights: 4, suitThickness: '5mm', guideName: '王芳', type: '训练潜', conditions: ['阴天', '能见度差'], marineLifeSeen: ['小鱼群', '海胆'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: ['水下短暂迷失方向，已修正'], notes: '能见度只有5米，感觉很压抑。短暂迷失方向后按照训练内容找水面气泡上浮，恢复镇定。' },
  { id: 'L018', memberId: 'M002', memberName: '王芳', diveNumber: 280, date: '2025-01-15', diveSiteId: 'DS010', diveSiteName: '珠海庙湾岛', entryType: '船潜', entryTime: '11:00', exitTime: '11:45', maxDepth: 15.2, avgDepth: 10.0, bottomTime: 45, waterTemp: 18, airTemp: 20, visibility: 8, startPressure: 207, endPressure: 50, gasUsed: 157, weights: 5, suitThickness: '7mm半干', buddyName: '赵磊', buddyLevel: 'Rescue', type: '休闲潜', conditions: ['冷', '晴朗'], marineLifeSeen: ['珊瑚礁', '温带鱼群', '海星', '海葵'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水头套'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '庙湾岛元旦潜水，水温只有18度，7mm半干加头套还是冷。水底风景不错，能见度尚可。' },
  { id: 'L019', memberId: 'M007', memberName: '赵磊', diveNumber: 185, date: '2025-01-15', diveSiteId: 'DS010', diveSiteName: '珠海庙湾岛', entryType: '船潜', entryTime: '11:02', exitTime: '11:48', maxDepth: 16.0, avgDepth: 10.5, bottomTime: 46, waterTemp: 18, airTemp: 20, visibility: 8, startPressure: 230, endPressure: 55, gasUsed: 175, weights: 6, suitThickness: '7mm半干', buddyName: '王芳', buddyLevel: 'DiveMaster', type: '休闲潜', conditions: ['寒冷', '有小浪'], marineLifeSeen: ['石斑鱼', '鲷鱼群', '章鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '冬季潜水考验意志，但人少水清。大章鱼在石缝里观察我们，对视了很久。' },
  { id: 'L020', memberId: 'M001', memberName: '张伟', diveNumber: 455, date: '2025-02-08', diveSiteId: 'DS005', diveSiteName: '西沙北礁（马尔代夫模拟）', entryType: '船潜', entryTime: '09:00', exitTime: '09:50', maxDepth: 28.5, avgDepth: 19.5, bottomTime: 50, waterTemp: 29, airTemp: 31, visibility: 30, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 5, suitThickness: '3mm', buddyName: '吴敏', buddyLevel: 'Instructor', type: '休闲潜', conditions: ['热带天堂', '玻璃海'], marineLifeSeen: ['鲸鲨！距离5米', '海龟', '鹰鳐', '热带鱼风暴', '鲨鱼清洁站'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 9, time: 1 }], incidents: [], notes: '马尔代夫第一潜就遇到鲸鲨！约8米长，从我们身边优雅游过，时间仿佛静止。' },
  { id: 'L021', memberId: 'M010', memberName: '吴敏', diveNumber: 505, date: '2025-02-08', diveSiteId: 'DS006', diveSiteName: '西沙七连屿（马尔代夫模拟）', entryType: '船潜', entryTime: '14:30', exitTime: '15:20', maxDepth: 22.0, avgDepth: 14.0, bottomTime: 50, surfaceInterval: 280, waterTemp: 30, airTemp: 32, visibility: 32, startPressure: 207, endPressure: 40, gasUsed: 167, weights: 4, suitThickness: '3mm', buddyName: '张伟', buddyLevel: 'Instructor', type: '休闲潜', conditions: ['完美天气', '顶级能见度'], marineLifeSeen: ['Manta（蝠鲼）清洁站', '海龟', '礁鲨', '石斑鱼群'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: 'Manta从头顶飞越，翼展约3米，遮天蔽日。马尔代夫果然名不虚传。' },
  { id: 'L022', memberId: 'M002', memberName: '王芳', diveNumber: 285, date: '2025-02-09', diveSiteId: 'DS004', diveSiteName: '西沙永乐龙洞（马尔代夫蓝洞模拟）', entryType: '船潜', entryTime: '08:45', exitTime: '09:32', maxDepth: 35.5, avgDepth: 25.0, bottomTime: 47, waterTemp: 28, airTemp: 30, visibility: 40, startPressure: 232, endPressure: 60, gasUsed: 172, weights: 5, suitThickness: '3mm', buddyName: '黄丽', buddyLevel: 'DiveMaster', guideName: '张伟', type: '深潜', conditions: ['神秘蓝洞', '光线穿透'], marineLifeSeen: ['礁鲨', '深海珊瑚', '金枪鱼', '大型石斑'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 6, decoStops: [{ depth: 18, time: 2 }, { depth: 12, time: 3 }, { depth: 6, time: 4 }], incidents: [], notes: '蓝洞下潜，光线呈柱状射入，神圣而神秘。深度35米，严格按减压计划上升。' },
  { id: 'L023', memberId: 'M008', memberName: '黄丽', diveNumber: 270, date: '2025-02-09', diveSiteId: 'DS007', diveSiteName: '薄荷岛巴里卡萨（马尔代夫暗礁模拟）', entryType: '船潜', entryTime: '14:00', exitTime: '14:48', maxDepth: 30.0, avgDepth: 20.0, bottomTime: 48, surfaceInterval: 268, waterTemp: 28, airTemp: 31, visibility: 35, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 5, suitThickness: '3mm', buddyName: '王芳', buddyLevel: 'DiveMaster', guideName: '胡晓东', type: '深潜', conditions: ['强流区放流'], marineLifeSeen: ['灰礁鲨群（10+只）', '金枪鱼群', '鹰鳐', '大型鲷鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '流钩'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 12, time: 2 }], incidents: [], notes: '放流潜水，强流中使用流钩固定在礁石上。鲨鱼群在下方盘旋，令人窒息的壮观！' },
  { id: 'L024', memberId: 'M015', memberName: '胡晓东', diveNumber: 325, date: '2025-02-10', diveSiteId: 'DS008', diveSiteName: '薄荷岛帕米拉坎（马尔代夫沉船模拟）', entryType: '船潜', entryTime: '19:00', exitTime: '19:45', maxDepth: 25.0, avgDepth: 16.0, bottomTime: 45, waterTemp: 27, airTemp: 28, visibility: 20, startPressure: 207, endPressure: 48, gasUsed: 159, weights: 5, suitThickness: '3mm', buddyName: '张伟', buddyLevel: 'Instructor', type: '夜潜', conditions: ['夜间', '有流'], marineLifeSeen: ['沉船残骸', '玻璃鱼群', '西班牙舞娘（裸鳃）', '海鳗', '龙虾'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水手电', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '夜间沉船潜水，船体被珊瑚覆盖。一群玻璃鱼随我手电的光线游动，像一条银色丝带。' },
  { id: 'L025', memberId: 'M003', memberName: '李明', diveNumber: 130, date: '2025-02-11', diveSiteId: 'DS005', diveSiteName: '西沙北礁', entryType: '船潜', entryTime: '10:00', exitTime: '10:48', maxDepth: 28.0, avgDepth: 18.5, bottomTime: 48, waterTemp: 28, airTemp: 30, visibility: 30, startPressure: 232, endPressure: 52, gasUsed: 180, weights: 5, suitThickness: '3mm', buddyName: '赵磊', buddyLevel: 'Rescue', guideName: '吴敏', type: '深潜', conditions: ['流较弱'], marineLifeSeen: ['海龟（3只！）', '礁鲨', '拿破仑鱼', '大型珊瑚'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 9, time: 1 }], incidents: [], notes: '看到三只海龟在同一区域觅食，互不干扰。拿破仑鱼接近2米长，就在我下方3米处游过。' },
  { id: 'L026', memberId: 'M007', memberName: '赵磊', diveNumber: 190, date: '2025-02-12', diveSiteId: 'DS005', diveSiteName: '西沙北礁', entryType: '船潜', entryTime: '09:15', exitTime: '10:02', maxDepth: 26.5, avgDepth: 17.5, bottomTime: 47, waterTemp: 28, airTemp: 30, visibility: 28, startPressure: 230, endPressure: 55, gasUsed: 175, weights: 6, suitThickness: '3mm', buddyName: '李明', buddyLevel: 'Rescue', guideName: '吴敏', type: '深潜', conditions: ['有流', '晴朗'], marineLifeSeen: ['白鳍礁鲨', '金枪鱼', '海龟', '珊瑚鱼群'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, incidents: [], notes: '救援潜水员复训的实战练习，模拟了抽筋救援和拖拽上岸，和李明配合完美。' },
  { id: 'L027', memberId: 'M006', memberName: '杨帆', diveNumber: 45, date: '2025-05-31', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '10:30', exitTime: '11:15', maxDepth: 15.5, avgDepth: 10.0, bottomTime: 45, waterTemp: 28, airTemp: 32, visibility: 15, startPressure: 207, endPressure: 50, gasUsed: 157, weights: 4, suitThickness: '3mm', buddyName: '朱琳', buddyLevel: 'AOW', guideName: '王芳', type: '休闲潜', conditions: ['端午小假期', '浪小'], marineLifeSeen: ['小丑鱼', '珊瑚', '海葵', '蝴蝶鱼', '海星'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '端午假期和朱琳组队潜水，水下拍了很多合照，假期就是要放松！' },
  { id: 'L028', memberId: 'M014', memberName: '朱琳', diveNumber: 55, date: '2025-05-31', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '14:15', exitTime: '15:00', maxDepth: 24.8, avgDepth: 16.0, bottomTime: 45, surfaceInterval: 180, waterTemp: 27, airTemp: 31, visibility: 22, startPressure: 207, endPressure: 42, gasUsed: 165, weights: 4, suitThickness: '3mm', buddyName: '杨帆', buddyLevel: 'AOW', guideName: '王芳', type: '深潜', conditions: ['能见度极佳', '下午阳光充足'], marineLifeSeen: ['海龟', '狮子鱼', '石斑鱼', '龙虾', '珊瑚峭壁'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 10, time: 1 }], incidents: [], notes: '深潜专长考核的开放水域部分，顺利完成24.8米深度，杨帆作为搭档非常靠谱。' },
  { id: 'L029', memberId: 'M011', memberName: '徐强', diveNumber: 80, date: '2025-06-01', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '09:45', exitTime: '10:30', maxDepth: 14.0, avgDepth: 9.5, bottomTime: 45, waterTemp: 28, airTemp: 31, visibility: 18, startPressure: 220, endPressure: 48, gasUsed: 172, weights: 5, suitThickness: '3mm', buddyName: '孙艳', buddyLevel: 'Rescue', guideName: '张伟', type: '休闲潜', conditions: ['晴朗', '无流'], marineLifeSeen: ['珊瑚', '热带鱼群', '章鱼', '螃蟹', '虾'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '高氧分析仪'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '高氧潜水实践，用高氧32%气体延长了水下时间，气体分析确认氧含量正确。' },
  { id: 'L030', memberId: 'M012', memberName: '孙艳', diveNumber: 155, date: '2025-06-01', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '14:00', exitTime: '14:48', maxDepth: 22.0, avgDepth: 15.0, bottomTime: 48, surfaceInterval: 210, waterTemp: 28, airTemp: 32, visibility: 25, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 4, suitThickness: '3mm', buddyName: '徐强', buddyLevel: 'AOW', guideName: '张伟', type: '深潜', conditions: ['午后阳光', '水质极佳'], marineLifeSeen: ['海龟清洁站', '海鳗', '狮子鱼', '大型石斑', '彩色软珊瑚'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '水下相机'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, incidents: [], notes: '水下摄影进阶练习，用微距镜头拍了海龟身上的清洁鱼，非常清晰。' },
  { id: 'L031', memberId: 'M009', memberName: '周杰', diveNumber: 10, date: '2025-06-02', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '10:00', exitTime: '10:38', maxDepth: 12.5, avgDepth: 8.0, bottomTime: 38, waterTemp: 28, airTemp: 32, visibility: 16, startPressure: 205, endPressure: 48, gasUsed: 157, weights: 5, suitThickness: '3mm', buddyName: '陈静', buddyLevel: 'OW', guideName: '黄丽', type: '休闲潜', conditions: ['假期最后一天', '人多'], marineLifeSeen: ['小丑鱼', '海葵', '珊瑚', '海星', '海参'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '和陈静buddy重聚，我们还是那么默契。水下做了很多搞笑的手势，被潜导笑着制止。' },
  { id: 'L032', memberId: 'M005', memberName: '陈静', diveNumber: 18, date: '2025-06-02', diveSiteId: 'DS010', diveSiteName: '珠海庙湾岛', entryType: '船潜', entryTime: '14:30', exitTime: '15:10', maxDepth: 11.8, avgDepth: 7.5, bottomTime: 40, surfaceInterval: 232, waterTemp: 28, airTemp: 31, visibility: 12, startPressure: 200, endPressure: 45, gasUsed: 155, weights: 4, suitThickness: '3mm', buddyName: '马超', buddyLevel: 'OW', guideName: '黄丽', type: '休闲潜', conditions: ['多云', '能见度一般'], marineLifeSeen: ['珊瑚', '海胆', '海星', '小鱼群'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '第一次和马超做buddy，他虽然经验少但很冷静，跟的很紧，是个靠谱的潜伴。' },
  { id: 'L033', memberId: 'M013', memberName: '马超', diveNumber: 15, date: '2025-07-20', diveSiteId: 'DS003', diveSiteName: '涠洲岛滴水丹屏', entryType: '船潜', entryTime: '09:30', exitTime: '10:12', maxDepth: 14.5, avgDepth: 9.0, bottomTime: 42, waterTemp: 27, airTemp: 30, visibility: 10, startPressure: 207, endPressure: 50, gasUsed: 157, weights: 5, suitThickness: '3mm', buddyName: '周杰', buddyLevel: 'OW', guideName: '黄丽', type: '训练潜', conditions: ['暑期训练营', '学员较多'], marineLifeSeen: ['珊瑚', '小丑鱼', '海葵', '螃蟹', '海星'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '涠洲岛暑期训练营，复习了水下导航和浮力控制，周杰是我的练习搭档。' },
  { id: 'L034', memberId: 'M009', memberName: '周杰', diveNumber: 11, date: '2025-07-20', diveSiteId: 'DS003', diveSiteName: '涠洲岛滴水丹屏', entryType: '船潜', entryTime: '14:00', exitTime: '14:42', maxDepth: 16.0, avgDepth: 10.5, bottomTime: 42, surfaceInterval: 228, waterTemp: 27, airTemp: 31, visibility: 12, startPressure: 205, endPressure: 42, gasUsed: 163, weights: 5, suitThickness: '3mm', buddyName: '马超', buddyLevel: 'OW', guideName: '黄丽', type: '训练潜', conditions: ['下午训练', '阳光较烈'], marineLifeSeen: ['热带鱼群', '珊瑚礁', '海胆', '章鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: 'AOW理论课的开放水域实践，第一次用潜水电脑表，功能很多还在熟悉。' },
  { id: 'L035', memberId: 'M004', memberName: '刘洋', diveNumber: 75, date: '2025-08-10', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '09:00', exitTime: '09:45', maxDepth: 26.0, avgDepth: 18.0, bottomTime: 45, waterTemp: 27, airTemp: 32, visibility: 20, startPressure: 232, endPressure: 58, gasUsed: 174, weights: 5, suitThickness: '5mm', buddyName: '杨帆', buddyLevel: 'AOW', guideName: '张伟', type: '深潜', conditions: ['晴朗', '有轻微冷泉'], marineLifeSeen: ['海龟', '石斑鱼', '狮子鱼', '珊瑚峭壁'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '哮喘急救药'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 10, time: 2 }], incidents: [], notes: '携带哮喘急救药深潜，全程呼吸平稳，与杨帆互查气瓶压力，安全完成。' },
  { id: 'L036', memberId: 'M008', memberName: '黄丽', diveNumber: 275, date: '2025-08-25', diveSiteId: 'DS004', diveSiteName: '西沙永乐龙洞', entryType: '船潜', entryTime: '08:45', exitTime: '09:38', maxDepth: 45.0, avgDepth: 32.0, bottomTime: 53, waterTemp: 25, airTemp: 29, visibility: 38, startPressure: 232, endPressure: 65, gasUsed: 167, weights: 5, suitThickness: '5mm', buddyName: '胡晓东', buddyLevel: 'DiveMaster', type: '技术潜', conditions: ['龙洞探索', '神圣的蓝'], marineLifeSeen: ['深海珊瑚', '礁鲨', '深海鱼类', '金枪鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '减压气瓶(高氧)', '流钩'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 10, decoStops: [{ depth: 24, time: 3 }, { depth: 18, time: 4 }, { depth: 12, time: 6 }, { depth: 9, time: 5 }, { depth: 6, time: 8 }], incidents: [], notes: '龙洞45米技术潜水，全程按减压计划严格执行。龙洞深处的蓝色无法用语言形容。' },
  { id: 'L037', memberId: 'M015', memberName: '胡晓东', diveNumber: 330, date: '2025-08-25', diveSiteId: 'DS007', diveSiteName: '薄荷岛巴里卡萨', entryType: '船潜', entryTime: '14:30', exitTime: '15:20', maxDepth: 50.0, avgDepth: 35.0, bottomTime: 50, surfaceInterval: 292, waterTemp: 25, airTemp: 28, visibility: 40, startPressure: 232, endPressure: 70, gasUsed: 162, weights: 6, suitThickness: '5mm', buddyName: '黄丽', buddyLevel: 'DiveMaster', type: '技术潜', conditions: ['断崖潜水', '强流'], marineLifeSeen: ['鲨鱼群(15+)', '金枪鱼群', '鹰鳐', '深海珊瑚'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶(三混气)', '潜水电脑表', '减压气瓶', '流钩'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 12, decoStops: [{ depth: 30, time: 2 }, { depth: 24, time: 4 }, { depth: 18, time: 5 }, { depth: 12, time: 7 }, { depth: 9, time: 6 }, { depth: 6, time: 10 }], incidents: [], notes: '50米深潜大断崖！使用三混气（18/40），鲨鱼群在断崖边缘盘旋，这辈子难忘的一潜。' },
  { id: 'L038', memberId: 'M002', memberName: '王芳', diveNumber: 290, date: '2025-09-06', diveSiteId: 'DS005', diveSiteName: '西沙北礁', entryType: '船潜', entryTime: '10:00', exitTime: '10:48', maxDepth: 22.0, avgDepth: 15.0, bottomTime: 48, waterTemp: 27, airTemp: 30, visibility: 25, startPressure: 207, endPressure: 40, gasUsed: 167, weights: 5, suitThickness: '5mm', buddyName: '张伟', buddyLevel: 'Instructor', type: '休闲潜', conditions: ['平静', '秋季能见度好'], marineLifeSeen: ['海龟', '礁鲨', '热带鱼风暴', '珊瑚花园'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '救援潜水复训的带潜，与张伟模拟了水下失联寻找场景，锻炼了团队配合。' },
  { id: 'L039', memberId: 'M012', memberName: '孙艳', diveNumber: 160, date: '2025-10-18', diveSiteId: 'DS008', diveSiteName: '薄荷岛帕米拉坎', entryType: '船潜', entryTime: '09:15', exitTime: '10:00', maxDepth: 20.0, avgDepth: 13.0, bottomTime: 45, waterTemp: 27, airTemp: 30, visibility: 22, startPressure: 207, endPressure: 45, gasUsed: 162, weights: 4, suitThickness: '3mm', buddyName: '黄丽', buddyLevel: 'DiveMaster', guideName: '胡晓东', type: '沉船潜', conditions: ['沉船探索日', '人气旺'], marineLifeSeen: ['沉船残骸', '玻璃鱼群', '狮子鱼', '海鳗', '珊瑚化船身'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '水下相机', '潜水手电'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '沉船潜水，二战日本货船残骸，船体被珊瑚完全覆盖，鱼群密集如风暴。' },
  { id: 'L040', memberId: 'M001', memberName: '张伟', diveNumber: 470, date: '2025-10-18', diveSiteId: 'DS008', diveSiteName: '薄荷岛帕米拉坎', entryType: '船潜', entryTime: '19:00', exitTime: '19:42', maxDepth: 18.5, avgDepth: 12.0, bottomTime: 42, surfaceInterval: 540, waterTemp: 26, airTemp: 27, visibility: 18, startPressure: 207, endPressure: 48, gasUsed: 159, weights: 5, suitThickness: '3mm', buddyName: '吴敏', buddyLevel: 'Instructor', type: '夜潜', conditions: ['夜间', '满月'], marineLifeSeen: ['睡眠鹦鹉鱼', '章鱼夜间捕食', '西班牙舞娘', '发光浮游生物', '龙虾'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水手电', '备用手电'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '满月夜潜，关闭手电后周围浮游生物发光像银河，与吴敏在水下共舞。' },
  { id: 'L041', memberId: 'M010', memberName: '吴敏', diveNumber: 515, date: '2025-11-23', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '10:15', exitTime: '10:58', maxDepth: 15.0, avgDepth: 10.0, bottomTime: 43, waterTemp: 24, airTemp: 26, visibility: 14, startPressure: 207, endPressure: 42, gasUsed: 165, weights: 4, suitThickness: '5mm', buddyName: '陈静', buddyLevel: 'OW', guideName: '王芳', type: '休闲潜', conditions: ['初冬', '水温下降'], marineLifeSeen: ['珊瑚', '热带鱼', '海星', '海参', '海胆'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '带新人陈静潜水，耐心指导她的浮力控制，陈静的进步肉眼可见。' },
  { id: 'L042', memberId: 'M005', memberName: '陈静', diveNumber: 22, date: '2025-11-23', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '14:30', exitTime: '15:15', maxDepth: 20.5, avgDepth: 13.5, bottomTime: 45, surfaceInterval: 212, waterTemp: 24, airTemp: 26, visibility: 18, startPressure: 207, endPressure: 40, gasUsed: 167, weights: 4, suitThickness: '5mm', buddyName: '吴敏', buddyLevel: 'Instructor', guideName: '王芳', type: '深潜', conditions: ['初冬好天气', '能见度回升'], marineLifeSeen: ['海龟', '石斑鱼', '海鳗', '珊瑚峭壁'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, incidents: [], notes: '吴敏教练带的进阶深潜课，突破20米深度！吴教练的指导让我很安心。' },
  { id: 'L043', memberId: 'M011', memberName: '徐强', diveNumber: 88, date: '2025-12-18', diveSiteId: 'DS009', diveSiteName: '深圳大鹏杨梅坑', entryType: '岸潜', entryTime: '10:30', exitTime: '11:10', maxDepth: 9.0, avgDepth: 5.5, bottomTime: 40, waterTemp: 17, airTemp: 18, visibility: 4, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 5, suitThickness: '7mm半干', buddyName: '赵磊', buddyLevel: 'Rescue', guideName: '张伟', type: '训练潜', conditions: ['冬季训练', '能见度很差'], marineLifeSeen: ['海胆', '小鱼群', '海星'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水头套', '手套'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: ['能见度太低差点找不到buddy'], notes: '能见度只有4米，手伸出看不到手指。紧攥buddy绳，赵磊全程握着我的手以防失散。' },
  { id: 'L044', memberId: 'M007', memberName: '赵磊', diveNumber: 195, date: '2025-12-18', diveSiteId: 'DS009', diveSiteName: '深圳大鹏杨梅坑', entryType: '岸潜', entryTime: '10:32', exitTime: '11:12', maxDepth: 9.5, avgDepth: 6.0, bottomTime: 40, waterTemp: 17, airTemp: 18, visibility: 4, startPressure: 230, endPressure: 50, gasUsed: 180, weights: 6, suitThickness: '7mm半干', buddyName: '徐强', buddyLevel: 'AOW', guideName: '张伟', type: '训练潜', conditions: ['寒冷', '低能见度'], marineLifeSeen: ['礁石鱼', '海葵', '螃蟹'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水头套'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '低能见度训练，实战中体验了buddy失散找回程序。徐强的应急处理做得不错。' },
  { id: 'L045', memberId: 'M014', memberName: '朱琳', diveNumber: 68, date: '2026-01-15', diveSiteId: 'DS001', diveSiteName: '蜈支洲岛情人岛', entryType: '船潜', entryTime: '11:00', exitTime: '11:42', maxDepth: 14.5, avgDepth: 9.0, bottomTime: 42, waterTemp: 23, airTemp: 26, visibility: 18, startPressure: 207, endPressure: 45, gasUsed: 162, weights: 4, suitThickness: '5mm', buddyName: '杨帆', buddyLevel: 'AOW', guideName: '张伟', type: '休闲潜', conditions: ['冬季温暖水域', '阳光充足'], marineLifeSeen: ['珊瑚', '小丑鱼', '蝴蝶鱼', '狮子鱼', '海龟'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '春节前的最后一潜，看到了海龟，运气爆棚！杨帆拍照技术越来越好了。' },
  { id: 'L046', memberId: 'M006', memberName: '杨帆', diveNumber: 62, date: '2026-01-15', diveSiteId: 'DS002', diveSiteName: '蜈支洲岛后花园', entryType: '船潜', entryTime: '15:00', exitTime: '15:45', maxDepth: 25.0, avgDepth: 17.0, bottomTime: 45, surfaceInterval: 198, waterTemp: 22, airTemp: 25, visibility: 22, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 4, suitThickness: '5mm', buddyName: '朱琳', buddyLevel: 'AOW', guideName: '张伟', type: '深潜', conditions: ['冬季淡季', '人少水清'], marineLifeSeen: ['大型石斑', '海龟', '海鳗', '龙虾', '珊瑚峭壁'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, decoStops: [{ depth: 10, time: 2 }], incidents: [], notes: '深潜专长毕业潜，25米顺利完成！朱琳帮我拍了毕业照片，开心。' },
  { id: 'L047', memberId: 'M013', memberName: '马超', diveNumber: 17, date: '2026-02-12', diveSiteId: 'DS003', diveSiteName: '涠洲岛滴水丹屏', entryType: '岸潜', entryTime: '10:00', exitTime: '10:38', maxDepth: 12.0, avgDepth: 7.5, bottomTime: 38, waterTemp: 20, airTemp: 22, visibility: 8, startPressure: 207, endPressure: 48, gasUsed: 159, weights: 5, suitThickness: '7mm半干', buddyName: '刘洋', buddyLevel: 'AOW', guideName: '王芳', type: '休闲潜', conditions: ['春节假期', '涠洲岛特色'], marineLifeSeen: ['珊瑚', '海胆', '海星', '热带鱼', '螃蟹'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '春节涠洲岛潜水，火山岩地貌真的很独特。刘洋帮我拍了水下拜年视频，哈哈。' },
  { id: 'L048', memberId: 'M004', memberName: '刘洋', diveNumber: 85, date: '2026-02-12', diveSiteId: 'DS003', diveSiteName: '涠洲岛滴水丹屏', entryType: '岸潜', entryTime: '14:15', exitTime: '14:55', maxDepth: 15.5, avgDepth: 10.0, bottomTime: 40, surfaceInterval: 217, waterTemp: 20, airTemp: 23, visibility: 10, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 5, suitThickness: '7mm半干', buddyName: '马超', buddyLevel: 'OW', guideName: '王芳', type: '休闲潜', conditions: ['午后', '水温较低'], marineLifeSeen: ['珊瑚礁', '章鱼', '海龟(远处)', '海星'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '急救药物'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 3, incidents: [], notes: '涠洲岛下午第二潜，看到一只远处游过的海龟，马超兴奋得手舞足蹈。' },
  { id: 'L049', memberId: 'M003', memberName: '李明', diveNumber: 150, date: '2026-03-08', diveSiteId: 'DS010', diveSiteName: '珠海庙湾岛', entryType: '船潜', entryTime: '10:30', exitTime: '11:18', maxDepth: 22.5, avgDepth: 15.0, bottomTime: 48, waterTemp: 21, airTemp: 23, visibility: 12, startPressure: 232, endPressure: 50, gasUsed: 182, weights: 5, suitThickness: '7mm半干', buddyName: '赵磊', buddyLevel: 'Rescue', guideName: '张伟', type: '深潜', conditions: ['妇女节活动', '女潜水员较多'], marineLifeSeen: ['珊瑚礁', '大型石斑', '章鱼', '狮子鱼'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 5, incidents: ['气瓶压力下降较快，提前结束下潜'], notes: '妇女节庙湾岛潜水，气瓶压力比平时消耗快，在100bar时按buddy原则提前结束，安全第一。' },
  { id: 'L050', memberId: 'M002', memberName: '王芳', diveNumber: 300, date: '2026-03-20', diveSiteId: 'DS005', diveSiteName: '西沙北礁（周年纪念潜）', entryType: '船潜', entryTime: '09:00', exitTime: '09:50', maxDepth: 28.5, avgDepth: 20.0, bottomTime: 50, waterTemp: 26, airTemp: 28, visibility: 30, startPressure: 232, endPressure: 55, gasUsed: 177, weights: 5, suitThickness: '5mm', buddyName: '张伟', buddyLevel: 'Instructor', type: '技术潜', conditions: ['300潜纪念', '完美天气'], marineLifeSeen: ['鲸鲨！！', '鲨鱼群', '海龟', '鹰鳐', '金枪鱼风暴'], equipmentUsed: ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '水下相机', '流钩'], safetyStop: true, safetyStopDepth: 5, safetyStopTime: 6, decoStops: [{ depth: 12, time: 2 }, { depth: 6, time: 4 }], incidents: [], notes: '第300潜纪念！遇到10米长的鲸鲨！！距离不到3米，我激动得氧气瓶耗气都快了，完美的里程碑。' }
];

export const incidentRecords: IncidentRecord[] = [
  {
    id: 'I001',
    date: '2024-07-14',
    time: '10:15',
    type: '装备故障',
    severity: '轻微',
    location: '海南三亚蜈支洲岛',
    diveSiteName: '蜈支洲岛情人岛',
    involvedMembers: [
      { memberId: 'M006', memberName: '杨帆', role: '潜水员' },
      { memberId: 'M011', memberName: '徐强', role: '潜伴' }
    ],
    description: '潜水至12米深度时，杨帆的BCD低压充气管接口突然脱落，导致BCD快速排气，潜水员瞬间失去浮力开始下沉。',
    immediateActions: '潜伴徐强立即发现异常，向杨帆靠拢；杨帆保持冷静，手动增加配重扣带；两人建立身体接触后，徐强共享备用气源，同时缓慢上升；进行了5米3分钟安全停留后安全出水。',
    injuries: '无人员受伤',
    medicalTreatment: '无需医疗处理',
    witnesses: ['王芳（潜导）', '张伟（船长）'],
    reportedBy: '王芳',
    reportDate: '2024-07-14',
    followUpRequired: true,
    followUpActions: '1. 检查所有BCD充气管接口并更换老化密封圈；2. 对全体潜水员进行装备故障应急演练；3. 更新装备检查清单。',
    resolved: true,
    resolutionDate: '2024-07-20',
    notes: '装备故障原因为充气管O型圈老化，属正常磨损。应急处置正确及时，无人员受伤。'
  },
  {
    id: 'I002',
    date: '2024-10-03',
    time: '15:30',
    type: '海洋生物伤害',
    severity: '一般',
    location: '海南西沙七连屿',
    diveSiteName: '西沙七连屿',
    involvedMembers: [
      { memberId: 'M015', memberName: '胡晓东', role: '受伤潜水员' },
      { memberId: 'M008', memberName: '黄丽', role: '潜伴/救援者' }
    ],
    description: '夜间潜水结束后在水面整理装备时，胡晓东右手背被不明水母触手蜇伤，出现剧烈疼痛和红肿。',
    immediateActions: '黄丽立即将胡晓东搀扶上船；用船上备用的醋溶液冲洗伤口约15分钟；去除可见触手；观察是否有过敏反应。',
    injuries: '右手背约8cm×5cm红肿区域，剧烈刺痛感，无呼吸困难等全身症状',
    medicalTreatment: '船上涂抹醋酸铝溶液，口服抗组胺药物；返航后送三沙市人民医院皮肤科就诊，诊断为水母蜇伤，开具外用激素药膏，建议3天后复查。',
    witnesses: ['张伟（领队）', '吴敏（潜水长）'],
    reportedBy: '张伟',
    reportDate: '2024-10-03',
    followUpRequired: true,
    followUpActions: '1. 为所有夜间潜水增加水母防护服配备；2. 更新急救箱水母蜇伤处理药品；3. 增加水面阶段海洋生物伤害预防培训。',
    resolved: true,
    resolutionDate: '2024-10-10',
    notes: '患者3天后复查伤口明显好转，1周后完全康复，无后遗症。'
  },
  {
    id: 'I003',
    date: '2024-11-16',
    time: '14:45',
    type: '迷路失散',
    severity: '严重',
    location: '广东深圳大鹏杨梅坑',
    diveSiteName: '深圳大鹏杨梅坑',
    involvedMembers: [
      { memberId: 'M014', memberName: '朱琳', role: '失散潜水员' },
      { memberId: 'M012', memberName: '孙艳', role: '潜伴' },
      { memberId: 'M002', memberName: '王芳', role: '潜导/搜救负责人' }
    ],
    description: '能见度仅5米的岸潜训练中，朱琳与潜伴孙艳在约8米深度失散。孙艳在原地寻找1分钟未果后按程序上浮，发现朱琳未出水后立即报警。',
    immediateActions: '孙艳出水后立即报告潜导王芳；王芳启动水下搜救程序，组织其他潜水员按扇形搜索；同时通知海岸救援；朱琳在失散后保持冷静，按训练内容释放水面信号浮标（SMB），18分钟后被搜救船只发现并安全回收。',
    injuries: '朱琳因紧张过度换气，出水后有轻微头痛和恶心，无其他伤害',
    medicalTreatment: '船上吸氧观察30分钟，补充水分和能量；返航后体检血压、心率正常，神经系统检查无异常，诊断为过度通气综合征。',
    witnesses: ['张伟（安全员）', '刘洋（训练潜水员）', '赵磊（训练潜水员）'],
    reportedBy: '王芳',
    reportDate: '2024-11-16',
    followUpRequired: true,
    followUpActions: '1. 对所有潜水员强制要求配备SMB和哨子；2. 增加低能见度Buddy失散应急演练；3. 规定能见度低于8米时暂停开放潜水活动；4. 朱琳进行心理辅导，确认恢复后再参与潜水。',
    resolved: true,
    resolutionDate: '2024-12-01',
    notes: '朱琳心理素质良好，失散后严格按培训程序操作，是成功获救的关键。整个事件历时约25分钟，无严重后果。'
  },
  {
    id: 'I004',
    date: '2025-02-09',
    time: '11:20',
    type: '减压病',
    severity: '严重',
    location: '马尔代夫',
    diveSiteName: '西沙永乐龙洞（马尔代夫模拟）',
    involvedMembers: [
      { memberId: 'M002', memberName: '王芳', role: '患者' },
      { memberId: 'M008', memberName: '黄丽', role: '潜伴/第一目击者' },
      { memberId: 'M001', memberName: '张伟', role: '领队/急救负责人' }
    ],
    description: '王芳完成35米深潜出水后约30分钟，主诉右肩和上臂关节疼痛，并伴有皮肤瘙痒和斑驳红疹。疼痛随活动加重，疑似I型减压病症状。',
    immediateActions: '张伟立即评估病情，确诊为疑似减压病；让王芳平躺休息，给予面罩吸氧（100%氧气）；监测生命体征；联系最近的减压舱医院（马累海军医院）；安排快艇转院，全程持续吸氧。',
    injuries: '右肩和右上臂关节疼痛（VAS评分7/10），躯干和四肢散在斑驳皮疹，无神经系统症状',
    medicalTreatment: '到达医院后进行详细检查，诊断为I型减压病（关节痛+皮肤型）；立即进行加压治疗（美国海军表6），治疗总时长约5小时；加压治疗后关节疼痛完全缓解，皮疹消退；连续3天每日观察，无复发或加重。',
    witnesses: ['吴敏（教练）', '胡晓东（潜水长）'],
    reportedBy: '张伟',
    reportDate: '2025-02-09',
    followUpRequired: true,
    followUpActions: '1. 全面审查深潜减压计划，增加保守系数；2. 要求技术潜水员必须使用潜水电脑表记录潜水剖面；3. 增加减压病识别和现场处理全员培训；4. 王芳停潜4周后进行医学评估并重新学习减压理论。',
    resolved: true,
    resolutionDate: '2025-03-15',
    notes: '减压病诱因分析：前一潜减压停留时间略短于计划，水面间隔不足，加上海上风浪导致的体力消耗。早期识别和及时治疗是康复关键。'
  },
  {
    id: 'I005',
    date: '2025-08-25',
    time: '10:05',
    type: '溺水险情',
    severity: '致命',
    location: '西沙永乐龙洞',
    diveSiteName: '西沙永乐龙洞',
    involvedMembers: [
      { memberId: 'M008', memberName: '黄丽', role: '遇险潜水员' },
      { memberId: 'M015', memberName: '胡晓东', role: '潜伴/救援者' }
    ],
    description: '技术潜水至40米深度时，黄丽的一级调节器突然发生自由流动（free flow），气体大量泄漏，压力表显示剩余气量在30秒内从180bar骤降至40bar。黄丽因气体不足开始恐慌，出现吸气过猛和呛水。',
    immediateActions: '胡晓东立即察觉到异常，迅速游到黄丽身边；黄丽尝试关闭一级调节器阀门并切换备用气源但操作失败；胡晓东果断提供自己的备用二级头，黄丽咬住后呼吸逐渐恢复；两人建立身体连接，胡晓东控制上升速度，严格执行减压停留计划；在减压过程中胡晓东持续监控黄丽状态，两人共用气体完成所有减压停留后安全出水。',
    injuries: '黄丽呛入少量海水，出水后有剧烈咳嗽和短暂呼吸困难，肺部听诊有少量湿啰音；胡晓东因供气压力过大耳朵有轻微不适',
    medicalTreatment: '黄丽出水后立即吸氧，采取半坐位，鼓励咳嗽排液；观察2小时后呼吸困难缓解，复查肺部啰音消失；为预防吸入性肺炎，口服抗生素3天；胡晓东耳朵不适自行缓解。',
    witnesses: ['张伟（水面安全员）', '吴敏（甲板指挥）'],
    reportedBy: '张伟',
    reportDate: '2025-08-25',
    followUpRequired: true,
    followUpActions: '1. 全面检查所有调节器，增加潜水前功能测试的严格度；2. 强制所有潜水员练习并熟练掌握自由流动应急处理程序；3. 技术潜水要求携带独立备用气瓶（bailout bottle）；4. 全员进行水下恐慌管理和空气共享救援演练。',
    resolved: true,
    resolutionDate: '2025-09-20',
    notes: '这是一次非常严重的装备故障事件，险些酿成悲剧。胡晓东的冷静处置和熟练救援技巧是避免致命后果的关键。所有潜水员必须重新考核应急处理能力。'
  }
];

export const safetyTrainingRecords: SafetyTrainingRecord[] = [
  {
    id: 'T001',
    memberId: 'M001',
    memberName: '张伟',
    type: 'EFR紧急第一反应',
    trainingDate: '2024-01-20',
    completionDate: '2024-01-22',
    expiryDate: '2026-01-22',
    instructorName: '陈总监',
    trainingCenter: '蓝海潜水培训中心',
    status: '已通过',
    score: 96,
    certificateNumber: 'EFR-2024-0001',
    topicsCovered: ['初级急救评估', '心肺复苏CPR', '伤口处理与包扎', '骨折固定', '烧伤处理', '中毒急救', '搬运技术'],
    practicalAssessment: true,
    writtenAssessment: true,
    notes: '作为教练再培训，技能熟练，模拟患者评估准确，CPR操作规范。'
  },
  {
    id: 'T002',
    memberId: 'M003',
    memberName: '李明',
    type: '救援潜水员',
    trainingDate: '2024-05-10',
    completionDate: '2024-05-15',
    expiryDate: '2029-05-15',
    instructorName: '张伟',
    trainingCenter: '蓝海潜水培训中心',
    status: '已通过',
    score: 92,
    certificateNumber: 'PADI-RE-2024-00321',
    topicsCovered: ['潜水事故识别', '水下搜寻技术', '水面救援拖拽', '水下抽筋解脱', '失联潜水员程序', '出水技术', '氧气急救管理', '减压病识别'],
    practicalAssessment: true,
    writtenAssessment: true,
    notes: '救援技能学习认真，水下拖拽力量充足，与潜伴配合默契。建议继续加强恐慌潜水员控制技巧。'
  },
  {
    id: 'T003',
    memberId: 'M005',
    memberName: '陈静',
    type: 'CPR心肺复苏',
    trainingDate: '2024-07-05',
    completionDate: '2024-07-06',
    expiryDate: '2026-07-06',
    instructorName: '王芳',
    trainingCenter: '深蓝潜水学校',
    status: '已通过',
    score: 88,
    certificateNumber: 'CPR-2024-00056',
    topicsCovered: ['成人CPR', '儿童CPR', '婴儿CPR', '自动体外除颤器(AED)使用', '气道异物梗阻处理', '复苏后护理'],
    practicalAssessment: true,
    writtenAssessment: true,
    notes: '初学者，按压深度初期略浅，经纠正后达标。AED操作流程记忆准确。'
  },
  {
    id: 'T004',
    memberId: 'M007',
    memberName: '赵磊',
    type: '氧气急救',
    trainingDate: '2024-09-25',
    completionDate: '2024-09-26',
    instructorName: '张伟',
    trainingCenter: '蓝海潜水培训中心',
    status: '已通过',
    score: 95,
    certificateNumber: 'O2-2024-00078',
    topicsCovered: ['潜水氧气生理学', '减压病氧气治疗', '动脉气体栓塞处理', '氧气设备装配与检查', '各种面罩使用', '氧气安全注意事项', '患者监测与记录'],
    practicalAssessment: true,
    writtenAssessment: true,
    notes: '已有救援潜水员基础，理解迅速。BVM通气操作非常熟练，能正确计算供氧时间。'
  },
  {
    id: 'T005',
    memberId: 'M009',
    memberName: '周杰',
    type: '水下导航',
    trainingDate: '2025-03-10',
    instructorName: '黄丽',
    trainingCenter: '蓝海潜水培训中心',
    status: '培训中',
    topicsCovered: ['指南针使用', '自然导航（地形、光线）', '距离估算', '矩形搜索模式', '出水点规划', '水下地图阅读'],
    practicalAssessment: false,
    writtenAssessment: false,
    notes: '已完成理论课程和两次开放水域练习，矩形搜索模式尚需练习。预计4月初完成剩余培训。'
  },
  {
    id: 'T006',
    memberId: 'M012',
    memberName: '孙艳',
    type: '海洋生物识别',
    trainingDate: '2025-06-15',
    completionDate: '2025-06-18',
    instructorName: '胡晓东',
    trainingCenter: '技术潜水国际',
    status: '已通过',
    score: 90,
    certificateNumber: 'MB-2025-00012',
    topicsCovered: ['常见热带鱼类识别', '珊瑚种类与保护', '海洋无脊椎动物', '危险海洋生物识别与预防', '海洋生态系统保护', '水下摄影生物识别技巧'],
    practicalAssessment: true,
    writtenAssessment: true,
    notes: '作为水下摄影师对海洋生物有浓厚兴趣，识别准确率高。危险生物部分掌握扎实，能准确描述预防和应对措施。'
  }
];

