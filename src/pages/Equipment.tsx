import { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import {
  Package,
  Warehouse,
  ArrowRightLeft,
  Wrench,
  Cylinder,
  AlertTriangle,
  Plus,
  Search,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Calendar,
  User,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Filter,
  Shield,
  AlertCircle,
  TrendingUp,
  FileText,
  X,
  CheckCircle2,
  Star,
  Wrench as WrenchIcon,
  Flame,
  Gauge,
  History,
} from 'lucide-react';
import { equipments, rentalRecords, members, type Equipment as MockEquipment, type EquipmentCategory, type EquipmentStatus, type RentalRecord } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const deepBlue = '#0B2545';
const oceanBlue = '#1D609A';
const coralOrange = '#F46036';
const successGreen = '#22C55E';
const warningAmber = '#F59E0B';
const lightBlue = '#87CEEB';
const teal = '#14B8A6';

type TabType = 'overview' | 'rental' | 'tank' | 'records';

const categoryMap: Record<EquipmentCategory, string> = {
  'BCD': 'BCD',
  '调节器': '调节器',
  '潜水服': '潜水服',
  '面镜': '面镜',
  '脚蹼': '脚蹼',
  '气瓶': '气瓶',
  '潜水电脑表': '潜水电脑表',
  '呼吸管': '呼吸管',
};

const statusColors: Record<EquipmentStatus, string> = {
  '可用': 'bg-success-light text-success-dark',
  '租借中': 'bg-blue-100 text-oceanBlue',
  '维修中': 'bg-warning-light text-warning-dark',
  '已报废': 'bg-error-light text-error-dark',
};

const categoryColors: Record<string, string> = {
  'BCD': 'bg-blue-100 text-oceanBlue',
  '调节器': 'bg-emerald-100 text-emerald-700',
  '潜水服': 'bg-purple-100 text-purple-700',
  '面镜': 'bg-amber-100 text-amber-700',
  '脚蹼': 'bg-cyan-100 text-cyan-700',
  '气瓶': 'bg-orange-100 text-orange-700',
  '潜水电脑表': 'bg-indigo-100 text-indigo-700',
  '呼吸管': 'bg-pink-100 text-pink-700',
};

const categoryIcons: Record<string, React.ReactNode> = {
  'BCD': <Package size={24} />,
  '调节器': <Shield size={24} />,
  '潜水服': <User size={24} />,
  '面镜': <Eye size={24} />,
  '脚蹼': <Flame size={24} />,
  '气瓶': <Cylinder size={24} />,
  '潜水电脑表': <Gauge size={24} />,
  '呼吸管': <TrendingUp size={24} />,
};

const rentalSteps = [
  { key: 'apply', label: '申请', icon: <FileText size={16} /> },
  { key: 'audit', label: '审核', icon: <CheckCircle size={16} /> },
  { key: 'outbound', label: '出库', icon: <Package size={16} /> },
  { key: 'using', label: '使用', icon: <User size={16} /> },
  { key: 'return', label: '归还', icon: <ArrowRightLeft size={16} /> },
  { key: 'check', label: '检查', icon: <CheckCircle2 size={16} /> },
];

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  trend: 'up' | 'down';
  trendValue: string;
  delay: string;
}

function StatCard({ title, value, subtitle, icon, iconBg, iconColor, trend, trendValue, delay }: StatCardProps) {
  return (
    <div className={`card animate-slide-up ${delay}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-deepBlue mb-2">{value}</p>
          <div className="flex items-center gap-2 text-sm">
            <div className={`flex items-center gap-0.5 ${trend === 'up' ? 'text-success-dark' : 'text-error-dark'}`}>
              {trend === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              <span className="font-medium">{trendValue}</span>
            </div>
            <span className="text-gray-400">·</span>
            <span className="text-gray-500">{subtitle}</span>
          </div>
        </div>
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconBg}`}>
          <div className={iconColor}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

function getDaysBetween(date1: string, date2: string): number {
  const d1 = new Date(date1.split(' ')[0]);
  const d2 = new Date(date2.split(' ')[0]);
  return Math.ceil(Math.abs((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)));
}

function getDaysUntil(dateStr: string): number {
  const today = new Date('2026-06-17');
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export default function Equipment() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [categoryFilter, setCategoryFilter] = useState<string>('全部');
  const [statusFilter, setStatusFilter] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTank, setSelectedTank] = useState<MockEquipment | null>(null);
  const [showNewRentalForm, setShowNewRentalForm] = useState(true);

  const categories = ['全部', 'BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶', '潜水电脑表', '呼吸管'];
  const statuses = ['全部', '可用', '租借中', '维修中', '已报废'];

  const stats = useMemo(() => {
    const total = equipments.length;
    const inStock = equipments.filter(e => e.status === '可用').length;
    const rented = equipments.filter(e => e.status === '租借中').length;
    const maintenance = equipments.filter(e => e.status === '维修中').length;
    const tanks = equipments.filter(e => e.category === '气瓶').length;
    const pendingTanks = equipments.filter(e => {
      if (e.category !== '气瓶' || !e.cylinderInfo) return false;
      const daysUntil = getDaysUntil(e.cylinderInfo.nextHydroTestDate);
      return daysUntil <= 90;
    }).length;
    return { total, inStock, rented, maintenance, tanks, pendingTanks };
  }, []);

  const filteredEquipments = useMemo(() => {
    return equipments.filter(e => {
      const matchCategory = categoryFilter === '全部' || e.category === categoryFilter;
      const matchStatus = statusFilter === '全部' || e.status === statusFilter;
      const matchSearch = !searchQuery ||
        e.brand.includes(searchQuery) ||
        e.model.includes(searchQuery) ||
        e.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchStatus && matchSearch;
    });
  }, [categoryFilter, statusFilter, searchQuery]);

  const tankEquipments = useMemo(() => equipments.filter(e => e.category === '气瓶' && e.cylinderInfo), []);
  const activeRentals = useMemo(() => rentalRecords.filter(r => r.status === '进行中' || r.status === '逾期'), []);

  const rentalDurationData = {
    labels: ['1天', '2天', '3天', '4天', '5天', '6天+'],
    datasets: [
      {
        label: '租借次数',
        data: [28, 45, 32, 18, 12, 8],
        backgroundColor: [
          oceanBlue,
          teal,
          lightBlue,
          coralOrange,
          warningAmber,
          '#8B5CF6',
        ],
        borderRadius: 8,
        borderSkipped: false as const,
        barThickness: 40,
      },
    ],
  };

  const rentalDurationOptions = {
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
        ticks: {
          font: { family: "'Noto Sans SC', sans-serif", size: 12 },
          color: deepBlue,
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.1)' },
        ticks: {
          font: { family: "'Noto Sans SC', sans-serif", size: 12 },
          color: '#666',
          stepSize: 10,
        },
      },
    },
  };

  const popularEquipments = [
    { name: 'Scubapro Hydros Pro BCD', count: 86, percent: 75 },
    { name: 'Scubapro MK25/S600 调节器', count: 78, percent: 68 },
    { name: 'Luxfer Aluminum 80 气瓶', count: 72, percent: 63 },
    { name: 'Scubapro Everflex 潜水服', count: 65, percent: 57 },
    { name: 'Tusa M1001 Paragon 面镜', count: 58, percent: 50 },
  ];

  const tankStats = useMemo(() => {
    const testedThisMonth = tankEquipments.filter(e => {
      const d = new Date(e.cylinderInfo!.lastVisualInspectionDate);
      return d.getMonth() === 5 && d.getFullYear() === 2026;
    }).length;
    const pending30 = tankEquipments.filter(e => {
      const days = getDaysUntil(e.cylinderInfo!.nextHydroTestDate);
      return days >= 0 && days <= 30;
    }).length;
    const expired = tankEquipments.filter(e => getDaysUntil(e.cylinderInfo!.nextHydroTestDate) < 0).length;
    return { testedThisMonth, pending30, expired };
  }, [tankEquipments]);

  function getTankTestStatus(nextDate: string): { status: string; color: string } {
    const days = getDaysUntil(nextDate);
    if (days < 0) return { status: '已过期', color: 'bg-error-light text-error-dark' };
    if (days <= 30) return { status: '即将到期', color: 'bg-warning-light text-warning-dark' };
    return { status: '正常', color: 'bg-success-light text-success-dark' };
  }

  const generateInspectionHistory = (tank: MockEquipment) => {
    const history = [];
    const baseDate = new Date(tank.purchaseDate);
    const types = ['水压检测', '外观检查', '水压检测', '外观检查', '水压检测'];
    const results = ['合格', '合格', '合格', '合格', '合格'];
    const inspectors = ['李工', '王工', '张工', '李工', '王工'];

    for (let i = 0; i < 5; i++) {
      const d = new Date(baseDate);
      d.setMonth(d.getMonth() + i * 6);
      history.push({
        date: d.toISOString().split('T')[0],
        type: types[i],
        result: results[i],
        inspector: inspectors[i],
        pressure: i % 2 === 0 ? '207 bar' : '232 bar',
      });
    }
    return history.reverse();
  };

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2">装备库存</h1>
          <p className="text-gray-500">管理俱乐部装备、租借登记与气瓶检测</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-primary flex items-center gap-2 shadow-md">
            <Plus size={18} />
            新增装备
          </button>
          <button className="btn-outline flex items-center gap-2">
            <ArrowRightLeft size={18} />
            租借登记
          </button>
          <button className="btn-outline flex items-center gap-2">
            <CheckCircle2 size={18} />
            归还登记
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="装备总数"
          value={`${stats.total}件`}
          subtitle="环比"
          icon={<Package size={24} />}
          iconBg="bg-blue-50"
          iconColor="text-oceanBlue"
          trend="up"
          trendValue="5.2%"
          delay="[animation-delay:100ms]"
        />
        <StatCard
          title="在库数量"
          value={`${stats.inStock}件`}
          subtitle="可用装备"
          icon={<Warehouse size={24} />}
          iconBg="bg-emerald-50"
          iconColor="text-success-dark"
          trend="up"
          trendValue="3.1%"
          delay="[animation-delay:200ms]"
        />
        <StatCard
          title="借出数量"
          value={`${stats.rented}件`}
          subtitle="正在使用"
          icon={<ArrowRightLeft size={24} />}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
          trend="down"
          trendValue="2.4%"
          delay="[animation-delay:300ms]"
        />
        <StatCard
          title="维修中数量"
          value={`${stats.maintenance}件`}
          subtitle="待处理"
          icon={<Wrench size={24} />}
          iconBg="bg-amber-50"
          iconColor="text-warning-dark"
          trend="down"
          trendValue="1.8%"
          delay="[animation-delay:400ms]"
        />
        <StatCard
          title="气瓶总数"
          value={`${stats.tanks}个`}
          subtitle="含铝合金/钢瓶"
          icon={<Cylinder size={24} />}
          iconBg="bg-orange-50"
          iconColor="text-orange-600"
          trend="up"
          trendValue="2.0%"
          delay="[animation-delay:500ms]"
        />
        <StatCard
          title="待检测气瓶"
          value={`${stats.pendingTanks}个`}
          subtitle="90天内到期"
          icon={<AlertTriangle size={24} />}
          iconBg="bg-rose-50"
          iconColor="text-rose-600"
          trend="down"
          trendValue="4.5%"
          delay="[animation-delay:600ms]"
        />
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="flex border-b border-gray-100">
          {[
            { key: 'overview', label: '装备总览', icon: <Package size={16} /> },
            { key: 'rental', label: '租借归还', icon: <ArrowRightLeft size={16} /> },
            { key: 'tank', label: '气瓶检测', icon: <Cylinder size={16} /> },
            { key: 'records', label: '租借记录', icon: <FileText size={16} /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as TabType)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative ${
                activeTab === tab.key
                  ? 'text-oceanBlue bg-oceanBlue/5'
                  : 'text-gray-500 hover:text-deepBlue hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-oceanBlue to-teal" />
              )}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="flex gap-6">
              <div className="flex-1 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        categoryFilter === cat
                          ? 'bg-gradient-to-r from-oceanBlue to-teal text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-4 md:flex-row md:items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      placeholder="搜索装备品牌、型号或序列号..."
                      className="input-field pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <select
                        className="select-field md:w-40 pl-9"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>状态：{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredEquipments.map((eq) => (
                    <div
                      key={eq.id}
                      className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group bg-white"
                    >
                      <div className="h-36 bg-gradient-to-br from-deepBlue/5 via-oceanBlue/10 to-teal/10 flex items-center justify-center relative">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-md ${categoryColors[eq.category] || 'bg-gray-100 text-gray-600'}`}>
                          {categoryIcons[eq.category] || <Package size={28} />}
                        </div>
                        <div className="absolute top-3 right-3">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[eq.status]}`}>
                            {eq.status}
                          </span>
                        </div>
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-deepBlue line-clamp-1">
                              {eq.brand} {eq.model}
                            </h4>
                            <p className="text-xs text-gray-400 mt-0.5">
                              <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium mr-1 ${categoryColors[eq.category] || 'bg-gray-100 text-gray-600'}`}>
                                {eq.category}
                              </span>
                              {eq.size && <span className="text-gray-400">· {eq.size}</span>}
                              {eq.color && <span className="text-gray-400"> · {eq.color}</span>}
                            </p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 font-mono bg-gray-50 rounded px-2 py-1">
                          SN: {eq.serialNumber}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500 pt-1 border-t border-gray-100">
                          <span className="flex items-center gap-1">
                            <WrenchIcon size={12} />
                            上次维护：
                          </span>
                          <span className="font-medium text-gray-700">
                            {eq.lastMaintenanceDate || '-'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredEquipments.length === 0 && (
                  <div className="py-16 text-center text-gray-400">
                    <Package size={48} className="mx-auto mb-3 text-gray-300" />
                    <div>未找到符合条件的装备</div>
                  </div>
                )}
              </div>

              <div className="w-80 shrink-0 space-y-4">
                <div className="card border-l-4 border-l-error shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-error/10 flex items-center justify-center">
                        <AlertCircle size={16} className="text-error-dark" />
                      </div>
                      <h4 className="font-bold text-deepBlue">低库存预警</h4>
                    </div>
                    <span className="text-xs bg-error/10 text-error-dark rounded-full px-2 py-0.5 font-medium">3项</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: '呼吸管', current: 2, min: 5, unit: '件' },
                      { name: '潜水电脑表', current: 3, min: 8, unit: '台' },
                      { name: '小号脚蹼', current: 1, min: 4, unit: '双' },
                    ].map((item) => (
                      <div key={item.name} className="bg-error/5 rounded-lg p-3">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm font-medium text-deepBlue">{item.name}</span>
                          <span className="text-xs text-error-dark font-bold">
                            {item.current}/{item.min}{item.unit}
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-error rounded-full"
                            style={{ width: `${(item.current / item.min) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card border-l-4 border-l-warning shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                        <Clock size={16} className="text-warning-dark" />
                      </div>
                      <h4 className="font-bold text-deepBlue">即将报废</h4>
                    </div>
                    <span className="text-xs bg-warning/10 text-warning-dark rounded-full px-2 py-0.5 font-medium">4项</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: 'E014 潜水服', days: 15 },
                      { name: 'E019 面镜', days: 32 },
                      { name: 'E027 气瓶', days: 48 },
                      { name: 'E030 呼吸管', days: 65 },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-warning/10 flex items-center justify-center text-warning-dark text-xs font-bold">
                            {item.days <= 30 ? '!' : '~'}
                          </span>
                          <span className="text-sm text-gray-700">{item.name}</span>
                        </div>
                        <span className={`text-xs font-medium ${item.days <= 30 ? 'text-error-dark' : 'text-warning-dark'}`}>
                          {item.days}天后
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card border-l-4 border-l-coralOrange shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-coralOrange/10 flex items-center justify-center">
                        <Shield size={16} className="text-coralOrange" />
                      </div>
                      <h4 className="font-bold text-deepBlue">检测到期</h4>
                    </div>
                    <span className="text-xs bg-coralOrange/10 text-coralOrange rounded-full px-2 py-0.5 font-medium">
                      {tankStats.pending30}气瓶
                    </span>
                  </div>
                  <div className="space-y-2">
                    {tankEquipments.slice(0, 4).map((tank) => {
                      const status = getTankTestStatus(tank.cylinderInfo!.nextHydroTestDate);
                      return (
                        <div key={tank.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                          <div className="flex items-center gap-2">
                            <Cylinder size={14} className="text-oceanBlue" />
                            <span className="text-sm text-gray-700">{tank.model}</span>
                          </div>
                          <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 ${status.color}`}>
                            {status.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rental' && (
            <div className="space-y-6">
              <div className="card bg-gradient-to-r from-deepBlue to-oceanBlue text-white overflow-hidden">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h4 className="text-lg font-bold mb-1">租借流程</h4>
                    <p className="text-sm text-blue-200">装备租借的标准操作流程</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute top-4 left-12 right-12 h-0.5 bg-white/20" />
                  <div className="absolute top-4 left-12 h-0.5 bg-gradient-to-r from-teal to-emerald-400" style={{ width: '50%' }} />
                  <div className="relative grid grid-cols-6 gap-2">
                    {rentalSteps.map((step, idx) => (
                      <div key={step.key} className="flex flex-col items-center">
                        <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-lg ${
                          idx < 3
                            ? 'bg-gradient-to-br from-teal to-emerald-400 text-white'
                            : idx === 3
                            ? 'bg-white text-oceanBlue ring-4 ring-teal/30'
                            : 'bg-white/20 text-white/70'
                        }`}>
                          {idx < 3 ? <CheckCircle size={14} /> : step.icon}
                        </div>
                        <span className={`mt-2 text-xs font-medium ${
                          idx <= 3 ? 'text-white' : 'text-white/60'
                        }`}>{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-deepBlue">进行中的租借</h4>
                      <p className="text-sm text-gray-500">共 {activeRentals.length} 笔租借进行中</p>
                    </div>
                    <span className="text-sm text-oceanBlue font-medium cursor-pointer hover:underline">
                      查看全部
                    </span>
                  </div>
                  <div className="space-y-3">
                    {activeRentals.map((rental) => {
                      const member = members.find(m => m.id === rental.memberId);
                      const days = getDaysBetween(rental.rentDate, rental.expectedReturnDate);
                      return (
                        <div
                          key={rental.id}
                          className={`rounded-xl border-2 p-4 transition-all cursor-pointer hover:shadow-md ${
                            rental.status === '逾期'
                              ? 'border-error/30 bg-error/5'
                              : 'border-gray-200 bg-white hover:border-oceanBlue/30'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${
                                rental.status === '逾期' ? 'bg-error' : 'bg-oceanBlue'
                              }`}>
                                {member?.name.slice(0, 1) || '?'}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-deepBlue">{rental.memberName}</span>
                                  <span className="text-xs text-gray-400">#{rental.id}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-0.5">{rental.equipmentNames.length} 件装备 · {days}天</p>
                              </div>
                            </div>
                            <span className={`text-xs font-medium rounded-full px-2.5 py-1 ${
                              rental.status === '逾期'
                                ? 'bg-error-light text-error-dark'
                                : 'bg-blue-100 text-oceanBlue'
                            }`}>
                              {rental.status}
                            </span>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-2.5 mb-3">
                            <p className="text-xs text-gray-600 line-clamp-2">
                              {rental.equipmentNames.join('、')}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-3 text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar size={12} />
                                {rental.rentDate.split(' ')[0]}
                              </span>
                              <ChevronRight size={12} className="text-gray-300" />
                              <span className="flex items-center gap-1">
                                <Clock size={12} />
                                {rental.expectedReturnDate.split(' ')[0]}
                              </span>
                            </div>
                            <button className="text-oceanBlue font-medium hover:underline">
                              归还登记
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg bg-oceanBlue/10 flex items-center justify-center">
                          <Plus size={18} className="text-oceanBlue" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-deepBlue">新建租借</h4>
                          <p className="text-sm text-gray-500">填写租借信息完成登记</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowNewRentalForm(!showNewRentalForm)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        {showNewRentalForm ? <X size={18} /> : <ChevronRight size={18} />}
                      </button>
                    </div>
                    {showNewRentalForm && (
                      <div className="space-y-4 animate-slide-down">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="input-label">选择会员</label>
                            <select className="select-field w-full">
                              <option value="">请选择会员...</option>
                              {members.slice(0, 8).map(m => (
                                <option key={m.id} value={m.id}>{m.name} - {m.level} ({m.id})</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="input-label">押金金额</label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">¥</span>
                              <input type="number" className="input-field pl-8 w-full" placeholder="1000" defaultValue={1000} />
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="input-label">选择装备（多选）</label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'].map((eq) => (
                              <label key={eq} className="flex items-center gap-2 p-2.5 border border-gray-200 rounded-lg cursor-pointer hover:border-oceanBlue hover:bg-oceanBlue/5 transition-colors">
                                <input type="checkbox" className="accent-oceanBlue" />
                                <span className="text-sm text-gray-700">{eq}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="input-label">租借日期</label>
                            <input type="date" className="input-field w-full" defaultValue="2026-06-17" />
                          </div>
                          <div>
                            <label className="input-label">预计归还日期</label>
                            <input type="date" className="input-field w-full" defaultValue="2026-06-19" />
                          </div>
                        </div>
                        <div>
                          <label className="input-label">备注</label>
                          <textarea className="input-field w-full h-20 resize-none" placeholder="租借用途、特殊要求等..." />
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                          <div className="text-sm">
                            <span className="text-gray-500">预计费用：</span>
                            <span className="text-xl font-bold text-coralOrange ml-1">¥320</span>
                          </div>
                          <button className="btn-primary px-6">
                            <Plus size={16} className="mr-1 inline" />
                            提交租借
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="card border-t-4 border-t-success">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-success/10 flex items-center justify-center">
                        <CheckCircle2 size={18} className="text-success-dark" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-deepBlue">归还登记</h4>
                        <p className="text-sm text-gray-500">完成装备归还与检查</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="input-label">选择租借记录</label>
                        <select className="select-field w-full">
                          <option value="">请选择租借记录...</option>
                          {activeRentals.map(r => (
                            <option key={r.id} value={r.id}>
                              {r.id} - {r.memberName} ({r.rentDate.split(' ')[0]})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="input-label">归还日期</label>
                          <input type="date" className="input-field w-full" defaultValue="2026-06-17" />
                        </div>
                        <div>
                          <label className="input-label">装备状况</label>
                          <select className="select-field w-full">
                            <option value="完好">完好无损</option>
                            <option value="轻微磨损">轻微磨损</option>
                            <option value="需要维修">需要维修</option>
                            <option value="损坏">损坏/丢失</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="input-label">损坏描述</label>
                        <textarea className="input-field w-full h-16 resize-none" placeholder="如有损坏，请详细描述..." />
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h5 className="font-semibold text-deepBlue mb-3 text-sm">费用结算</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">基础租借费</span>
                            <span className="font-medium">¥320.00</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">逾期费用</span>
                            <span className="font-medium">¥0.00</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">损坏赔偿</span>
                            <span className="font-medium">¥0.00</span>
                          </div>
                          <div className="h-px bg-gray-200 my-2" />
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-medium">应收合计</span>
                            <span className="text-xl font-bold text-coralOrange">¥320.00</span>
                          </div>
                          <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-300">
                            <span className="text-gray-600 font-medium">押金退还</span>
                            <span className="text-lg font-bold text-success-dark">- ¥1000.00</span>
                          </div>
                        </div>
                      </div>
                      <button className="btn-primary w-full py-3">
                        <CheckCircle2 size={16} className="mr-1 inline" />
                        确认归还并结算
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tank' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card bg-gradient-to-br from-success/10 to-white border border-success/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">本月已检测</p>
                      <p className="text-3xl font-bold text-success-dark">{tankStats.testedThisMonth}</p>
                      <p className="text-xs text-gray-400 mt-1">个气瓶检测合格</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                      <CheckCircle size={24} className="text-success-dark" />
                    </div>
                  </div>
                </div>
                <div className="card bg-gradient-to-br from-warning/10 to-white border border-warning/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">30天内待检测</p>
                      <p className="text-3xl font-bold text-warning-dark">{tankStats.pending30}</p>
                      <p className="text-xs text-gray-400 mt-1">个气瓶需安排检测</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
                      <Clock size={24} className="text-warning-dark" />
                    </div>
                  </div>
                </div>
                <div className="card bg-gradient-to-br from-error/10 to-white border border-error/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">已过期未检测</p>
                      <p className="text-3xl font-bold text-error-dark">{tankStats.expired}</p>
                      <p className="text-xs text-gray-400 mt-1">个气瓶禁止使用</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-error/20 flex items-center justify-center">
                      <XCircle size={24} className="text-error-dark" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-deepBlue">气瓶列表</h4>
                      <p className="text-sm text-gray-500">共 {tankEquipments.length} 个气瓶</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="btn-outline !py-2 !px-4 text-sm">
                        <History size={14} className="mr-1 inline" />
                        检测记录
                      </button>
                      <button className="btn-primary !py-2 !px-4 text-sm">
                        <Plus size={14} className="mr-1 inline" />
                        新增气瓶
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-gray-100">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gradient-to-r from-deepBlue to-oceanBlue text-white">
                          <th className="text-left px-4 py-3 text-xs font-semibold">编号</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">型号/容量</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">材质</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">工作压力</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">上次水压检测</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">下次检测</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">外观检查</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">状态</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold">操作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tankEquipments.map((tank, idx) => {
                          const info = tank.cylinderInfo!;
                          const testStatus = getTankTestStatus(info.nextHydroTestDate);
                          return (
                            <tr
                              key={tank.id}
                              className={`border-t border-gray-100 hover:bg-lightBlue/40 transition-colors cursor-pointer ${
                                selectedTank?.id === tank.id ? 'bg-oceanBlue/10' : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                              }`}
                              onClick={() => setSelectedTank(tank)}
                            >
                              <td className="px-4 py-3">
                                <span className="font-mono text-sm text-oceanBlue font-semibold">{tank.serialNumber}</span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="font-semibold text-deepBlue text-sm">{tank.brand} {tank.model}</div>
                                <div className="text-xs text-gray-500">{info.volume}L</div>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${
                                  info.material === '铝合金' ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                  {info.material}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1 text-sm text-gray-700">
                                  <Gauge size={14} className="text-oceanBlue" />
                                  {info.workingPressure} bar
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">{info.lastHydroTestDate}</td>
                              <td className="px-4 py-3">
                                <div className="text-sm text-gray-700">{info.nextHydroTestDate}</div>
                                <div className={`text-xs mt-0.5 ${
                                  getDaysUntil(info.nextHydroTestDate) < 0
                                    ? 'text-error-dark'
                                    : getDaysUntil(info.nextHydroTestDate) <= 30
                                    ? 'text-warning-dark'
                                    : 'text-gray-400'
                                }`}>
                                  {getDaysUntil(info.nextHydroTestDate) < 0
                                    ? `已过期 ${Math.abs(getDaysUntil(info.nextHydroTestDate))} 天`
                                    : `${getDaysUntil(info.nextHydroTestDate)} 天后`}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">{info.lastVisualInspectionDate}</td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${testStatus.color}`}>
                                  {testStatus.status}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  className="text-oceanBlue text-xs font-medium hover:underline"
                                  onClick={(e) => { e.stopPropagation(); setSelectedTank(tank); }}
                                >
                                  查看详情
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="card max-h-[600px] overflow-y-auto">
                  <div className="flex items-center justify-between mb-4 sticky top-0 bg-white pb-2 z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center">
                        <History size={18} className="text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-deepBlue">检测历史</h4>
                        <p className="text-xs text-gray-500">
                          {selectedTank ? selectedTank.model : '点击气瓶查看'}
                        </p>
                      </div>
                    </div>
                  </div>
                  {selectedTank ? (
                    <div className="relative ml-2">
                      <div className="absolute left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-oceanBlue via-teal to-coralOrange" />
                      <div className="space-y-5">
                        {generateInspectionHistory(selectedTank).map((item, idx) => (
                          <div key={idx} className="relative flex gap-4 pl-2">
                            <div className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ${
                              idx === 0
                                ? 'bg-gradient-to-br from-coralOrange to-rose-500 ring-4 ring-coralOrange/20'
                                : 'bg-oceanBlue'
                            }`}>
                              {idx === 0 ? <Star size={12} fill="currentColor" /> : <CheckCircle size={12} />}
                            </div>
                            <div className="flex-1 pb-2">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold ${
                                  item.type === '水压检测' ? 'bg-blue-100 text-oceanBlue' : 'bg-emerald-100 text-emerald-700'
                                }`}>
                                  {item.type}
                                </span>
                                <span className="text-xs text-gray-500 flex items-center gap-1">
                                  <Calendar size={11} />
                                  {item.date}
                                </span>
                                {idx === 0 && (
                                  <span className="text-xs bg-coralOrange/10 text-coralOrange rounded-full px-2 py-0.5 font-medium">
                                    最新
                                  </span>
                                )}
                              </div>
                              <div className="text-sm text-gray-600 space-y-0.5">
                                <div className="flex items-center gap-1">
                                  <span className="text-gray-400">结果：</span>
                                  <span className="text-success-dark font-medium">{item.result}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-gray-400">检测压力：</span>
                                  <span className="font-mono">{item.pressure}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <User size={12} className="text-gray-400" />
                                  <span className="text-gray-400">检测员：</span>
                                  <span>{item.inspector}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="py-16 text-center text-gray-400">
                      <Cylinder size={48} className="mx-auto mb-3 text-gray-300" />
                      <div className="text-sm">请从左侧选择气瓶</div>
                      <div className="text-xs mt-1">查看详细的检测历史记录</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'records' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h5 className="font-bold text-deepBlue">本月租借次数</h5>
                      <p className="text-xs text-gray-500">2026年6月统计</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-oceanBlue/10 flex items-center justify-center">
                      <TrendingUp size={20} className="text-oceanBlue" />
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-deepBlue">143</span>
                    <div className="flex items-center gap-1 text-success-dark text-sm mb-1.5">
                      <ArrowUp size={14} />
                      <span className="font-semibold">18.2%</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">较上月增加 22 次租借</p>
                </div>

                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h5 className="font-bold text-deepBlue">租借收入</h5>
                      <p className="text-xs text-gray-500">本月累计</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-coralOrange/10 flex items-center justify-center">
                      <Star size={20} className="text-coralOrange" />
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="text-sm text-coralOrange mb-2">¥</span>
                    <span className="text-4xl font-bold text-deepBlue">52,680</span>
                  </div>
                  <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-oceanBlue to-teal rounded-full" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">月度目标完成度 75%</p>
                </div>

                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h5 className="font-bold text-deepBlue">平均租借时长</h5>
                      <p className="text-xs text-gray-500">近30天数据</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center">
                      <Clock size={20} className="text-teal" />
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-deepBlue">2.4</span>
                    <span className="text-sm text-gray-500 mb-2">天/次</span>
                  </div>
                  <div className="mt-3 flex items-center gap-4 text-xs">
                    <div>
                      <span className="text-gray-400">最短：</span>
                      <span className="font-semibold text-gray-700">1天</span>
                    </div>
                    <div>
                      <span className="text-gray-400">最长：</span>
                      <span className="font-semibold text-gray-700">7天</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-deepBlue">租借时长分布</h4>
                      <p className="text-sm text-gray-500">各时长区间的租借次数统计</p>
                    </div>
                    <select className="select-field md:w-32 !py-2 text-sm">
                      <option>本月</option>
                      <option>本季度</option>
                      <option>本年</option>
                    </select>
                  </div>
                  <div className="h-64">
                    <Bar data={rentalDurationData} options={rentalDurationOptions} />
                  </div>
                </div>

                <div className="lg:col-span-2 card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-deepBlue">热门装备 TOP5</h4>
                      <p className="text-sm text-gray-500">本月租借次数排行</p>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-coralOrange/10 flex items-center justify-center">
                      <Star size={18} className="text-coralOrange" fill="currentColor" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {popularEquipments.map((item, idx) => (
                      <div key={item.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white' :
                              idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                              idx === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {idx + 1}
                            </span>
                            <span className="text-sm font-medium text-deepBlue line-clamp-1">{item.name}</span>
                          </div>
                          <span className="text-sm font-semibold text-oceanBlue">{item.count}次</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden ml-8">
                          <div
                            className={`h-full rounded-full transition-all ${
                              idx === 0 ? 'bg-gradient-to-r from-coralOrange to-amber-400' :
                              idx === 1 ? 'bg-gradient-to-r from-oceanBlue to-sky-400' :
                              idx === 2 ? 'bg-gradient-to-r from-teal to-emerald-400' :
                              'bg-gradient-to-r from-purple-400 to-pink-400'
                            }`}
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-deepBlue">租借历史</h4>
                    <p className="text-sm text-gray-500">共 {rentalRecords.length} 条租借记录</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="text"
                        placeholder="搜索会员、装备..."
                        className="input-field pl-9 md:w-56 !py-2 text-sm"
                      />
                    </div>
                    <select className="select-field md:w-36 !py-2 text-sm">
                      <option>全部状态</option>
                      <option>已归还</option>
                      <option>进行中</option>
                      <option>逾期</option>
                    </select>
                  </div>
                </div>
                <div className="overflow-x-auto rounded-xl border border-gray-100">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-lightBlue/70">
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">租借编号</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">租借人</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">装备</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">租借日期</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">归还日期</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">天数</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">费用</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">押金</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">状态</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-deepBlue">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rentalRecords.map((rental, idx) => {
                        const days = getDaysBetween(rental.rentDate, rental.actualReturnDate || rental.expectedReturnDate);
                        return (
                          <tr key={rental.id} className={`border-t border-gray-100 hover:bg-oceanBlue/5 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                            <td className="px-4 py-3">
                              <span className="font-mono text-sm text-oceanBlue font-semibold">{rental.id}</span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-oceanBlue text-white flex items-center justify-center text-xs font-bold">
                                  {rental.memberName.slice(0, 1)}
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-deepBlue">{rental.memberName}</div>
                                  <div className="text-xs text-gray-400">{rental.memberId}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-xs text-gray-600 max-w-48 truncate" title={rental.equipmentNames.join('、')}>
                                {rental.equipmentNames.slice(0, 2).join('、')}{rental.equipmentNames.length > 2 ? ` +${rental.equipmentNames.length - 2}件` : ''}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">{rental.rentDate.split(' ')[0]}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {rental.actualReturnDate ? rental.actualReturnDate.split(' ')[0] : <span className="text-warning-dark">预计 {rental.expectedReturnDate.split(' ')[0]}</span>}
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm font-semibold text-oceanBlue">{days}</span>
                              <span className="text-xs text-gray-400 ml-0.5">天</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-sm font-bold text-coralOrange">¥{rental.totalFee}</span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-xs">
                                <span className="text-gray-600">¥{rental.deposit}</span>
                                <div className={`text-[10px] ${rental.depositRefunded ? 'text-success-dark' : 'text-warning-dark'}`}>
                                  {rental.depositRefunded ? '✓ 已退还' : '○ 未退还'}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                rental.status === '已归还' ? 'bg-success-light text-success-dark' :
                                rental.status === '进行中' ? 'bg-blue-100 text-oceanBlue' :
                                'bg-error-light text-error-dark'
                              }`}>
                                {rental.status === '已归还' && <CheckCircle size={10} className="mr-1" />}
                                {rental.status === '逾期' && <AlertTriangle size={10} className="mr-1" />}
                                {rental.status}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1">
                                <button className="text-oceanBlue text-xs font-medium hover:underline flex items-center gap-0.5">
                                  <Eye size={12} />
                                  详情
                                </button>
                                <ChevronRight size={12} className="text-gray-300" />
                                <button className="text-gray-500 text-xs font-medium hover:underline flex items-center gap-0.5">
                                  <FileText size={12} />
                                  票据
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">
                    显示 <span className="font-semibold text-deepBlue">1-{rentalRecords.length}</span> 条，共 <span className="font-semibold text-deepBlue">{rentalRecords.length}</span> 条记录
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:border-oceanBlue hover:text-oceanBlue transition-colors">
                      ‹
                    </button>
                    {[1, 2, 3].map((page) => (
                      <button
                        key={page}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                          page === 1
                            ? 'bg-gradient-to-r from-oceanBlue to-teal text-white shadow-sm'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <span className="text-gray-400 text-sm">...</span>
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-sm text-gray-600 hover:bg-gray-100">
                      8
                    </button>
                    <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:border-oceanBlue hover:text-oceanBlue transition-colors">
                      ›
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
