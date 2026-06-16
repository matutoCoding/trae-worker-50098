import { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Plus,
  MapPin,
  Calendar,
  Clock,
  Users,
  Search,
  Filter,
  ChevronDown,
  Eye,
  Edit,
  XCircle,
  Check,
  Clock3,
  X,
  UserCheck,
  UserX,
  Download,
  FileSpreadsheet,
  Shield,
  Heart,
  Camera,
  Compass,
  Waves,
  Star,
  Award,
  Hash,
  Phone,
  AlertTriangle,
  Sparkles,
  Link2,
  Trash2,
  GripVertical,
} from 'lucide-react';
import { trips, members } from '../data/mockData';
import type { Trip, TripParticipant, DiverLevel } from '../data/mockData';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type TabType = 'list' | 'registration' | 'buddy' | 'manifest';
type StatusFilter = 'all' | 'open' | 'ongoing' | 'completed' | 'cancelled';
type DifficultyFilter = 'all' | 'beginner' | 'intermediate' | 'advanced' | 'technical';

interface ParticipantWithMember extends TripParticipant {
  gender?: 'male' | 'female';
  totalDives?: number;
  emergencyContact?: { name: string; phone: string };
  rentalEquipment?: string[];
  foodPreference?: string;
  accommodation?: string;
  checklist?: { equipment: boolean; safety: boolean; health: boolean };
}

const levelOrder: Record<DiverLevel, number> = {
  OW: 1,
  AOW: 2,
  Rescue: 3,
  DiveMaster: 4,
  Instructor: 5,
};

const levelNames: Record<DiverLevel, string> = {
  OW: '开放水域',
  AOW: '进阶开放水域',
  Rescue: '救援潜水员',
  DiveMaster: '潜水长',
  Instructor: '教练',
};

const levelColors: Record<DiverLevel, string> = {
  OW: 'bg-sky-100 text-sky-700',
  AOW: 'bg-teal-100 text-teal-700',
  Rescue: 'bg-amber-100 text-amber-700',
  DiveMaster: 'bg-purple-100 text-purple-700',
  Instructor: 'bg-coralOrange/20 text-coralOrange',
};

const difficultyMap: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  beginner: { label: '入门', color: 'bg-success-light text-success-dark', icon: <Star size={12} /> },
  intermediate: { label: '进阶', color: 'bg-blue-100 text-oceanBlue', icon: <Star size={12} /> },
  advanced: { label: '高级', color: 'bg-warning-light text-warning-dark', icon: <Star size={12} /> },
  technical: { label: '技术', color: 'bg-error-light text-error-dark', icon: <Star size={12} /> },
};

const statusMap: Record<string, { label: string; color: string }> = {
  报名中: { label: '招募中', color: 'bg-success-light text-success-dark' },
  已满员: { label: '名额已满', color: 'bg-warning-light text-warning-dark' },
  进行中: { label: '进行中', color: 'bg-blue-100 text-oceanBlue' },
  已完成: { label: '已完成', color: 'bg-gray-100 text-gray-600' },
  已取消: { label: '已取消', color: 'bg-error-light text-error-dark' },
};

const coverGradients = [
  'from-deepBlue via-oceanBlue to-blue-500',
  'from-[#0f3460] via-[#16213e] to-[#533483]',
  'from-[#1a3a5c] via-[#2c5282] to-[#3182ce]',
  'from-[#0B2545] via-[#13315C] to-[#1D609A]',
  'from-[#0d2b45] via-[#203a5e] to-[#3c6490]',
];

function getAvatar(name: string, size: number = 36) {
  const colors = ['bg-oceanBlue', 'bg-coralOrange', 'bg-success-dark', 'bg-purple-500', 'bg-teal-500', 'bg-warning-dark'];
  const idx = name.charCodeAt(0) % colors.length;
  return (
    <div
      className={`${colors[idx]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {name.charAt(0)}
    </div>
  );
}

function WavesDecoration() {
  return (
    <svg className="absolute bottom-0 left-0 w-full opacity-30" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path
        fill="rgba(255,255,255,0.4)"
        d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
      />
      <path
        fill="rgba(255,255,255,0.25)"
        d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
      />
      <path
        fill="rgba(255,255,255,0.15)"
        d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
      />
    </svg>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  iconColor,
  delay = '',
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  delay?: string;
}) {
  return (
    <div className={`card animate-slide-up ${delay}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-deepBlue mb-2">{value}</p>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconBg}`}>
          <div className={iconColor}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

function TripCard({
  trip,
  index,
  onView,
  onEdit,
  onCancel,
}: {
  trip: Trip;
  index: number;
  onView: () => void;
  onEdit: () => void;
  onCancel: () => void;
}) {
  const gradient = coverGradients[index % coverGradients.length];
  const status = statusMap[trip.status] || statusMap['报名中'];
  const registered = trip.participants.length;
  const progress = Math.min((registered / trip.maxParticipants) * 100, 100);
  const difficultyKey = index % 4;
  const difficulty = difficultyMap[Object.keys(difficultyMap)[difficultyKey]];
  const minLevel = (['OW', 'AOW', 'Rescue', 'AOW'] as DiverLevel[])[index % 4];
  const price = trip.price;
  const instructorIds = ['M001', 'M010', 'M002', 'M008'];
  const instructorNames = instructorIds
    .slice(0, (index % 3) + 1)
    .map((id) => members.find((m) => m.id === id)?.name || '张教练');

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group">
      <div className={`relative h-44 bg-gradient-to-br ${gradient} overflow-hidden`}>
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${status.color}`}>
            {status.label}
          </span>
        </div>
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm bg-white/20 text-white flex items-center gap-1`}>
            {difficulty.icon}
            {difficulty.label}
          </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <Compass size={140} className="text-white animate-float" />
        </div>
        <div className="absolute left-6 bottom-14 z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${levelColors[minLevel]}`}>
              最低 {levelNames[minLevel]}
            </span>
          </div>
        </div>
        <WavesDecoration />
      </div>

      <div className="p-5">
        <h4 className="font-bold text-lg text-deepBlue mb-3 line-clamp-1 group-hover:text-oceanBlue transition-colors">
          {trip.name}
        </h4>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={14} className="text-oceanBlue flex-shrink-0" />
            <span className="line-clamp-1">{trip.destination}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar size={14} className="text-oceanBlue flex-shrink-0" />
            <span>
              {trip.startDate} ~ {trip.endDate}
            </span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">报名进度</span>
            <span className="font-semibold text-oceanBlue">
              {registered}/{trip.maxParticipants}人
            </span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-oceanBlue to-teal-500 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 pt-3 border-t border-gray-50">
          <div>
            <p className="text-xs text-gray-400">费用</p>
            <p className="text-xl font-bold text-coralOrange">
              ¥{price.toLocaleString()}
            </p>
          </div>
          <div className="flex -space-x-2">
            {instructorNames.map((name, i) => (
              <div key={i} className="ring-2 ring-white rounded-full">
                {getAvatar(name, 32)}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onView}
            className="flex-1 btn-primary !py-2 text-sm !px-3 flex items-center justify-center gap-1.5"
          >
            <Eye size={14} />
            查看详情
          </button>
          <button
            onClick={onEdit}
            className="px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-oceanBlue/10 hover:text-oceanBlue hover:border-oceanBlue/30 transition-all"
            title="编辑"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={onCancel}
            className="px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-error/10 hover:text-error hover:border-error/30 transition-all"
            title="取消"
          >
            <XCircle size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function TripListTab({
  statusFilter,
  setStatusFilter,
  difficultyFilter,
  setDifficultyFilter,
}: {
  statusFilter: StatusFilter;
  setStatusFilter: (v: StatusFilter) => void;
  difficultyFilter: DifficultyFilter;
  setDifficultyFilter: (v: DifficultyFilter) => void;
}) {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchText, setSearchText] = useState('');

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      if (searchText && !trip.name.includes(searchText) && !trip.destination.includes(searchText)) {
        return false;
      }
      if (statusFilter !== 'all') {
        const statusMatch: Record<string, string[]> = {
          open: ['报名中', '已满员'],
          ongoing: ['进行中'],
          completed: ['已完成'],
          cancelled: ['已取消'],
        };
        if (!statusMatch[statusFilter]?.includes(trip.status)) return false;
      }
      if (dateFrom && trip.startDate < dateFrom) return false;
      if (dateTo && trip.endDate > dateTo) return false;
      return true;
    });
  }, [statusFilter, searchText, dateFrom, dateTo]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索行程名称、目的地..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="input-field pl-11"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                className="select-field !w-auto !py-2 text-sm"
              >
                <option value="all">全部状态</option>
                <option value="open">招募中</option>
                <option value="ongoing">进行中</option>
                <option value="completed">已完成</option>
                <option value="cancelled">已取消</option>
              </select>
            </div>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as DifficultyFilter)}
              className="select-field !w-auto !py-2 text-sm"
            >
              <option value="all">全部难度</option>
              <option value="beginner">入门</option>
              <option value="intermediate">进阶</option>
              <option value="advanced">高级</option>
              <option value="technical">技术</option>
            </select>

            <div className="flex items-center gap-2">
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="input-field !w-auto !py-2 text-sm"
              />
              <span className="text-gray-400">至</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="input-field !w-auto !py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredTrips.map((trip, i) => (
          <TripCard
            key={trip.id}
            trip={trip}
            index={i}
            onView={() => {}}
            onEdit={() => {}}
            onCancel={() => {}}
          />
        ))}
      </div>

      {filteredTrips.length === 0 && (
        <div className="card text-center py-16">
          <Waves size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">暂无符合条件的行程</p>
        </div>
      )}
    </div>
  );
}

function RegistrationTab() {
  const [selectedTripId, setSelectedTripId] = useState(trips[5]?.id || 'T006');
  const [participants, setParticipants] = useState<Record<string, ParticipantStatus>>(() => {
    const init: Record<string, ParticipantStatus> = {};
    const trip = trips.find((t) => t.id === selectedTripId);
    trip?.participants.forEach((p) => {
      init[p.memberId] = p.paymentStatus === '已支付' ? 'approved' : 'pending';
    });
    return init;
  });
  const [payments, setPayments] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    const trip = trips.find((t) => t.id === selectedTripId);
    trip?.participants.forEach((p) => {
      init[p.memberId] = p.paymentStatus === '已支付';
    });
    return init;
  });

  type ParticipantStatus = 'pending' | 'approved' | 'waitlist' | 'cancelled';

  const currentTrip = trips.find((t) => t.id === selectedTripId);

  const enrichedParticipants: ParticipantWithMember[] = useMemo(() => {
    const base = currentTrip?.participants || [];
    const genders = ['male', 'female', 'male', 'female', 'male', 'male', 'female', 'female', 'male', 'female'];
    return base.map((p, i) => {
      const member = members.find((m) => m.id === p.memberId);
      return {
        ...p,
        gender: genders[i % genders.length] as 'male' | 'female',
        totalDives: member?.totalDives || 20 + i * 15,
        emergencyContact: member?.emergencyContact,
      };
    });
  }, [currentTrip]);

  const stats = useMemo(() => {
    let approved = 0, pending = 0, waitlist = 0, cancelled = 0, male = 0, female = 0;
    enrichedParticipants.forEach((p) => {
      const status = participants[p.memberId] || 'pending';
      if (status === 'approved') approved++;
      else if (status === 'pending') pending++;
      else if (status === 'waitlist') waitlist++;
      else if (status === 'cancelled') cancelled++;
      if (p.gender === 'male' && status !== 'cancelled') male++;
      else if (p.gender === 'female' && status !== 'cancelled') female++;
    });
    return { approved, pending, waitlist, cancelled, male, female };
  }, [enrichedParticipants, participants]);

  const updateStatus = (memberId: string, status: ParticipantStatus) => {
    setParticipants((prev) => ({ ...prev, [memberId]: status }));
  };

  const togglePayment = (memberId: string) => {
    setPayments((prev) => ({ ...prev, [memberId]: !prev[memberId] }));
  };

  const genderData = {
    labels: ['男性', '女性'],
    datasets: [
      {
        data: [stats.male, stats.female],
        backgroundColor: ['#1D609A', '#F46036'],
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const genderOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { padding: 16, usePointStyle: true, font: { family: "'Noto Sans SC'" } },
      },
    },
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="card">
        <div className="flex items-center gap-4 flex-wrap">
          <label className="text-sm font-medium text-gray-700">选择行程：</label>
          <div className="relative">
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="select-field pr-10 appearance-none"
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.status})
                </option>
              ))}
            </select>
            <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          {currentTrip && (
            <div className="flex items-center gap-4 text-sm text-gray-600 ml-auto">
              <span className="flex items-center gap-1">
                <MapPin size={14} className="text-oceanBlue" />
                {currentTrip.destination}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} className="text-oceanBlue" />
                {currentTrip.startDate} ~ {currentTrip.endDate}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-4">
          <div className="card !p-0 overflow-hidden">
            <div className="table-container !rounded-none !border-0">
              <table className="w-full">
                <thead className="table-header">
                  <tr>
                    <th className="table-cell font-medium">报名人员</th>
                    <th className="table-cell font-medium">等级</th>
                    <th className="table-cell font-medium">报名时间</th>
                    <th className="table-cell font-medium">支付状态</th>
                    <th className="table-cell font-medium">报名状态</th>
                    <th className="table-cell font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {enrichedParticipants.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="table-cell text-center py-12 text-gray-400">
                        暂无报名人员
                      </td>
                    </tr>
                  ) : (
                    enrichedParticipants.map((p) => {
                      const status = participants[p.memberId] || 'pending';
                      const statusConfig: Record<ParticipantStatus, { label: string; color: string }> = {
                        pending: { label: '待审核', color: 'badge-warning' },
                        approved: { label: '已通过', color: 'badge-success' },
                        waitlist: { label: '候补', color: 'badge-info' },
                        cancelled: { label: '已取消', color: 'badge-error' },
                      };
                      return (
                        <tr key={p.memberId} className="table-row">
                          <td className="table-cell">
                            <div className="flex items-center gap-3">
                              {getAvatar(p.memberName, 38)}
                              <div>
                                <p className="font-medium text-deepBlue">{p.memberName}</p>
                                <p className="text-xs text-gray-400">{p.totalDives} 潜</p>
                              </div>
                            </div>
                          </td>
                          <td className="table-cell">
                            <span className={`px-2 py-1 rounded-md text-xs font-medium ${levelColors[p.level]}`}>
                              {p.level}
                            </span>
                          </td>
                          <td className="table-cell text-gray-600 text-sm">{p.signupDate}</td>
                          <td className="table-cell">
                            <button
                              onClick={() => togglePayment(p.memberId)}
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                payments[p.memberId]
                                  ? 'bg-success-light text-success-dark'
                                  : 'bg-warning-light text-warning-dark'
                              } hover:opacity-80 transition-opacity`}
                            >
                              {payments[p.memberId] ? '✓ 已付款' : '待付款'}
                            </button>
                          </td>
                          <td className="table-cell">
                            <span className={statusConfig[status].color}>{statusConfig[status].label}</span>
                          </td>
                          <td className="table-cell">
                            <div className="flex items-center gap-1">
                              {status !== 'approved' && (
                                <button
                                  onClick={() => updateStatus(p.memberId, 'approved')}
                                  className="p-1.5 rounded-md hover:bg-success/10 text-success transition-colors"
                                  title="通过"
                                >
                                  <UserCheck size={16} />
                                </button>
                              )}
                              {status !== 'waitlist' && (
                                <button
                                  onClick={() => updateStatus(p.memberId, 'waitlist')}
                                  className="p-1.5 rounded-md hover:bg-oceanBlue/10 text-oceanBlue transition-colors"
                                  title="候补"
                                >
                                  <Clock3 size={16} />
                                </button>
                              )}
                              {status !== 'cancelled' && (
                                <button
                                  onClick={() => updateStatus(p.memberId, 'cancelled')}
                                  className="p-1.5 rounded-md hover:bg-error/10 text-error transition-colors"
                                  title="取消"
                                >
                                  <UserX size={16} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="card !p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                  <Check size={16} className="text-success" />
                </div>
                <p className="text-xs text-gray-500">已通过</p>
              </div>
              <p className="text-2xl font-bold text-success mt-2">{stats.approved}</p>
            </div>
            <div className="card !p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Clock size={16} className="text-warning" />
                </div>
                <p className="text-xs text-gray-500">待审核</p>
              </div>
              <p className="text-2xl font-bold text-warning mt-2">{stats.pending}</p>
            </div>
            <div className="card !p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-oceanBlue/10 flex items-center justify-center">
                  <Users size={16} className="text-oceanBlue" />
                </div>
                <p className="text-xs text-gray-500">候补</p>
              </div>
              <p className="text-2xl font-bold text-oceanBlue mt-2">{stats.waitlist}</p>
            </div>
            <div className="card !p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-error/10 flex items-center justify-center">
                  <X size={16} className="text-error" />
                </div>
                <p className="text-xs text-gray-500">已取消</p>
              </div>
              <p className="text-2xl font-bold text-error mt-2">{stats.cancelled}</p>
            </div>
          </div>

          <div className="card">
            <h5 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
              <Users size={18} className="text-oceanBlue" />
              性别比例
            </h5>
            <div className="h-56">
              <Pie data={genderData} options={genderOptions} />
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-oceanBlue">{stats.male}</p>
                <p className="text-xs text-gray-500 mt-1">男性潜水员</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-coralOrange">{stats.female}</p>
                <p className="text-xs text-gray-500 mt-1">女性潜水员</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BuddyTab() {
  const [selectedTripId, setSelectedTripId] = useState(trips[1]?.id || 'T002');
  const currentTrip = trips.find((t) => t.id === selectedTripId);
  const [paired, setPaired] = useState<Array<[string, string]>>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const approvedMembers = useMemo(() => {
    const participants = currentTrip?.participants || [];
    return participants
      .filter((p) => p.paymentStatus === '已支付')
      .map((p) => {
        const member = members.find((m) => m.id === p.memberId);
        return {
          id: p.memberId,
          name: p.memberName,
          level: p.level,
          totalDives: member?.totalDives || Math.floor(Math.random() * 300) + 20,
          experience: getExperience(p.level, member?.totalDives || 50),
        };
      });
  }, [currentTrip]);

  function getExperience(level: DiverLevel, dives: number): string {
    const score = levelOrder[level] * 100 + dives;
    if (score > 450) return '非常丰富';
    if (score > 300) return '丰富';
    if (score > 150) return '中等';
    return '入门';
  }

  const unpaired = approvedMembers.filter(
    (m) => !paired.some((pair) => pair.includes(m.id))
  );

  const recommendations = useMemo(() => {
    const recs: Array<{ pair: [string, string]; score: number; reason: string }> = [];
    for (let i = 0; i < unpaired.length; i++) {
      for (let j = i + 1; j < unpaired.length; j++) {
        const a = unpaired[i];
        const b = unpaired[j];
        let score = 0;
        const reasons: string[] = [];
        const levelDiff = Math.abs(levelOrder[a.level] - levelOrder[b.level]);
        if (levelDiff <= 1) {
          score += 50;
          reasons.push('等级相近');
        } else if (levelDiff === 2) {
          score += 25;
          reasons.push('等级互补');
        }
        const divesDiff = Math.abs(a.totalDives - b.totalDives);
        if (divesDiff < 50) {
          score += 30;
          reasons.push('经验相当');
        } else if (divesDiff < 150) {
          score += 15;
          reasons.push('经验可互补');
        }
        score += Math.floor(Math.random() * 20);
        recs.push({
          pair: [a.id, b.id],
          score: Math.min(score, 100),
          reason: reasons.join('、'),
        });
      }
    }
    return recs.sort((a, b) => b.score - a.score).slice(0, 6);
  }, [unpaired]);

  const handleDragStart = (id: string) => {
    setDraggingId(id);
  };

  const handleDrop = (targetId: string) => {
    if (draggingId && draggingId !== targetId) {
      const alreadyPaired = paired.some(
        (p) => p.includes(draggingId) || p.includes(targetId)
      );
      if (!alreadyPaired) {
        setPaired((prev) => [...prev, [draggingId, targetId]]);
      }
    }
    setDraggingId(null);
  };

  const acceptRecommendation = (pair: [string, string]) => {
    const alreadyPaired = paired.some((p) => p.includes(pair[0]) || p.includes(pair[1]));
    if (!alreadyPaired) {
      setPaired((prev) => [...prev, pair]);
    }
  };

  const removePair = (idx: number) => {
    setPaired((prev) => prev.filter((_, i) => i !== idx));
  };

  const getMemberById = (id: string) => approvedMembers.find((m) => m.id === id);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="card">
        <div className="flex items-center gap-4 flex-wrap">
          <label className="text-sm font-medium text-gray-700">选择行程：</label>
          <div className="relative">
            <select
              value={selectedTripId}
              onChange={(e) => {
                setSelectedTripId(e.target.value);
                setPaired([]);
              }}
              className="select-field pr-10 appearance-none"
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="ml-auto text-sm text-gray-500">
            已通过: <span className="font-bold text-oceanBlue">{approvedMembers.length}</span> 人
            &nbsp;|&nbsp;
            已配对: <span className="font-bold text-success">{paired.length}</span> 对
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="space-y-4">
          <div className="card">
            <h5 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
              <Users size={18} className="text-oceanBlue" />
              待配对人员
              <span className="text-xs font-normal text-gray-400 ml-auto">拖拽头像配对</span>
            </h5>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
              {unpaired.length === 0 ? (
                <p className="text-center py-8 text-gray-400 text-sm">全部已配对完成</p>
              ) : (
                unpaired.map((m) => (
                  <div
                    key={m.id}
                    draggable
                    onDragStart={() => handleDragStart(m.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(m.id)}
                    className={`p-3 rounded-xl border-2 border-dashed ${
                      draggingId === m.id
                        ? 'border-oceanBlue bg-oceanBlue/5 scale-95'
                        : 'border-gray-200 hover:border-oceanBlue/40 hover:bg-lightBlue/30'
                    } cursor-grab active:cursor-grabbing transition-all`}
                  >
                    <div className="flex items-center gap-3">
                      <GripVertical size={16} className="text-gray-300 flex-shrink-0" />
                      {getAvatar(m.name, 40)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-deepBlue truncate">{m.name}</p>
                          <span className={`px-1.5 py-0.5 rounded text-xs ${levelColors[m.level]}`}>
                            {m.level}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Award size={12} />
                          {m.totalDives}潜
                          <span className="text-gray-300">·</span>
                          <Star size={12} className="text-warning" />
                          {m.experience}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h5 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-coralOrange" />
              智能推荐搭配
            </h5>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
              {recommendations.length === 0 ? (
                <p className="text-center py-8 text-gray-400 text-sm">暂无推荐</p>
              ) : (
                recommendations.map((rec, idx) => {
                  const m1 = getMemberById(rec.pair[0]);
                  const m2 = getMemberById(rec.pair[1]);
                  if (!m1 || !m2) return null;
                  const isPaired = paired.some(
                    (p) =>
                      (p.includes(rec.pair[0]) && p.includes(rec.pair[1])) ||
                      p.includes(rec.pair[0]) ||
                      p.includes(rec.pair[1])
                  );
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border-2 ${
                        isPaired
                          ? 'border-gray-100 bg-gray-50 opacity-60'
                          : 'border-oceanBlue/20 bg-gradient-to-br from-oceanBlue/5 to-coralOrange/5'
                      } transition-all`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center -space-x-2">
                          {getAvatar(m1.name, 34)}
                          <div className="w-8 h-8 rounded-full bg-white border-2 border-oceanBlue flex items-center justify-center z-10">
                            <Link2 size={14} className="text-oceanBlue" />
                          </div>
                          {getAvatar(m2.name, 34)}
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-oceanBlue to-coralOrange"
                                style={{ width: `${rec.score}%` }}
                              />
                            </div>
                            <span className="text-xs font-bold text-coralOrange">{rec.score}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-3 text-sm">
                        <div className="text-center flex-1">
                          <p className="font-semibold text-deepBlue">{m1.name}</p>
                          <p className="text-xs text-gray-500">{m1.level} · {m1.totalDives}潜</p>
                        </div>
                        <div className="text-center flex-1">
                          <p className="font-semibold text-deepBlue">{m2.name}</p>
                          <p className="text-xs text-gray-500">{m2.level} · {m2.totalDives}潜</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mb-3 bg-white/60 px-2 py-1.5 rounded-md">
                        💡 {rec.reason}
                      </p>
                      <button
                        disabled={isPaired}
                        onClick={() => acceptRecommendation(rec.pair)}
                        className={`w-full py-1.5 rounded-lg text-sm font-medium transition-all ${
                          isPaired
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-oceanBlue text-white hover:bg-deepBlue active:scale-95'
                        }`}
                      >
                        {isPaired ? '已配对' : '采纳推荐'}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h5 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
              <Check size={18} className="text-success" />
              已配对列表
            </h5>
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
              {paired.length === 0 ? (
                <div className="text-center py-12">
                  <Link2 size={40} className="mx-auto text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm">暂未配对</p>
                  <p className="text-xs text-gray-300 mt-1">拖拽或采纳推荐开始配对</p>
                </div>
              ) : (
                paired.map((pair, idx) => {
                  const m1 = getMemberById(pair[0]);
                  const m2 = getMemberById(pair[1]);
                  if (!m1 || !m2) return null;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-gradient-to-r from-success/5 to-oceanBlue/5 border border-success/20"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center -space-x-3">
                          {getAvatar(m1.name, 38)}
                          {getAvatar(m2.name, 38)}
                        </div>
                        <button
                          onClick={() => removePair(idx)}
                          className="p-1.5 rounded-md hover:bg-error/10 text-gray-400 hover:text-error transition-colors"
                          title="解除配对"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/70 rounded-lg p-2.5">
                          <p className="font-semibold text-sm text-deepBlue mb-0.5">{m1.name}</p>
                          <p className="text-xs text-gray-500">{m1.level}</p>
                          <p className="text-xs text-oceanBlue">{m1.totalDives} 潜</p>
                        </div>
                        <div className="bg-white/70 rounded-lg p-2.5">
                          <p className="font-semibold text-sm text-deepBlue mb-0.5">{m2.name}</p>
                          <p className="text-xs text-gray-500">{m2.level}</p>
                          <p className="text-xs text-oceanBlue">{m2.totalDives} 潜</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ManifestTab() {
  const [selectedTripId, setSelectedTripId] = useState(trips[1]?.id || 'T002');
  const currentTrip = trips.find((t) => t.id === selectedTripId);

  const manifest: Array<{
    id: string;
    name: string;
    level: DiverLevel;
    emergencyName: string;
    emergencyPhone: string;
    rental: string[];
    instructor: string;
    food: string;
    accommodation: string;
    checklist: { equipment: boolean; safety: boolean; health: boolean };
  }> = useMemo(() => {
    const participants = currentTrip?.participants || [];
    const instructorNames = ['张伟', '吴敏', '王芳'];
    const foodOptions = ['正常餐', '素食', '清真', '海鲜过敏'];
    const accOptions = ['海景房', '标准间(双床)', '大床房', '单人间'];
    const rentalPool = [
      ['BCD', '调节器', '潜水服'],
      ['面镜', '脚蹼', '潜水电脑表'],
      [],
      ['全套装备'],
      ['潜水服', '面镜', '脚蹼'],
    ];
    return participants
      .filter((p) => p.paymentStatus === '已支付')
      .map((p, i) => {
        const member = members.find((m) => m.id === p.memberId);
        return {
          id: p.memberId,
          name: p.memberName,
          level: p.level,
          emergencyName: member?.emergencyContact?.name || `联系人${i + 1}`,
          emergencyPhone: member?.emergencyContact?.phone || `138****${String(1000 + i * 7).slice(-4)}`,
          rental: rentalPool[i % rentalPool.length],
          instructor: instructorNames[i % instructorNames.length],
          food: foodOptions[i % foodOptions.length],
          accommodation: accOptions[i % accOptions.length],
          checklist: {
            equipment: i % 3 !== 1,
            safety: i % 4 !== 2,
            health: i % 2 === 0,
          },
        };
      });
  }, [currentTrip]);

  const [checklistState, setChecklistState] = useState(() => {
    const init: Record<string, { equipment: boolean; safety: boolean; health: boolean }> = {};
    manifest.forEach((m) => {
      init[m.id] = { ...m.checklist };
    });
    return init;
  });

  const toggleCheck = (id: string, key: 'equipment' | 'safety' | 'health') => {
    setChecklistState((prev) => ({
      ...prev,
      [id]: { ...prev[id], [key]: !prev[id][key] },
    }));
  };

  const instructorStats = useMemo(() => {
    const map: Record<string, number> = {};
    manifest.forEach((m) => {
      map[m.instructor] = (map[m.instructor] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [manifest]);

  const equipmentStats = useMemo(() => {
    const map: Record<string, number> = {};
    manifest.forEach((m) => {
      m.rental.forEach((r) => {
        map[r] = (map[r] || 0) + 1;
      });
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [manifest]);

  const foodStats = useMemo(() => {
    const map: Record<string, number> = {};
    manifest.forEach((m) => {
      map[m.food] = (map[m.food] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [manifest]);

  const accStats = useMemo(() => {
    const map: Record<string, number> = {};
    manifest.forEach((m) => {
      map[m.accommodation] = (map[m.accommodation] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [manifest]);

  const equipmentChartData = {
    labels: equipmentStats.map((e) => e.name),
    datasets: [
      {
        label: '需求数量',
        data: equipmentStats.map((e) => e.count),
        backgroundColor: ['#1D609A', '#22C55E', '#F46036', '#F59E0B', '#14B8A6', '#A855F7'],
        borderRadius: 6,
        barThickness: 28,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0B2545',
        titleFont: { family: "'Noto Sans SC'" },
        bodyFont: { family: "'Noto Sans SC'" },
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Noto Sans SC'", size: 11 }, color: '#0B2545' },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.08)' },
        ticks: { font: { family: "'Noto Sans SC'" }, stepSize: 1 },
      },
    },
  };

  const checklistProgress = useMemo(() => {
    const total = manifest.length * 3;
    const done = Object.values(checklistState).reduce(
      (sum, c) => sum + (c.equipment ? 1 : 0) + (c.safety ? 1 : 0) + (c.health ? 1 : 0),
      0
    );
    return { total, done, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
  }, [manifest.length, checklistState]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="card">
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-sm font-medium text-gray-700">选择行程：</label>
          <div className="relative">
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="select-field pr-10 appearance-none"
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="btn-outline !py-2 text-sm !px-4 flex items-center gap-2">
              <Download size={16} />
              导出PDF
            </button>
            <button className="btn-success !py-2 text-sm !px-4 flex items-center gap-2">
              <FileSpreadsheet size={16} />
              导出Excel
            </button>
          </div>
        </div>
      </div>

      <div className="card !p-0 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-deepBlue to-oceanBlue text-white flex items-center justify-between flex-wrap gap-3">
          <div>
            <h5 className="font-bold text-lg mb-1">最终确认出海名单</h5>
            <p className="text-white/70 text-sm">
              共 {manifest.length} 人 · 出发前请确认所有检查项
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="bg-white/10 rounded-lg px-4 py-2 backdrop-blur-sm">
              <p className="text-white/60 text-xs">检查进度</p>
              <p className="font-bold text-xl">
                {checklistProgress.done}/{checklistProgress.total}
                <span className="text-sm font-normal ml-1 text-coralOrange">
                  {checklistProgress.percent}%
                </span>
              </p>
            </div>
            <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-success to-teal-400 transition-all"
                style={{ width: `${checklistProgress.percent}%` }}
              />
            </div>
          </div>
        </div>
        <div className="table-container !rounded-none !border-0">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                <th className="table-cell font-medium w-14">序号</th>
                <th className="table-cell font-medium">姓名</th>
                <th className="table-cell font-medium">等级</th>
                <th className="table-cell font-medium">紧急联系人</th>
                <th className="table-cell font-medium">联系电话</th>
                <th className="table-cell font-medium">租借装备</th>
                <th className="table-cell font-medium text-center">装备确认</th>
                <th className="table-cell font-medium text-center">安全协议</th>
                <th className="table-cell font-medium text-center">健康确认</th>
              </tr>
            </thead>
            <tbody>
              {manifest.length === 0 ? (
                <tr>
                  <td colSpan={9} className="table-cell text-center py-16 text-gray-400">
                    暂无人员名单
                  </td>
                </tr>
              ) : (
                manifest.map((m, i) => {
                  const state = checklistState[m.id] || m.checklist;
                  return (
                    <tr key={m.id} className="table-row">
                      <td className="table-cell">
                        <span className="w-7 h-7 inline-flex items-center justify-center bg-oceanBlue/10 text-oceanBlue font-bold text-sm rounded-full">
                          {i + 1}
                        </span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          {getAvatar(m.name, 34)}
                          <p className="font-medium text-deepBlue">{m.name}</p>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span className={`px-2 py-1 rounded-md text-xs font-medium ${levelColors[m.level]}`}>
                          {m.level}
                        </span>
                      </td>
                      <td className="table-cell text-gray-700">{m.emergencyName}</td>
                      <td className="table-cell text-gray-700 font-mono text-sm">{m.emergencyPhone}</td>
                      <td className="table-cell">
                        {m.rental.length === 0 ? (
                          <span className="text-xs text-gray-400">自备</span>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {m.rental.map((r, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-oceanBlue/5 text-oceanBlue text-xs rounded-md"
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="table-cell text-center">
                        <button
                          onClick={() => toggleCheck(m.id, 'equipment')}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                            state.equipment
                              ? 'bg-success text-white shadow-glow'
                              : 'bg-gray-100 text-gray-300 hover:bg-gray-200'
                          }`}
                        >
                          <Camera size={14} />
                        </button>
                      </td>
                      <td className="table-cell text-center">
                        <button
                          onClick={() => toggleCheck(m.id, 'safety')}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                            state.safety
                              ? 'bg-success text-white shadow-glow'
                              : 'bg-gray-100 text-gray-300 hover:bg-gray-200'
                          }`}
                        >
                          <Shield size={14} />
                        </button>
                      </td>
                      <td className="table-cell text-center">
                        <button
                          onClick={() => toggleCheck(m.id, 'health')}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                            state.health
                              ? 'bg-success text-white shadow-glow'
                              : 'bg-gray-100 text-gray-300 hover:bg-gray-200'
                          }`}
                        >
                          <Heart size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="card">
          <h5 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
            <Hash size={18} className="text-oceanBlue" />
            分组统计
          </h5>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-1">
                <Award size={14} className="text-coralOrange" />
                教练带教人数
              </p>
              <div className="space-y-2">
                {instructorStats.map((s) => (
                  <div key={s.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getAvatar(s.name, 26)}
                      <span className="text-sm text-gray-700">{s.name}</span>
                    </div>
                    <span className="text-sm font-bold text-oceanBlue bg-oceanBlue/10 px-2 py-0.5 rounded-md">
                      {s.count}人
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-1">
                <AlertTriangle size={14} className="text-warning" />
                餐饮/住宿需求
              </p>
              <div className="space-y-2 mb-4">
                {foodStats.map((s) => (
                  <div key={s.name} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">🍽️ {s.name}</span>
                    <span className="font-semibold text-gray-800">{s.count}份</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {accStats.map((s) => (
                  <div key={s.name} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">🏨 {s.name}</span>
                    <span className="font-semibold text-gray-800">{s.count}间</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h5 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
            <Camera size={18} className="text-teal-500" />
            装备需求汇总
          </h5>
          <div className="h-48 mb-4">
            {equipmentStats.length > 0 ? (
              <Bar data={equipmentChartData} options={chartOptions} />
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                暂无租借装备需求
              </div>
            )}
          </div>
          <div className="grid grid-cols-4 gap-3 pt-4 border-t border-gray-100">
            {equipmentStats.slice(0, 4).map((s) => (
              <div key={s.name} className="text-center">
                <p className="text-2xl font-bold text-oceanBlue">{s.count}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.name}</p>
              </div>
            ))}
            {equipmentStats.length === 0 && (
              <div className="col-span-4 text-center py-4 text-gray-400 text-sm">暂无数据</div>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h5 className="font-bold text-deepBlue flex items-center gap-2">
            <Shield size={18} className="text-oceanBlue" />
            出发前检查清单
          </h5>
          <div className="text-sm text-gray-500">
            完成进度：
            <span className="font-bold text-oceanBlue ml-1">
              {checklistProgress.done}/{checklistProgress.total}
            </span>
            <span className="text-coralOrange ml-1">({checklistProgress.percent}%)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              key: 'equipment' as const,
              icon: <Camera size={20} />,
              title: '装备检查',
              desc: '全员装备清点确认',
              done: Object.values(checklistState).filter((c) => c.equipment).length,
              total: manifest.length,
              color: 'from-oceanBlue to-blue-400',
              bgColor: 'bg-oceanBlue/10',
              iconColor: 'text-oceanBlue',
            },
            {
              key: 'safety' as const,
              icon: <Shield size={20} />,
              title: '安全协议',
              desc: '签署潜水安全免责声明',
              done: Object.values(checklistState).filter((c) => c.safety).length,
              total: manifest.length,
              color: 'from-coralOrange to-orange-400',
              bgColor: 'bg-coralOrange/10',
              iconColor: 'text-coralOrange',
            },
            {
              key: 'health' as const,
              icon: <Heart size={20} />,
              title: '健康确认',
              desc: '确认身体健康状态良好',
              done: Object.values(checklistState).filter((c) => c.health).length,
              total: manifest.length,
              color: 'from-success to-teal-400',
              bgColor: 'bg-success/10',
              iconColor: 'text-success',
            },
          ].map((item) => {
            const percent = item.total === 0 ? 0 : Math.round((item.done / item.total) * 100);
            const allDone = item.done === item.total && item.total > 0;
            return (
              <div
                key={item.key}
                className={`p-5 rounded-xl border-2 transition-all ${
                  allDone
                    ? 'border-success/30 bg-gradient-to-br from-success/5 to-white shadow-md'
                    : 'border-gray-100 bg-white hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl ${item.bgColor} flex items-center justify-center ${item.iconColor}`}>
                      {item.icon}
                    </div>
                    <div>
                      <h6 className="font-bold text-deepBlue">{item.title}</h6>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  {allDone && (
                    <div className="w-7 h-7 rounded-full bg-success text-white flex items-center justify-center shadow-glow">
                      <Check size={16} />
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-500">完成情况</span>
                    <span className="font-bold text-deepBlue">
                      {item.done}/{item.total} 人 ({percent}%)
                    </span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {!allDone && (
                  <button className="w-full py-2 rounded-lg text-sm font-medium bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors">
                    一键标记全部完成
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Trips() {
  const [activeTab, setActiveTab] = useState<TabType>('list');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');

  const stats = useMemo(() => {
    let ongoing = 0, open = 0, upcoming = 0, completedMonth = 0, totalSignups = 0;
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();

    trips.forEach((trip) => {
      totalSignups += trip.participants.length;
      if (trip.status === '进行中') ongoing++;
      if (trip.status === '报名中' || trip.status === '已满员') open++;

      const start = new Date(trip.startDate);
      const diffDays = Math.ceil((start.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays > 0 && diffDays <= 14) upcoming++;

      if (trip.status === '已完成') {
        const end = new Date(trip.endDate);
        if (end.getMonth() === thisMonth && end.getFullYear() === thisYear) {
          completedMonth++;
        }
      }
    });

    return { ongoing, open, upcoming, completedMonth, totalSignups };
  }, []);

  const tabs: Array<{ key: TabType; label: string; icon: React.ReactNode }> = [
    { key: 'list', label: '行程列表', icon: <MapPin size={16} /> },
    { key: 'registration', label: '报名管理', icon: <Users size={16} /> },
    { key: 'buddy', label: '潜伴搭配', icon: <Link2 size={16} /> },
    { key: 'manifest', label: '出海名单', icon: <FileSpreadsheet size={16} /> },
  ];

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2">行程报名</h1>
          <p className="text-gray-500">管理潜水行程、报名审核、潜伴搭配与出海准备</p>
        </div>
        <button className="btn-secondary flex items-center gap-2 self-start md:self-auto">
          <Plus size={18} />
          发布新行程
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <StatCard
          title="进行中行程"
          value={`${stats.ongoing}个`}
          subtitle="正在开展的潜水活动"
          icon={<Waves size={28} />}
          iconBg="bg-oceanBlue/10"
          iconColor="text-oceanBlue"
          delay="[animation-delay:100ms]"
        />
        <StatCard
          title="招募中行程"
          value={`${stats.open}个`}
          subtitle="开放报名中的行程"
          icon={<Users size={28} />}
          iconBg="bg-success/10"
          iconColor="text-success"
          delay="[animation-delay:200ms]"
        />
        <StatCard
          title="即将开始"
          value={`${stats.upcoming}个`}
          subtitle="14天内即将出发"
          icon={<Calendar size={28} />}
          iconBg="bg-coralOrange/10"
          iconColor="text-coralOrange"
          delay="[animation-delay:300ms]"
        />
        <StatCard
          title="本月已完成"
          value={`${stats.completedMonth}个`}
          subtitle="本月顺利完成的行程"
          icon={<Award size={28} />}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
          delay="[animation-delay:400ms]"
        />
        <StatCard
          title="总报名人数"
          value={`${stats.totalSignups}人`}
          subtitle="所有行程累计报名"
          icon={<Star size={28} />}
          iconBg="bg-warning/10"
          iconColor="text-warning"
          delay="[animation-delay:500ms]"
        />
      </div>

      <div className="card !p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-deepBlue to-oceanBlue text-white shadow-md'
                  : 'text-gray-600 hover:bg-lightBlue hover:text-oceanBlue'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'list' && (
        <TripListTab
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          difficultyFilter={difficultyFilter}
          setDifficultyFilter={setDifficultyFilter}
        />
      )}
      {activeTab === 'registration' && <RegistrationTab />}
      {activeTab === 'buddy' && <BuddyTab />}
      {activeTab === 'manifest' && <ManifestTab />}
    </div>
  );
}
