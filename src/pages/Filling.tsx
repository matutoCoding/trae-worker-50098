import { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import {
  Plus,
  Calendar,
  Search,
  ArrowUp,
  ArrowDown,
  Cylinder,
  Flame,
  Users,
  Thermometer,
  Clock,
  User,
  Link2,
  CheckCircle,
  AlertTriangle,
  Gauge,
  ShieldCheck,
  Eye,
  ChevronDown,
  ChevronUp,
  X,
  FileText,
  Activity,
  TrendingUp,
  TrendingDown,
  Zap,
  Droplets,
  AlertCircle,
  BarChart3,
  XCircle,
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const deepBlue = '#0B2545';
const oceanBlue = '#1D609A';
const coralOrange = '#F46036';
const successGreen = '#22C55E';
const warningAmber = '#F59E0B';
const lightBlue = '#87CEEB';
const teal = '#14B8A6';

type FillingMediumType = '压缩空气' | '高氧32' | '高氧36' | '三混气' | '纯氧';
type TabType = 'records' | 'tanks' | 'stats';

interface FillingRecordItem {
  id: string;
  tankNo: string;
  medium: FillingMediumType;
  startPressure: number;
  endPressure: number;
  workingPressure: number;
  temperature: number;
  duration: string;
  operator: string;
  member?: string;
  trip?: string;
  status: 'passed' | 'abnormal';
  time: string;
  abnormalType?: string;
}

interface TankItem {
  id: string;
  tankNo: string;
  capacity: number;
  material: '钢' | '铝';
  workingPressure: number;
  fillCount: number;
  lastFillTime: string;
  hydroTestStatus: '正常' | '即将到期' | '已过期';
  visualInspection: '良好' | '需检查' | '异常';
  currentPressure: number;
  fillHistory: number[];
}

interface OperatorPerf {
  name: string;
  fillCount: number;
  totalDuration: number;
  avgSpeed: number;
  abnormalCount: number;
}

const mediumColors: Record<FillingMediumType, string> = {
  '压缩空气': 'bg-oceanBlue text-white',
  '高氧32': 'bg-teal text-white',
  '高氧36': 'bg-emerald-500 text-white',
  '三混气': 'bg-purple-500 text-white',
  '纯氧': 'bg-coralOrange text-white',
};

const mediumChartColors = [oceanBlue, teal, '#10b981', '#8b5cf6', coralOrange];

const todayRecords: FillingRecordItem[] = [
  { id: 'F001', tankNo: 'SCU-2045', medium: '压缩空气', startPressure: 45, endPressure: 200, workingPressure: 200, temperature: 24, duration: '18分20秒', operator: '陈操作员', member: '张明', trip: '薄荷岛6.20', status: 'passed', time: '08:15' },
  { id: 'F002', tankNo: 'SCU-1987', medium: '高氧32', startPressure: 30, endPressure: 210, workingPressure: 232, temperature: 26, duration: '22分05秒', operator: '李操作员', member: '王芳', trip: '帕劳6.25', status: 'passed', time: '08:45' },
  { id: 'F003', tankNo: 'SCU-2103', medium: '三混气', startPressure: 50, endPressure: 180, workingPressure: 200, temperature: 28, duration: '25分30秒', operator: '王操作员', status: 'passed', time: '09:20' },
  { id: 'F004', tankNo: 'SCU-1876', medium: '高氧36', startPressure: 20, endPressure: 220, workingPressure: 232, temperature: 25, duration: '24分15秒', operator: '陈操作员', member: '李伟', status: 'passed', time: '10:05' },
  { id: 'F005', tankNo: 'SCU-2012', medium: '压缩空气', startPressure: 15, endPressure: 195, workingPressure: 200, temperature: 32, duration: '20分10秒', operator: '李操作员', member: '赵强', trip: '三亚7.01', status: 'abnormal', abnormalType: '温度异常', time: '10:40' },
  { id: 'F006', tankNo: 'SCU-2201', medium: '纯氧', startPressure: 40, endPressure: 150, workingPressure: 150, temperature: 23, duration: '15分45秒', operator: '王操作员', status: 'passed', time: '11:10' },
  { id: 'F007', tankNo: 'SCU-1955', medium: '高氧32', startPressure: 60, endPressure: 232, workingPressure: 232, temperature: 27, duration: '19分50秒', operator: '陈操作员', member: '刘洋', status: 'passed', time: '11:45' },
  { id: 'F008', tankNo: 'SCU-2158', medium: '压缩空气', startPressure: 10, endPressure: 200, workingPressure: 200, temperature: 25, duration: '28分30秒', operator: '李操作员', member: '孙丽', status: 'passed', time: '13:20' },
  { id: 'F009', tankNo: 'SCU-2088', medium: '高氧36', startPressure: 55, endPressure: 240, workingPressure: 232, temperature: 26, duration: '21分05秒', operator: '王操作员', member: '周杰', trip: '薄荷岛6.20', status: 'abnormal', abnormalType: '压力异常', time: '14:00' },
  { id: 'F010', tankNo: 'SCU-2199', medium: '三混气', startPressure: 25, endPressure: 190, workingPressure: 200, temperature: 24, duration: '26分40秒', operator: '陈操作员', status: 'passed', time: '14:50' },
];

const weekRecords: FillingRecordItem[] = [
  { id: 'W101', tankNo: 'SCU-2045', medium: '压缩空气', startPressure: 50, endPressure: 200, workingPressure: 200, temperature: 25, duration: '17分30秒', operator: '陈操作员', member: '张明', trip: '西沙6.15', status: 'passed', time: '6/11 08:20' },
  { id: 'W102', tankNo: 'SCU-1987', medium: '高氧32', startPressure: 40, endPressure: 210, workingPressure: 232, temperature: 26, duration: '20分15秒', operator: '李操作员', member: '王芳', status: 'passed', time: '6/11 09:10' },
  { id: 'W103', tankNo: 'SCU-2103', medium: '压缩空气', startPressure: 30, endPressure: 195, workingPressure: 200, temperature: 27, duration: '19分45秒', operator: '王操作员', status: 'passed', time: '6/11 10:05' },
  { id: 'W104', tankNo: 'SCU-1876', medium: '高氧36', startPressure: 60, endPressure: 220, workingPressure: 232, temperature: 24, duration: '22分10秒', operator: '陈操作员', member: '李伟', trip: '薄荷岛6.20', status: 'passed', time: '6/11 13:30' },
  { id: 'W105', tankNo: 'SCU-2012', medium: '压缩空气', startPressure: 20, endPressure: 200, workingPressure: 200, temperature: 28, duration: '18分50秒', operator: '李操作员', member: '赵强', status: 'abnormal', abnormalType: '温度异常', time: '6/11 15:00' },
  { id: 'W201', tankNo: 'SCU-2201', medium: '纯氧', startPressure: 35, endPressure: 150, workingPressure: 150, temperature: 23, duration: '15分20秒', operator: '王操作员', status: 'passed', time: '6/12 08:05' },
  { id: 'W202', tankNo: 'SCU-1955', medium: '高氧32', startPressure: 55, endPressure: 232, workingPressure: 232, temperature: 26, duration: '21分05秒', operator: '张操作员', member: '刘洋', trip: '帕劳6.25', status: 'passed', time: '6/12 09:25' },
  { id: 'W203', tankNo: 'SCU-2158', medium: '压缩空气', startPressure: 45, endPressure: 200, workingPressure: 200, temperature: 27, duration: '19分30秒', operator: '陈操作员', member: '孙丽', status: 'passed', time: '6/12 10:40' },
  { id: 'W204', tankNo: 'SCU-2088', medium: '高氧36', startPressure: 25, endPressure: 240, workingPressure: 232, temperature: 25, duration: '23分15秒', operator: '刘操作员', member: '周杰', status: 'abnormal', abnormalType: '压力异常', time: '6/12 13:55' },
  { id: 'W205', tankNo: 'SCU-2199', medium: '三混气', startPressure: 35, endPressure: 190, workingPressure: 200, temperature: 24, duration: '25分40秒', operator: '李操作员', status: 'passed', time: '6/12 15:20' },
  { id: 'W301', tankNo: 'SCU-2045', medium: '压缩空气', startPressure: 40, endPressure: 200, workingPressure: 200, temperature: 26, duration: '18分10秒', operator: '陈操作员', member: '吴明', trip: '三亚7.01', status: 'passed', time: '6/13 08:30' },
  { id: 'W302', tankNo: 'SCU-1987', medium: '高氧32', startPressure: 50, endPressure: 210, workingPressure: 232, temperature: 27, duration: '20分35秒', operator: '王操作员', member: '郑华', status: 'passed', time: '6/13 09:45' },
  { id: 'W303', tankNo: 'SCU-2103', medium: '三混气', startPressure: 45, endPressure: 185, workingPressure: 200, temperature: 28, duration: '24分50秒', operator: '张操作员', member: '黄强', status: 'passed', time: '6/13 11:00' },
  { id: 'W304', tankNo: 'SCU-1876', medium: '高氧36', startPressure: 30, endPressure: 225, workingPressure: 232, temperature: 25, duration: '22分20秒', operator: '陈操作员', member: '林芳', status: 'passed', time: '6/13 14:15' },
  { id: 'W305', tankNo: 'SCU-2012', medium: '压缩空气', startPressure: 35, endPressure: 198, workingPressure: 200, temperature: 29, duration: '17分45秒', operator: '李操作员', member: '徐静', status: 'passed', time: '6/13 15:35' },
  { id: 'W401', tankNo: 'SCU-2201', medium: '纯氧', startPressure: 45, endPressure: 150, workingPressure: 150, temperature: 23, duration: '14分50秒', operator: '刘操作员', status: 'passed', time: '6/14 08:10' },
  { id: 'W402', tankNo: 'SCU-1955', medium: '高氧32', startPressure: 25, endPressure: 232, workingPressure: 232, temperature: 26, duration: '20分15秒', operator: '王操作员', member: '杨勇', trip: '薄荷岛6.20', status: 'passed', time: '6/14 09:30' },
  { id: 'W403', tankNo: 'SCU-2158', medium: '压缩空气', startPressure: 55, endPressure: 200, workingPressure: 200, temperature: 27, duration: '18分40秒', operator: '张操作员', member: '陈丽', status: 'passed', time: '6/14 10:50' },
  { id: 'W404', tankNo: 'SCU-2088', medium: '高氧36', startPressure: 40, endPressure: 235, workingPressure: 232, temperature: 25, duration: '21分30秒', operator: '陈操作员', member: '赵军', status: 'abnormal', abnormalType: '压力异常', time: '6/14 14:05' },
  { id: 'W405', tankNo: 'SCU-2199', medium: '压缩空气', startPressure: 30, endPressure: 195, workingPressure: 200, temperature: 28, duration: '19分15秒', operator: '李操作员', member: '孙伟', status: 'passed', time: '6/14 15:25' },
  { id: 'W501', tankNo: 'SCU-2045', medium: '压缩空气', startPressure: 50, endPressure: 200, workingPressure: 200, temperature: 26, duration: '17分50秒', operator: '陈操作员', member: '周明', status: 'passed', time: '6/15 08:25' },
  { id: 'W502', tankNo: 'SCU-1987', medium: '三混气', startPressure: 35, endPressure: 188, workingPressure: 200, temperature: 27, duration: '25分30秒', operator: '刘操作员', member: '吴芳', trip: '帕劳6.25', status: 'passed', time: '6/15 09:40' },
  { id: 'W503', tankNo: 'SCU-2103', medium: '高氧32', startPressure: 45, endPressure: 215, workingPressure: 232, temperature: 25, duration: '21分10秒', operator: '张操作员', member: '郑强', status: 'passed', time: '6/15 10:55' },
  { id: 'W504', tankNo: 'SCU-1876', medium: '高氧36', startPressure: 25, endPressure: 228, workingPressure: 232, temperature: 24, duration: '22分45秒', operator: '王操作员', member: '黄丽', status: 'passed', time: '6/15 14:20' },
  { id: 'W505', tankNo: 'SCU-2012', medium: '压缩空气', startPressure: 40, endPressure: 200, workingPressure: 200, temperature: 30, duration: '18分20秒', operator: '李操作员', member: '林静', status: 'abnormal', abnormalType: '温度异常', time: '6/15 15:40' },
  { id: 'W601', tankNo: 'SCU-2201', medium: '纯氧', startPressure: 30, endPressure: 148, workingPressure: 150, temperature: 23, duration: '15分10秒', operator: '刘操作员', status: 'passed', time: '6/16 08:15' },
  { id: 'W602', tankNo: 'SCU-1955', medium: '高氧32', startPressure: 45, endPressure: 230, workingPressure: 232, temperature: 26, duration: '19分45秒', operator: '陈操作员', member: '杨勇', status: 'passed', time: '6/16 09:35' },
  { id: 'W603', tankNo: 'SCU-2158', medium: '压缩空气', startPressure: 35, endPressure: 198, workingPressure: 200, temperature: 27, duration: '18分30秒', operator: '张操作员', member: '马明', trip: '三亚7.01', status: 'passed', time: '6/16 10:50' },
  { id: 'W604', tankNo: 'SCU-2088', medium: '高氧36', startPressure: 50, endPressure: 232, workingPressure: 232, temperature: 25, duration: '20分55秒', operator: '王操作员', member: '朱芳', status: 'passed', time: '6/16 14:10' },
  { id: 'W605', tankNo: 'SCU-2199', medium: '三混气', startPressure: 40, endPressure: 192, workingPressure: 200, temperature: 24, duration: '24分20秒', operator: '李操作员', member: '胡强', status: 'passed', time: '6/16 15:30' },
];
const fullWeekRecords = [...weekRecords, ...todayRecords];

const monthRecords: FillingRecordItem[] = (() => {
  const records: FillingRecordItem[] = [];
  const media: FillingMediumType[] = ['压缩空气', '高氧32', '高氧36', '三混气', '纯氧'];
  const operators = ['陈操作员', '李操作员', '王操作员', '张操作员', '刘操作员'];
  const members = ['张明', '王芳', '李伟', '赵强', '刘洋', '孙丽', '周杰', '吴明', '郑华', '黄强', '林芳', '徐静', '杨勇', '陈丽', '赵军'];
  const tanks = ['SCU-2045', 'SCU-1987', 'SCU-2103', 'SCU-1876', 'SCU-2012', 'SCU-2201', 'SCU-1955', 'SCU-2158', 'SCU-2088', 'SCU-2199'];
  const trips = ['薄荷岛6.20', '帕劳6.25', '三亚7.01', '西沙6.15', ''];
  
  let idCounter = 1000;
  for (let day = 19; day <= 31; day++) {
    for (let i = 0; i < 3; i++) {
      const medium = media[Math.floor(Math.random() * media.length)];
      const tankNo = tanks[Math.floor(Math.random() * tanks.length)];
      const operator = operators[Math.floor(Math.random() * operators.length)];
      const member = Math.random() > 0.3 ? members[Math.floor(Math.random() * members.length)] : undefined;
      const trip = Math.random() > 0.6 ? trips[Math.floor(Math.random() * trips.length)] : undefined;
      const status = Math.random() > 0.9 ? 'abnormal' : 'passed';
      const startPressure = 10 + Math.floor(Math.random() * 50);
      const endPressure = medium === '纯氧' ? 150 : medium === '三混气' ? 180 + Math.floor(Math.random() * 20) : 200 + Math.floor(Math.random() * 40);
      const temperature = 22 + Math.floor(Math.random() * 10);
      const duration = `${14 + Math.floor(Math.random() * 14)}分${Math.floor(Math.random() * 60)}秒`;
      const abnormalTypes = ['压力异常', '温度异常', '气瓶过期'];
      
      records.push({
        id: `M${idCounter++}`,
        tankNo,
        medium,
        startPressure,
        endPressure,
        workingPressure: medium === '纯氧' ? 150 : medium === '三混气' ? 200 : 232,
        temperature,
        duration,
        operator,
        ...(member && { member }),
        ...(trip && { trip }),
        status,
        ...(status === 'abnormal' && { abnormalType: abnormalTypes[Math.floor(Math.random() * abnormalTypes.length)] }),
        time: `5/${day} ${String(8 + Math.floor(Math.random() * 8)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      });
    }
  }
  for (let day = 1; day <= 10; day++) {
    for (let i = 0; i < 3; i++) {
      const medium = media[Math.floor(Math.random() * media.length)];
      const tankNo = tanks[Math.floor(Math.random() * tanks.length)];
      const operator = operators[Math.floor(Math.random() * operators.length)];
      const member = Math.random() > 0.3 ? members[Math.floor(Math.random() * members.length)] : undefined;
      const trip = Math.random() > 0.6 ? trips[Math.floor(Math.random() * trips.length)] : undefined;
      const status = Math.random() > 0.9 ? 'abnormal' : 'passed';
      const startPressure = 10 + Math.floor(Math.random() * 50);
      const endPressure = medium === '纯氧' ? 150 : medium === '三混气' ? 180 + Math.floor(Math.random() * 20) : 200 + Math.floor(Math.random() * 40);
      const temperature = 22 + Math.floor(Math.random() * 10);
      const duration = `${14 + Math.floor(Math.random() * 14)}分${Math.floor(Math.random() * 60)}秒`;
      const abnormalTypes = ['压力异常', '温度异常', '气瓶过期'];
      
      records.push({
        id: `M${idCounter++}`,
        tankNo,
        medium,
        startPressure,
        endPressure,
        workingPressure: medium === '纯氧' ? 150 : medium === '三混气' ? 200 : 232,
        temperature,
        duration,
        operator,
        ...(member && { member }),
        ...(trip && { trip }),
        status,
        ...(status === 'abnormal' && { abnormalType: abnormalTypes[Math.floor(Math.random() * abnormalTypes.length)] }),
        time: `6/${day} ${String(8 + Math.floor(Math.random() * 8)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      });
    }
  }
  return [...records, ...fullWeekRecords];
})();

const tanks: TankItem[] = [
  { id: 'T001', tankNo: 'SCU-2045', capacity: 12, material: '钢', workingPressure: 200, fillCount: 156, lastFillTime: '今天 08:15', hydroTestStatus: '正常', visualInspection: '良好', currentPressure: 200, fillHistory: [8, 12, 10, 14, 15, 11, 9] },
  { id: 'T002', tankNo: 'SCU-1987', capacity: 12, material: '铝', workingPressure: 232, fillCount: 203, lastFillTime: '今天 08:45', hydroTestStatus: '正常', visualInspection: '良好', currentPressure: 210, fillHistory: [10, 11, 13, 9, 12, 14, 10] },
  { id: 'T003', tankNo: 'SCU-2103', capacity: 15, material: '钢', workingPressure: 200, fillCount: 89, lastFillTime: '今天 09:20', hydroTestStatus: '即将到期', visualInspection: '需检查', currentPressure: 180, fillHistory: [5, 7, 6, 8, 9, 7, 6] },
  { id: 'T004', tankNo: 'SCU-1876', capacity: 12, material: '铝', workingPressure: 232, fillCount: 278, lastFillTime: '今天 10:05', hydroTestStatus: '正常', visualInspection: '良好', currentPressure: 220, fillHistory: [14, 16, 13, 15, 17, 14, 12] },
  { id: 'T005', tankNo: 'SCU-2012', capacity: 12, material: '钢', workingPressure: 200, fillCount: 145, lastFillTime: '今天 10:40', hydroTestStatus: '正常', visualInspection: '异常', currentPressure: 50, fillHistory: [9, 11, 10, 8, 12, 10, 7] },
  { id: 'T006', tankNo: 'SCU-2201', capacity: 11, material: '铝', workingPressure: 150, fillCount: 67, lastFillTime: '今天 11:10', hydroTestStatus: '正常', visualInspection: '良好', currentPressure: 150, fillHistory: [3, 5, 4, 6, 5, 4, 5] },
  { id: 'T007', tankNo: 'SCU-1955', capacity: 12, material: '铝', workingPressure: 232, fillCount: 198, lastFillTime: '今天 11:45', hydroTestStatus: '已过期', visualInspection: '良好', currentPressure: 232, fillHistory: [11, 13, 12, 14, 15, 11, 10] },
  { id: 'T008', tankNo: 'SCU-2158', capacity: 15, material: '钢', workingPressure: 200, fillCount: 134, lastFillTime: '今天 13:20', hydroTestStatus: '正常', visualInspection: '良好', currentPressure: 200, fillHistory: [7, 9, 8, 10, 11, 9, 8] },
];

const operatorPerfs: OperatorPerf[] = [
  { name: '陈操作员', fillCount: 128, totalDuration: 2880, avgSpeed: 22.5, abnormalCount: 2 },
  { name: '李操作员', fillCount: 115, totalDuration: 2645, avgSpeed: 23.0, abnormalCount: 1 },
  { name: '王操作员', fillCount: 98, totalDuration: 2352, avgSpeed: 24.0, abnormalCount: 3 },
  { name: '张操作员', fillCount: 76, totalDuration: 1824, avgSpeed: 24.0, abnormalCount: 0 },
  { name: '刘操作员', fillCount: 54, totalDuration: 1350, avgSpeed: 25.0, abnormalCount: 1 },
];

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((v - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 100 100" className="w-full h-8" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        fill={`url(#grad-${color.replace('#', '')})`}
        stroke="none"
        points={`0,100 ${points} 100,100`}
      />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1 h-10">
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-t transition-all hover:opacity-80"
          style={{
            height: `${(v / max) * 100}%`,
            backgroundColor: color,
            minWidth: '6px',
          }}
        />
      ))}
    </div>
  );
}

interface TopStatCardProps {
  title: string;
  value: string;
  unit: string;
  change: number;
  trendData: number[];
  color: string;
  icon: React.ReactNode;
  iconBg: string;
}

function TopStatCard({ title, value, unit, change, trendData, color, icon, iconBg }: TopStatCardProps) {
  const isUp = change >= 0;
  return (
    <div className="card p-5 animate-slide-up hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
          <div style={{ color }}>{icon}</div>
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${isUp ? 'bg-emerald-50 text-success' : 'bg-rose-50 text-error'}`}>
          {isUp ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          {Math.abs(change)}%
        </div>
      </div>
      <div className="mb-2">
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold" style={{ color: deepBlue }}>{value}</span>
          <span className="text-sm text-gray-400">{unit}</span>
        </div>
      </div>
      <MiniSparkline data={trendData} color={color} />
    </div>
  );
}

function PressureVisual({ current, max }: { current: number; max: number }) {
  const percent = Math.min(100, (current / max) * 100);
  const getColor = () => {
    if (percent >= 80) return successGreen;
    if (percent >= 40) return warningAmber;
    return coralOrange;
  };
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-6 h-20 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="absolute bottom-0 w-full rounded-full transition-all duration-500"
          style={{
            height: `${percent}%`,
            background: `linear-gradient(to top, ${getColor()}, ${getColor()}dd)`,
          }}
        />
        <div className="absolute inset-x-0 h-px bg-white/40" style={{ top: '25%' }} />
        <div className="absolute inset-x-0 h-px bg-white/40" style={{ top: '50%' }} />
        <div className="absolute inset-x-0 h-px bg-white/40" style={{ top: '75%' }} />
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold" style={{ color: getColor() }}>{current}</span>
        <span className="text-xs text-gray-400">/ {max} bar</span>
      </div>
    </div>
  );
}

export default function Filling() {
  const [activeTab, setActiveTab] = useState<TabType>('records');
  const [dateRange, setDateRange] = useState('today');
  const [mediumFilter, setMediumFilter] = useState('全部');
  const [tankSearch, setTankSearch] = useState('');
  const [operatorFilter, setOperatorFilter] = useState('全部');
  const [expandedTank, setExpandedTank] = useState<string | null>(null);

  const mediumOptions: (FillingMediumType | '全部')[] = ['全部', '压缩空气', '高氧32', '高氧36', '三混气', '纯氧'];
  const operatorOptions = ['全部', '陈操作员', '李操作员', '王操作员', '张操作员', '刘操作员'];

  const getRecordsByDateRange = () => {
    switch (dateRange) {
      case 'today': return todayRecords;
      case 'week': return fullWeekRecords;
      case 'month': return monthRecords;
      default: return todayRecords;
    }
  };

  const filteredRecords = useMemo(() => {
    const sourceRecords = getRecordsByDateRange();
    return sourceRecords.filter((r) => {
      const matchMedium = mediumFilter === '全部' || r.medium === mediumFilter;
      const matchTank = tankSearch === '' || r.tankNo.toLowerCase().includes(tankSearch.toLowerCase());
      const matchOperator = operatorFilter === '全部' || r.operator === operatorFilter;
      return matchMedium && matchTank && matchOperator;
    });
  }, [dateRange, mediumFilter, tankSearch, operatorFilter]);

  const currentRecords = getRecordsByDateRange();
  const periodFillCount = currentRecords.length;
  const periodAbnormal = currentRecords.filter((r) => r.status === 'abnormal').length;
  const periodAvgPressure = periodFillCount > 0 
    ? Math.round(currentRecords.reduce((s, r) => s + r.endPressure, 0) / periodFillCount)
    : 0;

  const mediumDistData = {
    labels: ['压缩空气', '高氧32', '高氧36', '三混气', '纯氧'],
    datasets: [
      {
        data: [142, 88, 65, 42, 18],
        backgroundColor: mediumChartColors,
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const mediumDistOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          padding: 14,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 12, family: "'Noto Sans SC', sans-serif" },
          color: deepBlue,
        },
      },
      tooltip: {
        backgroundColor: deepBlue,
        titleFont: { family: "'Noto Sans SC', sans-serif" },
        bodyFont: { family: "'Noto Sans SC', sans-serif" },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (ctx: { label: string; parsed: number }) => `${ctx.label}: ${ctx.parsed} 次`,
        },
      },
    },
  };

  const weekTrendLabels = ['6/11', '6/12', '6/13', '6/14', '6/15', '6/16', '今天'];
  const weekTrendData = {
    labels: weekTrendLabels,
    datasets: [
      {
        label: '充装次数',
        data: [28, 35, 32, 40, 38, 33, periodFillCount],
        backgroundColor: (ctx: any) => {
          const chart = ctx.chart;
          const { ctx: c, chartArea } = chart;
          if (!chartArea) return oceanBlue;
          const gradient = c.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, 'rgba(29, 96, 154, 0.4)');
          gradient.addColorStop(1, oceanBlue);
          return gradient;
        },
        borderRadius: 8,
        borderSkipped: false as const,
        barThickness: 32,
      },
    ],
  };

  const weekTrendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: deepBlue,
        titleFont: { family: "'Noto Sans SC', sans-serif" },
        bodyFont: { family: "'Noto Sans SC', sans-serif" },
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Noto Sans SC', sans-serif", size: 12 }, color: deepBlue },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.08)' },
        ticks: { font: { family: "'Noto Sans SC', sans-serif", size: 12 }, color: '#666', stepSize: 10 },
      },
    },
  };

  const pressureDistLabels = ['<180', '180-200', '200-220', '220-240', '>240'];
  const pressureDistData = {
    labels: pressureDistLabels,
    datasets: [
      {
        label: '次数',
        data: [45, 112, 138, 67, 23],
        backgroundColor: [
          'rgba(244, 96, 54, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          oceanBlue + 'dd',
          teal + 'dd',
          successGreen + 'cc',
        ],
        borderRadius: 8,
        borderSkipped: false as const,
        barThickness: 36,
      },
    ],
  };

  const pressureDistOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: deepBlue,
        titleFont: { family: "'Noto Sans SC', sans-serif" },
        bodyFont: { family: "'Noto Sans SC', sans-serif" },
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Noto Sans SC', sans-serif", size: 12 }, color: deepBlue },
        title: { display: true, text: '压力区间 (bar)', color: '#666', font: { size: 11 } },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.08)' },
        ticks: { font: { family: "'Noto Sans SC', sans-serif", size: 12 }, color: '#666' },
      },
    },
  };

  const hydroBadgeColor = (s: TankItem['hydroTestStatus']) => {
    if (s === '正常') return 'bg-emerald-50 text-success-dark';
    if (s === '即将到期') return 'bg-amber-50 text-warning-dark';
    return 'bg-rose-50 text-error-dark';
  };
  const visualBadgeColor = (s: TankItem['visualInspection']) => {
    if (s === '良好') return 'bg-emerald-50 text-success-dark';
    if (s === '需检查') return 'bg-amber-50 text-warning-dark';
    return 'bg-rose-50 text-error-dark';
  };

  const tabs: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: 'records', label: '充装记录', icon: <Clock size={18} /> },
    { key: 'tanks', label: '气瓶档案', icon: <Cylinder size={18} /> },
    { key: 'stats', label: '充装统计', icon: <TrendingUp size={18} /> },
  ];

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">气瓶充装</h1>
          <p className="text-gray-500">管理气瓶充装作业、档案记录与统计分析</p>
        </div>
        <button className="btn-primary inline-flex items-center gap-2 shadow-md self-start md:self-auto">
          <Plus size={18} />
          新增充装
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <TopStatCard
          title="今日充装"
          value={String(periodFillCount)}
          unit="次"
          change={12.5}
          trendData={[18, 22, 25, 28, 30, 35, periodFillCount]}
          color={oceanBlue}
          icon={<Cylinder size={24} />}
          iconBg="bg-blue-50"
        />
        <TopStatCard
          title="本月充装"
          value="386"
          unit="次"
          change={8.3}
          trendData={[310, 325, 338, 350, 362, 374, 386]}
          color={teal}
          icon={<Flame size={24} />}
          iconBg="bg-teal-50"
        />
        <TopStatCard
          title="总气瓶数"
          value="45"
          unit="个"
          change={2.1}
          trendData={[40, 41, 42, 42, 43, 44, 45]}
          color={successGreen}
          icon={<Gauge size={24} />}
          iconBg="bg-emerald-50"
        />
        <TopStatCard
          title="充装操作人员"
          value="5"
          unit="人"
          change={0}
          trendData={[5, 5, 4, 5, 5, 5, 5]}
          color={coralOrange}
          icon={<Users size={24} />}
          iconBg="bg-orange-50"
        />
      </div>

      <div className="card p-1.5 flex gap-1 bg-gray-50 rounded-2xl">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-sm transition-all ${
              activeTab === t.key
                ? 'bg-white text-deepBlue shadow-md'
                : 'text-gray-500 hover:text-deepBlue hover:bg-white/60'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'records' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card p-4 bg-gradient-to-br from-oceanBlue to-deepBlue text-white border-none">
              <div className="flex items-center gap-3 mb-2">
                <Cylinder size={20} className="text-blue-200" />
                <span className="text-sm text-blue-100">今日充装次数</span>
              </div>
              <div className="text-3xl font-bold">{periodFillCount} <span className="text-base text-blue-200 font-normal">次</span></div>
              <div className="mt-2 text-xs text-blue-200">较昨日 +4 次</div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3 mb-2">
                <Gauge size={20} className="text-oceanBlue" />
                <span className="text-sm text-gray-500">平均结束压力</span>
              </div>
              <div className="text-3xl font-bold text-deepBlue">{periodAvgPressure} <span className="text-base text-gray-400 font-normal">bar</span></div>
              <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-oceanBlue to-teal" style={{ width: `${(periodAvgPressure / 250) * 100}%` }} />
              </div>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle size={20} className={periodAbnormal > 0 ? 'text-warning' : 'text-success'} />
                <span className="text-sm text-gray-500">异常记录</span>
              </div>
              <div className={`text-3xl font-bold ${periodAbnormal > 0 ? 'text-warning' : 'text-success'}`}>{periodAbnormal} <span className="text-base text-gray-400 font-normal">条</span></div>
              <div className="mt-2 text-xs text-gray-500">
                {periodAbnormal > 0 ? '请及时处理异常记录' : '运行状态良好'}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:flex-wrap">
              <div className="flex items-center gap-2 text-sm font-medium text-deepBlue">
                <Search size={16} />
                筛选条件
              </div>
              <div className="flex gap-2 items-center">
                <Calendar size={16} className="text-gray-400" />
                <select className="select-field !w-auto" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                  <option value="today">今天</option>
                  <option value="week">近7天</option>
                  <option value="month">近30天</option>
                </select>
              </div>
              <select className="select-field !w-40" value={mediumFilter} onChange={(e) => setMediumFilter(e.target.value)}>
                {mediumOptions.map((m) => (
                  <option key={m} value={m}>介质：{m}</option>
                ))}
              </select>
              <div className="relative flex-1 min-w-52">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  className="input-field pl-9"
                  placeholder="搜索气瓶编号..."
                  value={tankSearch}
                  onChange={(e) => setTankSearch(e.target.value)}
                />
              </div>
              <select className="select-field !w-40" value={operatorFilter} onChange={(e) => setOperatorFilter(e.target.value)}>
                {operatorOptions.map((o) => (
                  <option key={o} value={o}>操作员：{o}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-deepBlue">充装时间线</h3>
              <span className="text-sm text-gray-500">共 {filteredRecords.length} 条记录</span>
            </div>
            {filteredRecords.length === 0 ? (
              <div className="py-16 text-center text-gray-400">
                <Cylinder size={48} className="mx-auto mb-3 text-gray-300" />
                <div>未找到符合条件的充装记录</div>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-oceanBlue via-teal to-lightBlue" />
                <div className="space-y-4">
                  {filteredRecords.map((r, idx) => {
                    const pressurePercent = ((r.endPressure - r.startPressure) / (r.workingPressure - r.startPressure || 1)) * 100;
                    return (
                      <div key={r.id} className="relative pl-14 animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                        <div className={`absolute left-2.5 top-4 w-5 h-5 rounded-full ring-4 ring-white shadow-md flex items-center justify-center text-[10px] font-bold text-white ${
                          r.status === 'passed' ? 'bg-success' : 'bg-warning'
                        }`}>
                          {r.status === 'passed' ? '✓' : '!'}
                        </div>
                        <div className="relative rounded-xl border border-gray-100 hover:shadow-lg hover:border-oceanBlue/30 transition-all duration-300 overflow-hidden">
                          <div className="absolute left-0 top-0 bottom-0 w-1" style={{
                            background: r.status === 'passed'
                              ? 'linear-gradient(to bottom, ' + oceanBlue + ', ' + teal + ')'
                              : 'linear-gradient(to bottom, ' + warningAmber + ', ' + coralOrange + ')',
                          }} />
                          <div className="p-5 pl-6">
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3 mb-3">
                                  <span className="text-2xl font-bold text-deepBlue tracking-wide">{r.tankNo}</span>
                                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${mediumColors[r.medium]}`}>
                                    {r.medium}
                                  </span>
                                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                                    r.status === 'passed'
                                      ? 'bg-emerald-50 text-success-dark'
                                      : 'bg-amber-50 text-warning-dark'
                                  }`}>
                                    {r.status === 'passed' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                    {r.status === 'passed' ? '已通过' : '异常' + (r.abnormalType ? ` · ${r.abnormalType}` : '')}
                                  </span>
                                  <span className="text-xs text-gray-400 font-mono">{r.time}</span>
                                </div>
                                <div className="mb-4">
                                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                                    <span className="flex items-center gap-1">
                                      <Gauge size={12} className="text-gray-400" />
                                      起始 {r.startPressure} bar
                                    </span>
                                    <span className="font-medium text-oceanBlue">→ 结束 {r.endPressure} / {r.workingPressure} bar</span>
                                  </div>
                                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden relative">
                                    <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-oceanBlue via-teal to-emerald-400 rounded-full transition-all duration-700"
                                      style={{ width: `${Math.min(100, pressurePercent)}%` }}
                                    />
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                                  <div className="flex items-center gap-1.5 text-gray-600">
                                    <Clock size={14} className="text-oceanBlue" />
                                    <span className="text-gray-400">时长：</span>
                                    <span className="font-medium">{r.duration}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-gray-600">
                                    <Thermometer size={14} className={r.temperature >= 30 ? 'text-warning' : 'text-teal'} />
                                    <span className="text-gray-400">温度：</span>
                                    <span className="font-medium">{r.temperature}°C</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-gray-600">
                                    <User size={14} className="text-oceanBlue" />
                                    <span className="text-gray-400">操作员：</span>
                                    <span className="font-medium">{r.operator}</span>
                                  </div>
                                  {r.member && (
                                    <div className="flex items-center gap-1.5 text-gray-600">
                                      <Users size={14} className="text-teal" />
                                      <span className="text-gray-400">会员：</span>
                                      <span className="font-medium">{r.member}</span>
                                    </div>
                                  )}
                                  {r.trip && (
                                    <div className="flex items-center gap-1.5 text-gray-600">
                                      <Link2 size={14} className="text-coralOrange" />
                                      <span className="text-gray-400">行程：</span>
                                      <span className="font-medium">{r.trip}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex lg:flex-col gap-2 lg:items-end">
                                <button className="text-oceanBlue text-sm font-medium inline-flex items-center gap-1 hover:bg-oceanBlue/5 px-3 py-1.5 rounded-lg transition-colors">
                                  <Eye size={14} />
                                  查看详情
                                </button>
                                <button className="text-gray-500 text-sm font-medium inline-flex items-center gap-1 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors">
                                  <FileText size={14} />
                                  打印单
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'tanks' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {tanks.map((tank, idx) => {
            const isExpanded = expandedTank === tank.id;
            return (
              <div key={tank.id} className="card overflow-hidden animate-slide-up hover:shadow-xl transition-all duration-300" style={{ animationDelay: `${idx * 60}ms` }}>
                <div
                  className="cursor-pointer"
                  onClick={() => setExpandedTank(isExpanded ? null : tank.id)}
                >
                  <div className="relative p-4 text-white" style={{
                    background: 'linear-gradient(135deg, ' + deepBlue + ' 0%, ' + oceanBlue + ' 50%, ' + teal + ' 100%)',
                  }}>
                    <div className="absolute right-3 top-3 opacity-20">
                      <Cylinder size={56} />
                    </div>
                    <div className="flex items-start justify-between relative">
                      <div>
                        <p className="text-xs text-blue-100 mb-1">气瓶编号</p>
                        <h3 className="text-2xl font-bold tracking-wide">{tank.tankNo}</h3>
                      </div>
                      <div className={`w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        <ChevronDown size={18} />
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs">
                      <span className="bg-white/20 rounded-full px-2 py-0.5">{tank.capacity}L</span>
                      <span className="bg-white/20 rounded-full px-2 py-0.5">{tank.material}质</span>
                      <span className="bg-white/20 rounded-full px-2 py-0.5">{tank.workingPressure} bar</span>
                    </div>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Gauge size={14} className="text-oceanBlue" />
                          <span className="text-xs text-gray-500">当前压力</span>
                        </div>
                        <PressureVisual current={tank.currentPressure} max={tank.workingPressure} />
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-1 justify-end">
                          <Activity size={14} className="text-teal" />
                          <span className="text-xs text-gray-500">充装次数</span>
                        </div>
                        <p className="text-2xl font-bold text-deepBlue">{tank.fillCount}</p>
                        <p className="text-xs text-gray-400 mt-1">次</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <Clock size={12} />
                        最近充装
                      </div>
                      <span className="text-deepBlue font-medium">{tank.lastFillTime}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${hydroBadgeColor(tank.hydroTestStatus)}`}>
                        <ShieldCheck size={12} />
                        水压检测：{tank.hydroTestStatus}
                      </span>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${visualBadgeColor(tank.visualInspection)}`}>
                        <Eye size={12} />
                        外观：{tank.visualInspection}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
                        <BarChart3 size={12} />
                        近7天充装次数
                      </p>
                      <MiniBarChart data={tank.fillHistory} color={oceanBlue} />
                    </div>
                  </div>
                </div>
                {isExpanded && (
                  <div className="border-t border-gray-100 bg-lightBlue/30 p-4 animate-slide-down space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-deepBlue mb-3 flex items-center gap-2">
                        <ShieldCheck size={16} className="text-oceanBlue" />
                        检测记录
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm bg-white rounded-lg px-3 py-2">
                          <span className="text-gray-500">上次水压检测</span>
                          <span className="font-medium text-deepBlue">2025-03-15</span>
                        </div>
                        <div className="flex items-center justify-between text-sm bg-white rounded-lg px-3 py-2">
                          <span className="text-gray-500">下次水压检测</span>
                          <span className={`font-medium ${tank.hydroTestStatus === '已过期' ? 'text-error' : tank.hydroTestStatus === '即将到期' ? 'text-warning' : 'text-success'}`}>
                            {tank.hydroTestStatus === '已过期' ? '2026-03-15' : tank.hydroTestStatus === '即将到期' ? '2026-07-20' : '2027-03-15'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm bg-white rounded-lg px-3 py-2">
                          <span className="text-gray-500">外观检查日期</span>
                          <span className="font-medium text-deepBlue">2026-05-10</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-deepBlue mb-3 flex items-center gap-2">
                        <Clock size={16} className="text-teal" />
                        近期充装历史
                      </h4>
                      <div className="relative pl-4">
                        <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-oceanBlue/30" />
                        {todayRecords.filter((r) => r.tankNo === tank.tankNo).map((r, i) => (
                          <div key={r.id} className="relative mb-2 last:mb-0">
                            <div className={`absolute -left-[11px] top-2 w-2.5 h-2.5 rounded-full ring-2 ring-white ${i === 0 ? 'bg-oceanBlue' : 'bg-teal/60'}`} />
                            <div className="bg-white rounded-lg px-3 py-2 text-xs">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium text-deepBlue">{r.medium}</span>
                                <span className="text-gray-400">{r.time}</span>
                              </div>
                              <div className="text-gray-500">
                                {r.startPressure} → {r.endPressure} bar · {r.duration} · {r.operator}
                              </div>
                            </div>
                          </div>
                        ))}
                        {todayRecords.filter((r) => r.tankNo === tank.tankNo).length === 0 && (
                          <div className="text-xs text-gray-400 py-2">暂无近期充装记录</div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'stats' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">介质分布</h3>
                  <p className="text-sm text-gray-500 mt-0.5">本月各类充装介质占比</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Droplets size={20} className="text-oceanBlue" />
                </div>
              </div>
              <div className="h-56">
                <Doughnut data={mediumDistData} options={mediumDistOptions} />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-5 gap-2 text-center">
                {[
                  { label: '压缩空气', value: '142', color: 'text-oceanBlue' },
                  { label: '高氧32', value: '88', color: 'text-teal-500' },
                  { label: '高氧36', value: '65', color: 'text-emerald-500' },
                  { label: '三混气', value: '42', color: 'text-purple-500' },
                  { label: '纯氧', value: '18', color: 'text-coralOrange' },
                ].map((i) => (
                  <div key={i.label}>
                    <p className={`text-xl font-bold ${i.color}`}>{i.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{i.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">近7天充装趋势</h3>
                  <p className="text-sm text-gray-500 mt-0.5">每日充装次数统计</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
                  <TrendingUp size={20} className="text-teal-500" />
                </div>
              </div>
              <div className="h-56">
                <Bar data={weekTrendData} options={weekTrendOptions} />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">7天累计</p>
                  <p className="text-xl font-bold text-oceanBlue">{28 + 35 + 32 + 40 + 38 + 33 + periodFillCount} <span className="text-sm font-normal text-gray-400">次</span></p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">日均充装</p>
                  <p className="text-xl font-bold text-teal-500">34 <span className="text-sm font-normal text-gray-400">次</span></p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">环比增长</p>
                  <p className="text-xl font-bold text-success flex items-center gap-1"><ArrowUp size={16} />6.3%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-deepBlue">近30天充装压力分布</h3>
                <p className="text-sm text-gray-500 mt-0.5">结束压力区间统计</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Gauge size={20} className="text-emerald-500" />
              </div>
            </div>
            <div className="h-64">
              <Bar data={pressureDistData} options={pressureDistOptions} />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
            <div className="xl:col-span-3 card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">操作员绩效排行</h3>
                  <p className="text-sm text-gray-500 mt-0.5">本月统计</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                  <Zap size={20} className="text-coralOrange" />
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl border border-gray-100">
                <table className="w-full">
                  <thead className="bg-lightBlue/60">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-deepBlue">排名</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-deepBlue">姓名</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-deepBlue">充装次数</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-deepBlue">总时长</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-deepBlue">平均速度</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-deepBlue">异常次数</th>
                    </tr>
                  </thead>
                  <tbody>
                    {operatorPerfs.map((op, idx) => (
                      <tr key={op.name} className="border-t border-gray-100 hover:bg-lightBlue/30 transition-colors">
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                            idx === 0 ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-white' :
                            idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                            idx === 2 ? 'bg-gradient-to-br from-orange-300 to-orange-400 text-white' :
                            'bg-gray-100 text-gray-500'
                          }`}>
                            {idx + 1}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-oceanBlue text-white flex items-center justify-center text-sm font-bold">
                              {op.name.charAt(0)}
                            </div>
                            <span className="font-medium text-deepBlue">{op.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="font-bold text-deepBlue">{op.fillCount}</span>
                          <span className="text-xs text-gray-400 ml-1">次</span>
                        </td>
                        <td className="px-4 py-3 text-right text-gray-600">
                          {Math.floor(op.totalDuration / 60)}h {op.totalDuration % 60}m
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-teal font-medium">{op.avgSpeed.toFixed(1)}</span>
                          <span className="text-xs text-gray-400 ml-1">bar/min</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          {op.abnormalCount > 0 ? (
                            <span className="inline-flex items-center gap-1 text-warning font-medium">
                              <AlertTriangle size={12} />{op.abnormalCount}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-success font-medium">
                              <CheckCircle size={12} />0
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="xl:col-span-2 card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">异常记录</h3>
                  <p className="text-sm text-gray-500 mt-0.5">近7天</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                  <AlertCircle size={20} className="text-warning" />
                </div>
              </div>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {[
                  { type: '压力异常', tank: 'SCU-2088', time: '今天 14:00', desc: '结束压力240bar超过额定232bar', level: 'warning' as const },
                  { type: '温度异常', tank: 'SCU-2012', time: '今天 10:40', desc: '充装温度32°C超过安全阈值', level: 'warning' as const },
                  { type: '气瓶过期', tank: 'SCU-1955', time: '今天 11:45', desc: '水压检测已过期，请立即停用', level: 'error' as const },
                  { type: '压力异常', tank: 'SCU-1833', time: '昨天 15:20', desc: '起始压力异常偏高(180bar)', level: 'warning' as const },
                  { type: '气瓶即将过期', tank: 'SCU-2103', time: '6/15 09:12', desc: '水压检测将在30天后到期', level: 'info' as const },
                  { type: '温度异常', tank: 'SCU-1762', time: '6/14 16:45', desc: '充装过程温度骤升5°C', level: 'error' as const },
                ].map((a, i) => (
                  <div key={i} className={`rounded-xl p-4 border ${
                    a.level === 'error' ? 'bg-rose-50 border-rose-100' :
                    a.level === 'warning' ? 'bg-amber-50 border-amber-100' :
                    'bg-blue-50 border-blue-100'
                  }`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          a.level === 'error' ? 'bg-error/15 text-error' :
                          a.level === 'warning' ? 'bg-warning/15 text-warning' :
                          'bg-oceanBlue/15 text-oceanBlue'
                        }`}>
                          {a.level === 'error' ? <XCircle size={18} /> : <AlertTriangle size={18} />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`font-semibold text-sm ${
                              a.level === 'error' ? 'text-error-dark' :
                              a.level === 'warning' ? 'text-warning-dark' :
                              'text-oceanBlue'
                            }`}>{a.type}</span>
                            <span className="text-xs text-gray-400">#{a.tank}</span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">{a.desc}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0 whitespace-nowrap">{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
