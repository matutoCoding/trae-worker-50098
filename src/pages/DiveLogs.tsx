import { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import {
  Plus,
  Search,
  MapPin,
  Waves,
  Thermometer,
  Eye,
  Gauge,
  Users,
  Calendar,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Filter,
  X,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Send,
  TrendingUp,
  Award,
  Fish,
  Navigation,
  Flame,
  Star,
  Info,
  AlertCircle,
  Sparkles,
  Compass,
  Droplets,
} from 'lucide-react';
import {
  diveSites,
  diveLogs,
  members,
  type DiveSite,
  type DiveLog,
} from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale
);

const deepBlue = '#0B2545';
const oceanBlue = '#1D609A';
const coralOrange = '#F46036';
const teal = '#14B8A6';
const lightBlue = '#87CEEB';
const successGreen = '#22C55E';
const warningAmber = '#F59E0B';
const errorRed = '#EF4444';

const marineEmojis = ['🐢', '🦈', '🐠', '🐟', '🦑', '🐙', '🦀', '🐡', '🪸', '🪼', '🐳', '🦭', '🐚', '🌊', '⚓'];

const difficultyColors: Record<string, string> = {
  '初级': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  '中级': 'bg-sky-100 text-sky-700 border-sky-200',
  '高级': 'bg-amber-100 text-amber-700 border-amber-200',
  '专家级': 'bg-rose-100 text-rose-700 border-rose-200',
};

const getMarineEmoji = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return marineEmojis[Math.abs(hash) % marineEmojis.length];
};

const generateDepthProfile = (maxDepth: number, bottomTime: number) => {
  const points = 20;
  const labels: string[] = [];
  const data: number[] = [];
  const totalTime = bottomTime + 10;
  for (let i = 0; i <= points; i++) {
    const t = (i / points) * totalTime;
    labels.push(`${t.toFixed(0)}分`);
    let depth: number;
    if (t < 2) depth = (maxDepth / 2) * t;
    else if (t < 2.5) depth = maxDepth * (0.9 + 0.1 * Math.sin(t * 6));
    else if (t < totalTime - 6) depth = maxDepth * (0.85 + 0.15 * Math.sin(t * 2));
    else {
      const ascendT = t - (totalTime - 6);
      depth = Math.max(0, maxDepth - (maxDepth / 5) * ascendT);
      if (ascendT > 2 && ascendT < 3.5) depth = 5;
    }
    data.push(Number(depth.toFixed(1)));
  }
  return { labels, data };
};

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
  delay?: string;
}

function StatCard({ title, value, subtitle, icon, gradient, delay = '' }: StatCardProps) {
  return (
    <div className={`card !p-0 overflow-hidden animate-slide-up ${delay}`}>
      <div className={`${gradient} p-5 text-white`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-white/80 text-sm font-medium mb-1">{title}</p>
            <p className="text-3xl font-bold mb-2">{value}</p>
            <div className="flex items-center gap-1 text-sm text-white/70">
              {icon}
              <span>{subtitle}</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DiveLogs() {
  const [activeTab, setActiveTab] = useState<'sites' | 'logs' | 'review' | 'stats'>('logs');

  const totalDives = diveLogs.length;
  const totalHours = (diveLogs.reduce((sum, l) => sum + l.bottomTime, 0) / 60).toFixed(1);
  const maxDepth = Math.max(...diveLogs.map((l) => l.maxDepth)).toFixed(1);
  const monthDives = diveLogs.filter((l) => l.date.startsWith('2026-06')).length;
  const uniqueBuddies = new Set(diveLogs.map((l) => l.buddyName).filter(Boolean)).size;
  const uniqueSites = new Set(diveLogs.map((l) => l.diveSiteId)).size;

  const tabs = [
    { key: 'sites', label: '潜水点管理', icon: <MapPin size={18} /> },
    { key: 'logs', label: '日志登记', icon: <FileText size={18} /> },
    { key: 'review', label: '日志审核', icon: <CheckCircle size={18} /> },
    { key: 'stats', label: '数据统计', icon: <TrendingUp size={18} /> },
  ];

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2 flex items-center gap-3">
            潜水日志
            <span className="text-3xl animate-float">🐠</span>
          </h1>
          <p className="text-gray-500">记录每一次下潜，探索蓝色星球的奥秘 🌊</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-primary !px-5 !py-2.5 text-sm flex items-center gap-2 shadow-glow">
            <Plus size={18} />
            新增日志
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard
          title="总潜次"
          value={`${totalDives}`}
          subtitle="累计记录"
          icon={<Gauge size={20} />}
          gradient="bg-gradient-to-br from-deepBlue to-oceanBlue"
          delay="[animation-delay:100ms]"
        />
        <StatCard
          title="累计时长"
          value={`${totalHours}h`}
          subtitle="小时"
          icon={<Clock size={20} />}
          gradient="bg-gradient-to-br from-oceanBlue to-sky-500"
          delay="[animation-delay:150ms]"
        />
        <StatCard
          title="最大深度"
          value={`${maxDepth}m`}
          subtitle="个人纪录"
          icon={<Droplets size={20} />}
          gradient="bg-gradient-to-br from-blue-600 to-indigo-600"
          delay="[animation-delay:200ms]"
        />
        <StatCard
          title="本月潜水"
          value={`${monthDives}`}
          subtitle="6月潜次"
          icon={<Calendar size={20} />}
          gradient="bg-gradient-to-br from-teal-600 to-emerald-600"
          delay="[animation-delay:250ms]"
        />
        <StatCard
          title="潜伴数量"
          value={`${uniqueBuddies}`}
          subtitle="位搭档"
          icon={<Users size={20} />}
          gradient="bg-gradient-to-br from-amber-500 to-coralOrange"
          delay="[animation-delay:300ms]"
        />
        <StatCard
          title="去过潜点"
          value={`${uniqueSites}`}
          subtitle="个目的地"
          icon={<Compass size={20} />}
          gradient="bg-gradient-to-br from-purple-600 to-rose-600"
          delay="[animation-delay:350ms]"
        />
      </div>

      <div className="card !p-2">
        <div className="flex gap-1 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-deepBlue to-oceanBlue text-white shadow-md'
                  : 'text-gray-600 hover:bg-lightBlue/60 hover:text-oceanBlue'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'sites' && <DiveSitesTab />}
      {activeTab === 'logs' && <DiveLogsTab />}
      {activeTab === 'review' && <DiveReviewTab />}
      {activeTab === 'stats' && <DiveStatsTab />}
    </div>
  );
}

function DiveSitesTab() {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('全部');
  const [selectedSite, setSelectedSite] = useState<DiveSite | null>(diveSites[0] || null);

  const filteredSites = useMemo(() => {
    return diveSites.filter((s) => {
      const matchSearch =
        s.name.includes(search) ||
        s.location.includes(search) ||
        s.marineLife.some((m) => m.includes(search));
      const matchDiff = difficultyFilter === '全部' || s.difficulty === difficultyFilter;
      return matchSearch && matchDiff;
    });
  }, [search, difficultyFilter]);

  const difficulties = ['全部', '初级', '中级', '高级', '专家级'];

  return (
    <div className="space-y-5 animate-slide-up [animation-delay:100ms]">
      <div className="card">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="搜索潜点名称、位置、海洋生物..."
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-500" />
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setDifficultyFilter(d)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  difficultyFilter === d
                    ? 'bg-oceanBlue text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 space-y-3 max-h-[720px] overflow-y-auto scrollbar-thin pr-1">
          {filteredSites.length === 0 ? (
            <div className="card text-center py-16 text-gray-400">
              <Compass size={48} className="mx-auto mb-3 opacity-50" />
              <div>未找到符合条件的潜点</div>
            </div>
          ) : (
            filteredSites.map((site, idx) => (
              <div
                key={site.id}
                onClick={() => setSelectedSite(site)}
                className={`card cursor-pointer transition-all animate-slide-up ${
                  selectedSite?.id === site.id
                    ? 'ring-2 ring-oceanBlue shadow-lg !bg-gradient-to-br !from-oceanBlue/5 !to-deepBlue/5'
                    : 'hover:-translate-y-0.5 hover:shadow-lg'
                }`}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">{getMarineEmoji(site.name)}</span>
                      <h5 className="font-bold text-deepBlue truncate">{site.name}</h5>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <MapPin size={12} className="shrink-0" />
                      <span className="truncate">{site.location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 text-oceanBlue font-medium">
                        <Gauge size={12} />
                        {site.maxDepth}m
                      </span>
                      <span className="text-gray-300">·</span>
                      <span className="inline-flex items-center gap-1 text-sky-600">
                        <Eye size={12} />
                        {(site.visibilityMin + site.visibilityMax) / 2}m
                      </span>
                      <span className="text-gray-300">·</span>
                      <span className="inline-flex items-center gap-1 text-amber-600">
                        <Thermometer size={12} />
                        {(site.waterTempMin + site.waterTempMax) / 2}°C
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium ${
                      difficultyColors[site.difficulty]
                    }`}
                  >
                    {site.difficulty}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-3">
          {selectedSite ? (
            <div className="card h-full animate-fade-in">
              <div className="relative h-48 rounded-xl overflow-hidden mb-5 bg-gradient-ocean">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl animate-waves">{getMarineEmoji(selectedSite.name)}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-deepBlue/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="text-2xl font-bold mb-1 drop-shadow">{selectedSite.name}</h3>
                  <div className="flex items-center gap-2 text-blue-100 text-sm">
                    <MapPin size={14} />
                    {selectedSite.location}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`inline-flex items-center rounded-lg border-0 px-3 py-1.5 text-sm font-bold shadow-md ${
                      difficultyColors[selectedSite.difficulty]
                    }`}
                  >
                    {selectedSite.difficulty}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                {[
                  { label: '坐标', value: `${selectedSite.latitude.toFixed(4)}, ${selectedSite.longitude.toFixed(4)}`, icon: <Navigation size={14} />, color: 'text-oceanBlue' },
                  { label: '最大深度', value: `${selectedSite.maxDepth}m`, icon: <Gauge size={14} />, color: 'text-blue-600' },
                  { label: '平均能见度', value: `${(selectedSite.visibilityMin + selectedSite.visibilityMax) / 2}m`, icon: <Eye size={14} />, color: 'text-sky-600' },
                  { label: '平均水温', value: `${(selectedSite.waterTempMin + selectedSite.waterTempMax) / 2}°C`, icon: <Thermometer size={14} />, color: 'text-amber-600' },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl bg-lightBlue/50 p-3">
                    <div className={`flex items-center gap-1 text-xs mb-1 ${item.color}`}>
                      {item.icon}
                      {item.label}
                    </div>
                    <div className="font-bold text-deepBlue text-sm">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="flex items-center gap-2 font-bold text-deepBlue mb-2">
                    <Info size={16} className="text-oceanBlue" />
                    详细描述
                  </h5>
                  <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">
                    {selectedSite.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-100">
                    <h5 className="flex items-center gap-2 font-bold text-emerald-800 mb-2.5">
                      <Sparkles size={16} />
                      亮点特色
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSite.highlights.map((h, i) => (
                        <span key={i} className="inline-block px-2.5 py-1 rounded-md bg-white text-emerald-700 text-xs font-medium shadow-sm">
                          ✨ {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-sky-50 p-4 border border-sky-100">
                    <h5 className="flex items-center gap-2 font-bold text-sky-800 mb-2.5">
                      <Fish size={16} />
                      常见海洋生物
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSite.marineLife.map((m, i) => (
                        <span key={i} className="inline-block px-2.5 py-1 rounded-md bg-white text-sky-700 text-xs font-medium shadow-sm">
                          {getMarineEmoji(m)} {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-amber-50 p-4 border border-amber-100">
                    <h5 className="flex items-center gap-2 font-bold text-amber-800 mb-2.5">
                      <Calendar size={16} />
                      推荐季节
                    </h5>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">🌴</span>
                      <div>
                        <div className="font-bold text-amber-700 text-lg">{selectedSite.bestSeason}</div>
                        <div className="text-xs text-amber-600">此时水温适宜，能见度最佳</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-rose-50 p-4 border border-rose-100">
                    <h5 className="flex items-center gap-2 font-bold text-rose-800 mb-2.5">
                      <AlertCircle size={16} />
                      危险提示
                    </h5>
                    <ul className="space-y-1">
                      {selectedSite.hazards.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-rose-700">
                          <AlertTriangle size={12} className="mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card h-full flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Compass size={64} className="mx-auto mb-3 opacity-30" />
                <div>请从左侧选择潜点查看详情</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-coralOrange to-amber-500 text-white shadow-xl shadow-coralOrange/30 flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-30">
        <Plus size={28} />
      </button>
    </div>
  );
}

function DiveLogsTab() {
  const [memberFilter, setMemberFilter] = useState('全部');
  const [siteFilter, setSiteFilter] = useState('全部');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  const reviewStatusMap = useMemo(() => {
    const map: Record<string, '已审核' | '待审核'> = {};
    diveLogs.forEach((l, i) => {
      map[l.id] = i < diveLogs.length - 5 ? '已审核' : '待审核';
    });
    return map;
  }, []);

  const filteredLogs = useMemo(() => {
    return [...diveLogs].reverse().filter((l) => {
      const matchMember = memberFilter === '全部' || l.memberId === memberFilter;
      const matchSite = siteFilter === '全部' || l.diveSiteId === siteFilter;
      const matchDateFrom = !dateFrom || l.date >= dateFrom;
      const matchDateTo = !dateTo || l.date <= dateTo;
      const matchStatus = statusFilter === '全部' || reviewStatusMap[l.id] === statusFilter;
      return matchMember && matchSite && matchDateFrom && matchDateTo && matchStatus;
    });
  }, [memberFilter, siteFilter, dateFrom, dateTo, statusFilter, reviewStatusMap]);

  const getSiteById = (id: string) => diveSites.find((s) => s.id === id);
  const getMemberById = (id: string) => members.find((m) => m.id === id);

  return (
    <div className="space-y-5 animate-slide-up [animation-delay:100ms]">
      <div className="card">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div>
            <label className="input-label">会员选择</label>
            <select className="select-field" value={memberFilter} onChange={(e) => setMemberFilter(e.target.value)}>
              <option value="全部">全部会员</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="input-label">起始日期</label>
            <input type="date" className="input-field" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          </div>
          <div>
            <label className="input-label">结束日期</label>
            <input type="date" className="input-field" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
          </div>
          <div>
            <label className="input-label">潜点筛选</label>
            <select className="select-field" value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)}>
              <option value="全部">全部潜点</option>
              {diveSites.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="input-label">审核状态</label>
            <select className="select-field" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="全部">全部状态</option>
              <option value="已审核">已审核</option>
              <option value="待审核">待审核</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => { setMemberFilter('全部'); setSiteFilter('全部'); setDateFrom(''); setDateTo(''); setStatusFilter('全部'); }}
              className="btn-outline !py-2.5 w-full text-sm"
            >
              <X size={16} className="inline mr-1" />
              重置
            </button>
          </div>
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <div className="card text-center py-20 text-gray-400">
          <FileText size={48} className="mx-auto mb-3 opacity-50" />
          <div>未找到符合条件的潜水日志</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredLogs.map((log, idx) => {
            const site = getSiteById(log.diveSiteId);
            const member = getMemberById(log.memberId);
            const status = reviewStatusMap[log.id];
            const isExpanded = expandedLog === log.id;
            const profile = generateDepthProfile(log.maxDepth, log.bottomTime);

            const depthData = {
              labels: profile.labels,
              datasets: [
                {
                  label: '深度(m)',
                  data: profile.data,
                  borderColor: oceanBlue,
                  backgroundColor: (context: any) => {
                    const chart = context.chart;
                    const { ctx, chartArea } = chart;
                    if (!chartArea) return 'rgba(29, 96, 154, 0.25)';
                    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                    gradient.addColorStop(0, 'rgba(244, 96, 54, 0.5)');
                    gradient.addColorStop(0.5, 'rgba(29, 96, 154, 0.3)');
                    gradient.addColorStop(1, 'rgba(11, 37, 69, 0.1)');
                    return gradient;
                  },
                  borderWidth: 2.5,
                  tension: 0.4,
                  fill: true,
                  pointBackgroundColor: oceanBlue,
                  pointBorderColor: '#fff',
                  pointBorderWidth: 2,
                  pointRadius: 0,
                  pointHoverRadius: 5,
                },
              ],
            };

            const depthOptions = {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: deepBlue,
                  titleFont: { family: "'Noto Sans SC', sans-serif", size: 12 },
                  bodyFont: { family: "'Noto Sans SC', sans-serif", size: 12 },
                  padding: 10,
                  cornerRadius: 8,
                  callbacks: {
                    label: (ctx: { parsed: { y: number } }) => `深度: ${ctx.parsed.y}m`,
                  },
                },
              },
              scales: {
                x: {
                  grid: { display: false },
                  ticks: { font: { size: 9 }, color: '#999', maxTicksLimit: 6, maxRotation: 0 },
                },
                y: {
                  reverse: true,
                  beginAtZero: true,
                  grid: { color: 'rgba(29, 96, 154, 0.08)' },
                  ticks: { font: { size: 10 }, color: '#666', callback: (v: number | string) => `${v}m` },
                },
              },
            };

            const pressurePercent = (log.endPressure / log.startPressure) * 100;

            return (
              <div
                key={log.id}
                className="card animate-slide-up overflow-hidden"
                style={{ animationDelay: `${idx * 40}ms` }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-deepBlue to-oceanBlue flex items-center justify-center text-white shadow-md shrink-0">
                      <span className="font-bold text-lg">#{log.diveNumber}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h5 className="font-bold text-deepBlue">{log.diveSiteName}</h5>
                        <span className="text-lg">{site ? getMarineEmoji(site.name) : '🌊'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} />
                          {log.date}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="inline-flex items-center gap-1 text-oceanBlue font-medium">
                          {log.entryType}
                        </span>
                        <span className="text-gray-300">|</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} />
                          {log.entryTime}-{log.exitTime}
                        </span>
                        {site && (
                          <>
                            <span className="text-gray-300">|</span>
                            <span className="inline-flex items-center gap-1 text-sky-600">
                              <MapPin size={12} />
                              地图
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                      status === '已审核' ? 'bg-success-light text-success-dark' : 'bg-warning-light text-warning-dark'
                    }`}
                  >
                    {status === '已审核' ? <CheckCircle size={12} className="mr-1" /> : <Clock size={12} className="mr-1" />}
                    {status}
                  </span>
                </div>

                <div className="bg-gradient-to-br from-lightBlue/50 to-sky-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h6 className="text-xs font-bold text-oceanBlue flex items-center gap-1">
                      <Waves size={14} />
                      深度剖面曲线
                    </h6>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1 text-coralOrange font-medium">
                        <Gauge size={12} />
                        最大 {log.maxDepth}m
                      </span>
                      <span className="flex items-center gap-1 text-oceanBlue">
                        平均 {log.avgDepth}m
                      </span>
                    </div>
                  </div>
                  <div className="h-32">
                    <Line data={depthData} options={depthOptions} />
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[
                    { label: '最大深度', value: `${log.maxDepth}m`, color: 'text-coralOrange', bg: 'bg-orange-50' },
                    { label: '平均深度', value: `${log.avgDepth}m`, color: 'text-oceanBlue', bg: 'bg-blue-50' },
                    { label: '水底时长', value: `${log.bottomTime}分`, color: 'text-teal-600', bg: 'bg-teal-50' },
                    { label: '总时长', value: `${parseInt(log.exitTime.split(':')[0])*60+parseInt(log.exitTime.split(':')[1]) - parseInt(log.entryTime.split(':')[0])*60 - parseInt(log.entryTime.split(':')[1])}分`, color: 'text-purple-600', bg: 'bg-purple-50' },
                  ].map((s, i) => (
                    <div key={i} className={`rounded-xl ${s.bg} p-2.5 text-center`}>
                      <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-2 mb-4">
                  {[
                    { label: '水温', value: `${log.waterTemp}°C`, icon: '🌡️' },
                    { label: '气温', value: `${log.airTemp}°C`, icon: '☀️' },
                    { label: '能见度', value: `${log.visibility}m`, icon: '👁️' },
                    { label: '配重', value: `${log.weights}kg`, icon: '⚖️' },
                  ].map((s, i) => (
                    <div key={i} className="rounded-xl border border-gray-100 bg-gray-50 p-2.5 text-center">
                      <div className="text-xl mb-0.5">{s.icon}</div>
                      <div className="font-bold text-deepBlue text-sm">{s.value}</div>
                      <div className="text-[10px] text-gray-500">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-gradient-to-r from-deepBlue/5 via-oceanBlue/10 to-teal/10 p-4 mb-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <h6 className="text-xs font-bold text-deepBlue flex items-center gap-1.5">
                      <span className="text-base">🔵</span>
                      气瓶压力变化
                    </h6>
                    <div className="text-xs text-gray-600 font-medium">
                      <span className="text-oceanBlue font-bold">{log.startPressure}</span>
                      <ArrowRight size={12} className="inline mx-1.5 text-gray-400" />
                      <span className="text-coralOrange font-bold">{log.endPressure}</span>
                      <span className="ml-1 text-gray-500">bar</span>
                    </div>
                  </div>
                  <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-coralOrange via-amber-400 to-oceanBlue rounded-full transition-all duration-700"
                      style={{ width: `${pressurePercent}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-deepBlue drop-shadow">
                      使用气体 {log.gasUsed} bar ({log.suitThickness})
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Users size={14} className="text-oceanBlue shrink-0" />
                    <span className="text-gray-500">潜水员：</span>
                    <span className="font-medium text-deepBlue">{member?.name || log.memberName}</span>
                    {log.buddyName && (
                      <>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500">潜伴：</span>
                        <span className="font-medium text-oceanBlue">{log.buddyName}</span>
                        {log.buddyLevel && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-oceanBlue/10 text-oceanBlue font-medium">
                            {log.buddyLevel}
                          </span>
                        )}
                      </>
                    )}
                    {log.guideName && (
                      <>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500">潜导：</span>
                        <span className="font-medium text-emerald-700">{log.guideName}</span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {log.marineLifeSeen.map((m, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-sky-100 to-teal-100 text-sky-800 text-xs font-medium border border-sky-200/50"
                      >
                        {getMarineEmoji(m)} {m}
                      </span>
                    ))}
                  </div>
                </div>

                {log.photos && log.photos.length > 0 && (
                  <div className="grid grid-cols-4 gap-1.5 mb-4">
                    {log.photos.slice(0, 4).map((_, i) => (
                      <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-oceanBlue/30 to-teal/30 flex items-center justify-center text-2xl overflow-hidden">
                        {['🐠', '🐢', '🪸', '🦈'][i % 4]}
                      </div>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => setExpandedLog(isExpanded ? null : log.id)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-lightBlue/70 to-sky-100 text-oceanBlue font-bold text-sm hover:from-lightBlue hover:to-sky-200 transition-all"
                >
                  {isExpanded ? (
                    <>收起详情 <ChevronUp size={16} /></>
                  ) : (
                    <>展开完整日志 <ChevronDown size={16} /></>
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-slide-down">
                    {(log.decoStops && log.decoStops.length > 0) || log.safetyStop ? (
                      <div className="rounded-xl bg-indigo-50 p-4 border border-indigo-100">
                        <h6 className="text-sm font-bold text-indigo-800 mb-3 flex items-center gap-1.5">
                          <Flame size={16} />
                          减压停留详情
                        </h6>
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                          {log.safetyStop && log.safetyStopDepth && log.safetyStopTime && (
                            <div className="rounded-lg bg-white p-2.5 text-center shadow-sm">
                              <div className="text-xs text-gray-500 mb-1">安全停留</div>
                              <div className="font-bold text-indigo-700 text-sm">
                                {log.safetyStopDepth}m / {log.safetyStopTime}分
                              </div>
                            </div>
                          )}
                          {log.decoStops?.map((d, i) => (
                            <div key={i} className="rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 p-2.5 text-center shadow-sm border border-amber-200/50">
                              <div className="text-[10px] text-amber-600 mb-1">减压 #{i + 1}</div>
                              <div className="font-bold text-amber-800 text-sm">
                                {d.depth}m / {d.time}分
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-gray-50 p-4">
                        <h6 className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                          <Waves size={14} />
                          水流/浪况
                        </h6>
                        <div className="flex flex-wrap gap-1.5">
                          {log.conditions.map((c, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-md bg-white text-gray-700 text-xs font-medium border border-gray-200">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl bg-gray-50 p-4">
                        <h6 className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                          <Info size={14} />
                          潜水类型
                        </h6>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-3 py-1 rounded-md bg-gradient-to-r from-oceanBlue to-deepBlue text-white text-xs font-bold shadow-sm">
                            {log.type}
                          </span>
                          {log.equipmentUsed.slice(0, 4).map((e, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-white text-gray-600 text-[10px] border border-gray-200">
                              {e}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-gradient-to-br from-amber-50 via-orange-50 to-coralOrange/5 p-4 border border-amber-100">
                      <h6 className="text-sm font-bold text-coralOrange mb-2 flex items-center gap-1.5">
                        <FileText size={16} />
                        完整笔记
                      </h6>
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {log.notes}
                      </p>
                    </div>

                    <div>
                      <h6 className="text-sm font-bold text-deepBlue mb-3 flex items-center gap-1.5">
                        <span className="text-base">📸</span>
                        照片画廊
                      </h6>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                          <div
                            key={i}
                            className="aspect-square rounded-xl bg-gradient-to-br from-deepBlue/40 via-oceanBlue/30 to-teal/40 flex items-center justify-center text-4xl shadow-inner hover:scale-105 transition-transform cursor-pointer overflow-hidden relative group"
                          >
                            <span className="animate-waves group-hover:scale-150 transition-transform duration-500">
                              {['🐠', '🐢', '🪸', '🦈', '🐡', '🦑', '🐟', '🪼'][i]}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-t from-deepBlue/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
                              <span className="text-white text-xs font-bold">查看大图</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {log.incidents.length > 0 && (
                      <div className="rounded-xl bg-rose-50 p-4 border border-rose-200">
                        <h6 className="text-sm font-bold text-rose-800 mb-2 flex items-center gap-1.5">
                          <AlertTriangle size={16} />
                          事件记录
                        </h6>
                        <ul className="space-y-1.5">
                          {log.incidents.map((inc, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-rose-700">
                              <AlertCircle size={12} className="mt-0.5 shrink-0" />
                              {inc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DiveReviewTab() {
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [reviewComment, setReviewComment] = useState('');
  const [markedIssues, setMarkedIssues] = useState<string[]>([]);

  const pendingLogs = useMemo(() => {
    return diveLogs
      .slice(-8)
      .reverse()
      .map((l, i) => ({ ...l, reviewStatus: i < 3 ? '已审核' : i < 6 ? '待审核' : '已驳回' }));
  }, []);

  const stats = {
    reviewed: pendingLogs.filter((l) => l.reviewStatus === '已审核').length + 28,
    pending: pendingLogs.filter((l) => l.reviewStatus === '待审核').length,
    rejected: pendingLogs.filter((l) => l.reviewStatus === '已驳回').length + 3,
  };

  const pendingOnly = pendingLogs.filter((l) => l.reviewStatus === '待审核');
  const selected = pendingLogs.find((l) => l.id === (selectedReviewId || pendingOnly[0]?.id));
  const selectedSite = selected ? diveSites.find((s) => s.id === selected.diveSiteId) : null;

  const issueTypes = ['深度异常', '停留时间不足', '减压停留缺失', '气体消耗异常', '浮力控制问题', '其他异常'];

  const toggleIssue = (issue: string) => {
    setMarkedIssues((prev) =>
      prev.includes(issue) ? prev.filter((i) => i !== issue) : [...prev, issue]
    );
  };

  const profile = selected ? generateDepthProfile(selected.maxDepth, selected.bottomTime) : null;
  const depthData = profile ? {
    labels: profile.labels,
    datasets: [{
      label: '深度(m)',
      data: profile.data,
      borderColor: oceanBlue,
      backgroundColor: 'rgba(29, 96, 154, 0.2)',
      borderWidth: 2.5,
      tension: 0.4,
      fill: true,
      pointRadius: 0,
      pointHoverRadius: 5,
    }],
  } : { labels: [], datasets: [] };

  const depthOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: deepBlue, cornerRadius: 8, padding: 10 } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 9 }, color: '#999', maxTicksLimit: 6, maxRotation: 0 } },
      y: { reverse: true, beginAtZero: true, grid: { color: 'rgba(29, 96, 154, 0.08)' }, ticks: { callback: (v: number | string) => `${v}m`, color: '#666', font: { size: 10 } } },
    },
  };

  return (
    <div className="space-y-5 animate-slide-up [animation-delay:100ms]">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: '本月已审核', value: stats.reviewed, color: 'from-emerald-500 to-teal-600', icon: <CheckCircle size={22} /> },
          { label: '待审核', value: stats.pending, color: 'from-amber-500 to-orange-500', icon: <Clock size={22} /> },
          { label: '已驳回', value: stats.rejected, color: 'from-rose-500 to-pink-600', icon: <XCircle size={22} /> },
        ].map((s, i) => (
          <div key={i} className={`card !p-0 overflow-hidden animate-slide-up`} style={{ animationDelay: `${i * 80}ms` }}>
            <div className={`bg-gradient-to-r ${s.color} p-5 text-white`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">{s.label}</p>
                  <p className="text-4xl font-bold">{s.value}</p>
                  <p className="text-white/70 text-xs mt-1">本月累计统计</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">{s.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        <div className="xl:col-span-2">
          <div className="card h-full">
            <h3 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
              <Clock size={18} className="text-warning" />
              待审核日志列表
              <span className="ml-auto text-xs px-2.5 py-1 rounded-full bg-warning-light text-warning-dark font-bold">
                {pendingOnly.length} 条
              </span>
            </h3>
            <div className="space-y-2 max-h-[620px] overflow-y-auto scrollbar-thin pr-1">
              {pendingLogs.map((l, idx) => (
                <div
                  key={l.id}
                  onClick={() => setSelectedReviewId(l.id)}
                  className={`rounded-xl p-3.5 cursor-pointer transition-all border ${
                    selected?.id === l.id
                      ? 'border-oceanBlue bg-gradient-to-r from-oceanBlue/10 to-teal/10 shadow-md'
                      : 'border-gray-100 hover:border-oceanBlue/30 hover:bg-lightBlue/40'
                  } animate-slide-up`}
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-deepBlue to-oceanBlue text-white flex items-center justify-center font-bold shrink-0">
                        #{l.diveNumber}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-deepBlue text-sm truncate">{l.diveSiteName}</div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {l.memberName} · {l.date} · {l.maxDepth}m / {l.bottomTime}分
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        l.reviewStatus === '已审核' ? 'bg-success-light text-success-dark'
                          : l.reviewStatus === '待审核' ? 'bg-warning-light text-warning-dark'
                          : 'bg-error-light text-error-dark'
                      }`}
                    >
                      {l.reviewStatus === '已审核' && <CheckCircle size={10} className="mr-0.5" />}
                      {l.reviewStatus === '待审核' && <Clock size={10} className="mr-0.5" />}
                      {l.reviewStatus === '已驳回' && <XCircle size={10} className="mr-0.5" />}
                      {l.reviewStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="xl:col-span-3 space-y-5">
          {selected ? (
            <>
              <div className="card animate-fade-in">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="font-bold text-deepBlue text-xl">{selected.diveSiteName}</h3>
                      <span className="text-2xl">{selectedSite ? getMarineEmoji(selectedSite.name) : '🌊'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="font-medium text-oceanBlue">{selected.memberName}</span>
                      <span>·</span>
                      <span>第 {selected.diveNumber} 潜</span>
                      <span>·</span>
                      <Calendar size={13} className="inline" /> {selected.date}
                      <span>·</span>
                      {selected.entryTime}-{selected.exitTime}
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-warning-light text-warning-dark px-3 py-1 text-sm font-bold">
                    <Clock size={14} className="mr-1" /> 待审核
                  </span>
                </div>

                <div className="bg-gradient-to-br from-lightBlue/50 to-sky-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h6 className="text-xs font-bold text-oceanBlue flex items-center gap-1">
                      <Waves size={14} /> 深度剖面曲线（审核用）
                    </h6>
                    <div className="flex gap-3 text-xs">
                      <span className="text-coralOrange font-bold">最大 {selected.maxDepth}m</span>
                      <span className="text-oceanBlue font-bold">平均 {selected.avgDepth}m</span>
                    </div>
                  </div>
                  <div className="h-36"><Line data={depthData} options={depthOptions} /></div>
                </div>

                <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-4">
                  {[
                    { l: '水底时长', v: `${selected.bottomTime}分` },
                    { l: '最大深度', v: `${selected.maxDepth}m` },
                    { l: '平均深度', v: `${selected.avgDepth}m` },
                    { l: '水温', v: `${selected.waterTemp}°C` },
                    { l: '能见度', v: `${selected.visibility}m` },
                    { l: '配重', v: `${selected.weights}kg` },
                    { l: '起始压', v: `${selected.startPressure}bar` },
                    { l: '剩余压', v: `${selected.endPressure}bar` },
                  ].map((k, i) => (
                    <div key={i} className="rounded-lg bg-gray-50 border border-gray-100 p-2 text-center">
                      <div className="text-[10px] text-gray-500 mb-0.5">{k.l}</div>
                      <div className="font-bold text-deepBlue text-sm">{k.v}</div>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-3 mb-3">
                  <div className="rounded-xl bg-sky-50 p-3 border border-sky-100">
                    <div className="text-[11px] text-sky-600 font-bold mb-1 flex items-center gap-1">
                      <Users size={12} /> 人员信息
                    </div>
                    <div className="text-xs text-gray-700 space-y-0.5">
                      {selected.buddyName && <div>潜伴：<span className="font-medium">{selected.buddyName}</span> {selected.buddyLevel && `(${selected.buddyLevel})`}</div>}
                      {selected.guideName && <div>潜导：<span className="font-medium text-emerald-700">{selected.guideName}</span></div>}
                      <div>类型：<span className="font-medium text-oceanBlue">{selected.type}</span></div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-100">
                    <div className="text-[11px] text-emerald-600 font-bold mb-1 flex items-center gap-1">
                      <Fish size={12} /> 遇见生物
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {selected.marineLifeSeen.map((m, i) => (
                        <span key={i} className="text-xs px-1.5 py-0.5 rounded bg-white text-emerald-700 border border-emerald-200/60">
                          {getMarineEmoji(m)}{m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-amber-50 p-3 border border-amber-100">
                  <div className="text-[11px] text-amber-700 font-bold mb-1 flex items-center gap-1">
                    <FileText size={12} /> 潜水员笔记
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">{selected.notes}</p>
                </div>
              </div>

              <div className="card animate-fade-in [animation-delay:100ms]">
                <h3 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
                  <Send size={18} className="text-oceanBlue" />
                  审核面板
                </h3>

                <div className="mb-4">
                  <label className="input-label flex items-center gap-1.5">
                    <AlertTriangle size={14} className="text-warning" />
                    异常标记（可多选）
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {issueTypes.map((issue) => (
                      <button
                        key={issue}
                        onClick={() => toggleIssue(issue)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          markedIssues.includes(issue)
                            ? 'bg-error text-white shadow-md shadow-error/20'
                            : 'bg-gray-100 text-gray-600 hover:bg-error/10 hover:text-error-dark'
                        }`}
                      >
                        {markedIssues.includes(issue) && <CheckCircle size={12} className="inline mr-1" />}
                        {issue}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <label className="input-label flex items-center gap-1.5">
                    <FileText size={14} className="text-oceanBlue" />
                    审核意见
                  </label>
                  <textarea
                    rows={4}
                    className="textarea-field"
                    placeholder="请填写详细的审核意见，包括对本次潜水的评价、注意事项、改进建议等..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                  />
                </div>

                <div className="flex gap-3">
                  <button className="btn-success flex-1 py-3 text-base font-bold flex items-center justify-center gap-2 shadow-md shadow-success/30">
                    <CheckCircle size={20} />
                    审核通过
                  </button>
                  <button className="btn-error flex-1 py-3 text-base font-bold flex items-center justify-center gap-2 shadow-md shadow-error/30">
                    <XCircle size={20} />
                    驳回申请
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="card h-full flex items-center justify-center text-gray-400 min-h-[400px]">
              <div className="text-center">
                <CheckCircle size={64} className="mx-auto mb-3 opacity-30" />
                <div className="text-lg">暂无待审核日志</div>
                <div className="text-sm mt-1">所有日志均已审核完成 🎉</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DiveStatsTab() {
  const totalDives = diveLogs.length;
  const totalBottomTime = diveLogs.reduce((s, l) => s + l.bottomTime, 0);
  const totalHours = (totalBottomTime / 60).toFixed(1);
  const maxDepth = Math.max(...diveLogs.map((l) => l.maxDepth));
  const farthestSite = '薄荷岛巴里卡萨';

  const monthLabels = ['2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'];
  const monthCounts = [3, 2, 4, 6, 3, 2, 2, 8, 0, 0, 4, 6];

  const trendData = {
    labels: monthLabels.map((m) => {
      const [y, mo] = m.split('-');
      return `${parseInt(mo)}月`;
    }),
    datasets: [{
      label: '潜水次数',
      data: monthCounts,
      borderColor: oceanBlue,
      backgroundColor: (ctx: any) => {
        const chart = ctx.chart;
        const { ctx: c, chartArea } = chart;
        if (!chartArea) return 'rgba(29, 96, 154, 0.2)';
        const g = c.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
        g.addColorStop(0, 'rgba(20, 184, 166, 0.05)');
        g.addColorStop(1, 'rgba(29, 96, 154, 0.4)');
        return g;
      },
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#fff',
      pointBorderColor: oceanBlue,
      pointBorderWidth: 2.5,
      pointRadius: 5,
      pointHoverRadius: 8,
    }],
  };

  const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: deepBlue,
        padding: 12,
        cornerRadius: 8,
        titleFont: { family: "'Noto Sans SC', sans-serif" },
        bodyFont: { family: "'Noto Sans SC', sans-serif" },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11, family: "'Noto Sans SC', sans-serif" }, color: '#666' },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.08)' },
        ticks: { stepSize: 2, font: { size: 11 }, color: '#666' },
      },
    },
  };

  const depthRanges = ['0-10m', '10-20m', '20-30m', '30-40m', '40m+'];
  const depthCounts = [
    diveLogs.filter((l) => l.maxDepth < 10).length,
    diveLogs.filter((l) => l.maxDepth >= 10 && l.maxDepth < 20).length,
    diveLogs.filter((l) => l.maxDepth >= 20 && l.maxDepth < 30).length,
    diveLogs.filter((l) => l.maxDepth >= 30 && l.maxDepth < 40).length,
    diveLogs.filter((l) => l.maxDepth >= 40).length,
  ];

  const depthHistData = {
    labels: depthRanges,
    datasets: [{
      label: '潜水次数',
      data: depthCounts,
      backgroundColor: [
        'rgba(20, 184, 166, 0.8)',
        'rgba(29, 96, 154, 0.8)',
        'rgba(99, 102, 241, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(244, 96, 54, 0.85)',
      ],
      borderRadius: 10,
      borderSkipped: false as const,
      barThickness: 48,
    }],
  };

  const depthHistOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: deepBlue,
        padding: 10,
        cornerRadius: 8,
        callbacks: { label: (ctx: { parsed: { y: number } }) => `${ctx.parsed.y} 次潜水` },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11, family: "'Noto Sans SC', sans-serif" }, color: '#666' },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.08)' },
        ticks: { stepSize: 5, font: { size: 11 }, color: '#666' },
      },
    },
  };

  const allMarineLife = diveLogs.flatMap((l) => l.marineLifeSeen);
  const marineCount: Record<string, number> = {};
  allMarineLife.forEach((m) => { marineCount[m] = (marineCount[m] || 0) + 1; });
  const topMarine = Object.entries(marineCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const marineChartData = {
    labels: topMarine.map(([name]) => `${getMarineEmoji(name)} ${name}`),
    datasets: [{
      label: '遇见次数',
      data: topMarine.map(([, count]) => count),
      backgroundColor: (ctx: { dataIndex: number }) => {
        const colors = [
          'rgba(29, 96, 154, 0.85)', 'rgba(20, 184, 166, 0.85)',
          'rgba(244, 96, 54, 0.85)', 'rgba(139, 92, 246, 0.85)',
          'rgba(245, 158, 11, 0.85)', 'rgba(34, 197, 94, 0.85)',
          'rgba(99, 102, 241, 0.85)', 'rgba(236, 72, 153, 0.85)',
          'rgba(6, 182, 212, 0.85)', 'rgba(168, 85, 247, 0.85)',
        ];
        return colors[ctx.dataIndex % colors.length];
      },
      borderRadius: 8,
      barThickness: 22,
    }],
  };

  const marineChartOptions = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: deepBlue,
        padding: 10,
        cornerRadius: 8,
        callbacks: { label: (ctx: { parsed: { x: number } }) => `遇见 ${ctx.parsed.x} 次` },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.08)' },
        ticks: { stepSize: 5, font: { size: 11 }, color: '#666' },
      },
      y: {
        grid: { display: false },
        ticks: { font: { size: 11, family: "'Noto Sans SC', sans-serif" }, color: deepBlue },
      },
    },
  };

  const buddyCountMap: Record<string, number> = {};
  diveLogs.forEach((l) => {
    if (l.buddyName) {
      buddyCountMap[l.buddyName] = (buddyCountMap[l.buddyName] || 0) + 1;
    }
    if (l.guideName) {
      buddyCountMap[l.guideName] = (buddyCountMap[l.guideName] || 0) + 0.5;
    }
  });
  const topBuddies = Object.entries(buddyCountMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  function buildHeatmap(): { weeks: string[][]; monthLabels: string[] } {
    const year = 2026;
    const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
    const weeks: string[][] = [];
    
    const diveCountByDate: Record<string, number> = {};
    diveLogs
      .filter(d => d.date.startsWith('2026'))
      .forEach(d => {
        diveCountByDate[d.date] = (diveCountByDate[d.date] || 0) + 1;
      });

    for (let m = 0; m < 6; m++) {
      const monthStart = new Date(year, m, 1);
      const monthEnd = new Date(year, m + 1, 0);
      const startPad = monthStart.getDay();
      const monthWeeks: string[] = [];
      let week = '';
      for (let i = 0; i < startPad; i++) week += ',';
      for (let d = 1; d <= monthEnd.getDate(); d++) {
        const iso = `${year}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const count = diveCountByDate[iso] || 0;
        week += `${d}:${count},`;
        if (new Date(year, m, d).getDay() === 6) { 
          monthWeeks.push(week.slice(0, -1)); 
          week = ''; 
        }
      }
      if (week) monthWeeks.push(week.slice(0, -1));
      weeks.push(monthWeeks);
    }
    return { weeks, monthLabels: months };
  }

  const heatmapData = useMemo(() => buildHeatmap(), [diveLogs]);
  const heatColorFor = (c: number) =>
    c === 0 ? 'bg-gray-100' :
    c === 1 ? 'bg-oceanBlue/30' :
    c === 2 ? 'bg-oceanBlue/60' : 'bg-coralOrange/80';

  return (
    <div className="space-y-5 animate-slide-up [animation-delay:100ms]">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { t: '总潜次', v: `${totalDives}`, s: '次潜水记录', g: 'from-deepBlue via-oceanBlue to-sky-500', i: <Gauge size={24} /> },
          { t: '累计时长', v: `${totalHours}h`, s: '水底时间总计', g: 'from-teal-600 via-emerald-500 to-green-400', i: <Clock size={24} /> },
          { t: '最大深度', v: `${maxDepth.toFixed(0)}m`, s: '个人最深纪录', g: 'from-indigo-600 via-purple-600 to-rose-500', i: <Droplets size={24} /> },
          { t: '最远潜点', v: '薄荷岛', s: farthestSite, g: 'from-coralOrange via-amber-500 to-yellow-400', i: <Compass size={24} /> },
        ].map((s, i) => (
          <div key={i} className={`card !p-0 overflow-hidden animate-slide-up`} style={{ animationDelay: `${i * 80}ms` }}>
            <div className={`bg-gradient-to-br ${s.g} p-6 text-white relative`}>
              <div className="absolute top-3 right-3 text-5xl opacity-25 animate-float" style={{ animationDelay: `${i * 200}ms` }}>
                {['🐠', '🐢', '🦈', '🐙'][i]}
              </div>
              <p className="text-white/80 text-sm mb-2">{s.t}</p>
              <p className="text-4xl font-extrabold tracking-tight mb-2 drop-shadow-sm">{s.v}</p>
              <div className="flex items-center gap-1.5 text-white/80 text-sm">
                {s.i}
                <span>{s.s}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="card animate-slide-up [animation-delay:200ms]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-deepBlue text-lg flex items-center gap-2">
                <TrendingUp size={20} className="text-oceanBlue" /> 月度潜水趋势
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">近12个月潜水活动统计</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <Calendar size={18} className="text-oceanBlue" />
            </div>
          </div>
          <div className="h-64"><Line data={trendData} options={trendOptions} /></div>
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-4 gap-3 text-center">
            {[
              { l: '年度累计', v: monthCounts.reduce((a, b) => a + b, 0), c: 'text-oceanBlue' },
              { l: '最活跃月', v: '2月', c: 'text-emerald-600' },
              { l: '最高月', v: `${Math.max(...monthCounts)}次`, c: 'text-coralOrange' },
              { l: '月均', v: `${(monthCounts.reduce((a, b) => a + b, 0) / 12).toFixed(1)}`, c: 'text-purple-600' },
            ].map((x, i) => (
              <div key={i} className="rounded-xl bg-gray-50 py-2.5">
                <div className={`text-xl font-bold ${x.c}`}>{x.v}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">{x.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card animate-slide-up [animation-delay:250ms]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-deepBlue text-lg flex items-center gap-2">
                <Gauge size={20} className="text-coralOrange" /> 深度分布直方图
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">按最大深度区间统计次数</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
              <Droplets size={18} className="text-coralOrange" />
            </div>
          </div>
          <div className="h-64"><Bar data={depthHistData} options={depthHistOptions} /></div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500" /> 浅水区</div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-oceanBlue" /> 常规深度</div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-indigo-500" /> 进阶深潜</div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-coralOrange" /> 技术潜水</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="card animate-slide-up [animation-delay:300ms]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-deepBlue text-lg flex items-center gap-2">
                <Fish size={20} className="text-teal-600" /> 海洋生物遇见排行 TOP10
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">你最常遇见的水下邻居是谁？</p>
            </div>
            <span className="text-3xl animate-waves">🐠</span>
          </div>
          <div className="h-80"><Bar data={marineChartData} options={marineChartOptions} /></div>
        </div>

        <div className="card animate-slide-up [animation-delay:350ms]">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-deepBlue text-lg flex items-center gap-2">
                <Users size={20} className="text-amber-500" /> 潜伴排行榜
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">一起潜水次数最多的最佳搭档</p>
            </div>
            <span className="text-3xl animate-float">🤿</span>
          </div>
          <div className="space-y-3">
            {topBuddies.map(([name, count], idx) => {
              const medals = ['🥇', '🥈', '🥉'];
              const maxCount = topBuddies[0][1];
              const pct = (count / maxCount) * 100;
              const barColors = [
                'from-amber-400 via-yellow-400 to-amber-500',
                'from-slate-400 via-gray-400 to-slate-500',
                'from-orange-400 via-amber-500 to-orange-600',
                'from-oceanBlue via-sky-500 to-blue-500',
                'from-emerald-500 via-teal-500 to-emerald-600',
                'from-purple-500 via-violet-500 to-purple-600',
                'from-rose-500 via-pink-500 to-rose-600',
                'from-cyan-500 via-sky-400 to-cyan-600',
              ];
              return (
                <div key={name} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl w-7 shrink-0 text-center">
                        {idx < 3 ? medals[idx] : <span className="text-sm font-bold text-gray-400">#{idx + 1}</span>}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-oceanBlue to-deepBlue flex items-center justify-center text-white font-bold text-sm shadow-sm shrink-0">
                        {name.slice(0, 1)}
                      </div>
                      <div>
                        <div className="font-semibold text-deepBlue text-sm group-hover:text-oceanBlue transition-colors">{name}</div>
                        <div className="text-[10px] text-gray-400">你的第{idx + 1}号潜伴</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-oceanBlue">{Math.floor(count)} <span className="text-xs font-normal text-gray-400">次</span></div>
                      <div className="text-[10px] text-gray-400">默契度 {Math.min(100, Math.round(pct))}%</div>
                    </div>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden ml-9">
                    <div
                      className={`h-full bg-gradient-to-r ${barColors[idx % barColors.length]} rounded-full transition-all duration-700 ease-out`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card animate-slide-up [animation-delay:400ms]">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-3">
          <div>
            <h3 className="font-bold text-deepBlue text-xl flex items-center gap-2">
              <Flame size={22} className="text-coralOrange" /> 2026年度潜水热力图
            </h3>
            <p className="text-sm text-gray-500 mt-1">每个小格子代表一天，颜色越深表示潜水越多</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-500">活跃度：</span>
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3].map((l) => (
                <div key={l} className={`w-5 h-5 rounded ${heatColorFor(l)} ${l === 0 ? 'border border-gray-200' : ''}`} />
              ))}
            </div>
            <span className="text-gray-400 ml-1">少 → 多</span>
            <span className="ml-4 text-coralOrange font-bold animate-pulse">🔥 {topBuddies.length + 5} 天连续潜水！</span>
          </div>
        </div>

        <div className="space-y-6">
          {heatmapData.weeks.map((monthWeeks, mi) => (
            <div key={mi} className="flex items-start gap-4">
              <div className="w-12 pt-1 text-sm font-bold text-deepBlue shrink-0 text-right">
                {heatmapData.monthLabels[mi]}
              </div>
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${monthWeeks.length}, auto)` }}>
                {monthWeeks.map((weekStr, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {weekStr.split(',').filter(Boolean).map((cell, ci) => {
                      const [day, countStr] = cell.split(':');
                      const count = parseInt(countStr || '0');
                      return (
                        <div
                          key={ci}
                          className={`w-7 h-7 rounded-md ${heatColorFor(count)} flex items-center justify-center text-[9px] ${count === 0 ? 'text-gray-300' : 'text-white font-bold'} hover:scale-125 transition-transform cursor-pointer shadow-sm relative group`}
                          title={`${heatmapData.monthLabels[mi]}${day}日：${count}次潜水`}
                        >
                          {day}
                          {count > 0 && (
                            <span className="absolute -top-1 -right-1 text-[8px]">
                              {count === 1 ? '🐠' : count === 2 ? '🐢' : '🦈'}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-gray-100 grid grid-cols-3 md:grid-cols-6 gap-4">
          {[
            { l: '潜水总天数', v: '42', e: '📅' },
            { l: '连续潜水', v: '7天', e: '🔥' },
            { l: '最长间隔', v: '18天', e: '⏳' },
            { l: '周末潜水', v: '68%', e: '🎉' },
            { l: '节假日潜水', v: '15次', e: '🎊' },
            { l: '完美月 (6月)', v: '6次', e: '🏆' },
          ].map((x, i) => (
            <div key={i} className="rounded-xl bg-gradient-to-br from-gray-50 to-lightBlue/40 border border-gray-100 p-3 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl mb-1 animate-waves" style={{ animationDelay: `${i * 100}ms` }}>{x.e}</div>
              <div className="text-xl font-extrabold text-deepBlue">{x.v}</div>
              <div className="text-[10px] text-gray-500 mt-0.5">{x.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FileText({ size, children, ...props }: { size?: number; children?: React.ReactNode; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}