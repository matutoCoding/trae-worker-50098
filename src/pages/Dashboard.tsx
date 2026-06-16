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
  Users,
  Package,
  MapPin,
  Cylinder,
  TrendingUp,
  ArrowUp,
  CheckCircle,
  Clock,
  AlertTriangle,
  Calendar,
  ChevronRight,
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

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const weekday = weekdays[date.getDay()];
  return `${year}年${month}月${day}日 ${weekday}`;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return '夜深了';
  if (hour < 12) return '早上好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  return '晚上好';
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  trend?: 'up' | 'down';
  trendColor?: string;
  delay?: string;
}

function StatCard({ title, value, subtitle, icon, iconBg, iconColor, trend, trendColor, delay = '' }: StatCardProps) {
  return (
    <div className={`card animate-slide-up ${delay}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-deepBlue mb-2">{value}</p>
          <div className={`flex items-center gap-1 text-sm ${trendColor || 'text-gray-500'}`}>
            {trend === 'up' && <ArrowUp size={16} className={trendColor} />}
            <span>{subtitle}</span>
          </div>
        </div>
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconBg}`}>
          <div className={iconColor}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

interface TodoItemProps {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  count: number;
  badgeColor: string;
}

function TodoItem({ icon, iconBg, iconColor, title, count, badgeColor }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0 hover:bg-lightBlue/30 px-2 -mx-2 rounded-lg transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          <div className={iconColor}>{icon}</div>
        </div>
        <span className="text-gray-700 font-medium">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={`text-lg font-bold ${badgeColor}`}>{count}</span>
        <ChevronRight size={18} className="text-gray-400" />
      </div>
    </div>
  );
}

interface TripCardProps {
  image: string;
  title: string;
  location: string;
  date: string;
  days: string;
  registered: number;
  total: number;
  status: string;
  statusColor: string;
}

function TripCard({ image, title, location, date, days, registered, total, status, statusColor }: TripCardProps) {
  const progress = (registered / total) * 100;
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group">
      <div className="relative h-32 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}>{status}</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-deepBlue/60 to-transparent" />
      </div>
      <div className="p-4">
        <h5 className="font-bold text-deepBlue mb-1 line-clamp-1">{title}</h5>
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <MapPin size={14} />
          <span className="line-clamp-1">{location}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Calendar size={12} />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{days}</span>
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">报名进度</span>
            <span className="font-semibold text-oceanBlue">{registered}/{total}人</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-oceanBlue to-teal rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const today = formatDate(new Date());
  const greeting = getGreeting();

  const memberLevelData = {
    labels: ['OW', 'AOW', 'Rescue', 'DiveMaster', 'Instructor'],
    datasets: [
      {
        data: [45, 30, 12, 8, 5],
        backgroundColor: [oceanBlue, teal, lightBlue, coralOrange, warningAmber],
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverOffset: 10,
      },
    ],
  };

  const memberLevelOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          padding: 16,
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
          label: (context: { label: string; parsed: number }) => {
            return `${context.label}: ${context.parsed}%`;
          },
        },
      },
    },
  };

  const equipmentLabels = ['BCD', '调节器', '潜水服', '面镜', '脚蹼', '气瓶'];
  const equipmentData = {
    labels: equipmentLabels,
    datasets: [
      {
        label: '装备数量',
        data: [52, 48, 65, 58, 55, 45],
        backgroundColor: [
          oceanBlue,
          oceanBlue,
          oceanBlue,
          oceanBlue,
          oceanBlue,
          coralOrange,
        ],
        borderRadius: 8,
        borderSkipped: false as const,
        barThickness: 36,
      },
    ],
  };

  const equipmentOptions = {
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
          stepSize: 20,
        },
      },
    },
  };

  const fillLabels = ['1月', '2月', '3月', '4月', '5月', '6月'];
  const fillData = {
    labels: fillLabels,
    datasets: [
      {
        label: '充装次数',
        data: [280, 320, 295, 350, 380, 386],
        borderColor: oceanBlue,
        backgroundColor: 'rgba(29, 96, 154, 0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: false,
        pointBackgroundColor: oceanBlue,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 8,
      },
    ],
  };

  const fillOptions = {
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
          stepSize: 100,
        },
      },
    },
  };

  const tripLabels = Array.from({ length: 30 }, (_, i) => `${i + 1}日`);
  const tripDataValues = [
    0, 1, 2, 0, 1, 3, 2, 1, 0, 2,
    3, 4, 2, 1, 3, 5, 4, 3, 2, 4,
    5, 6, 4, 3, 5, 7, 6, 5, 4, 6,
  ];

  const tripData = {
    labels: tripLabels,
    datasets: [
      {
        label: '报名人数',
        data: tripDataValues,
        borderColor: teal,
        backgroundColor: (context: any) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return 'rgba(20, 184, 166, 0.3)';
          const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, 'rgba(20, 184, 166, 0.05)');
          gradient.addColorStop(1, 'rgba(20, 184, 166, 0.4)');
          return gradient;
        },
        borderWidth: 2.5,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: teal,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 6,
      },
    ],
  };

  const tripOptions = {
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
          font: { family: "'Noto Sans SC', sans-serif", size: 11 },
          color: '#666',
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: 10,
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29, 96, 154, 0.1)' },
        ticks: {
          font: { family: "'Noto Sans SC', sans-serif", size: 12 },
          color: '#666',
          stepSize: 2,
        },
      },
    },
  };

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2">数据概览</h1>
          <div className="flex items-center gap-3 text-gray-600">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-oceanBlue" />
              {today}
            </span>
            <span className="text-gray-300">|</span>
            <span>{greeting}，欢迎回来！</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-outline !px-4 !py-2 text-sm flex items-center gap-2">
            <TrendingUp size={16} />
            查看报表
          </button>
          <button className="btn-primary !px-4 !py-2 text-sm flex items-center gap-2">
            <CheckCircle size={16} />
            导出数据
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="会员总数"
          value="156人"
          subtitle="本月新增 12 人"
          icon={<Users size={28} />}
          iconBg="bg-emerald-50"
          iconColor="text-success"
          trend="up"
          trendColor="text-success"
          delay="[animation-delay:100ms]"
        />
        <StatCard
          title="在库装备"
          value="268件"
          subtitle="借出 42 件"
          icon={<Package size={28} />}
          iconBg="bg-blue-50"
          iconColor="text-oceanBlue"
          delay="[animation-delay:200ms]"
        />
        <StatCard
          title="本月行程"
          value="8次"
          subtitle="进行中 2 次"
          icon={<MapPin size={28} />}
          iconBg="bg-orange-50"
          iconColor="text-coralOrange"
          delay="[animation-delay:300ms]"
        />
        <StatCard
          title="气瓶充装"
          value="386次"
          subtitle="本月累计"
          icon={<Cylinder size={28} />}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
          delay="[animation-delay:400ms]"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="card animate-slide-up [animation-delay:500ms]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">会员等级分布</h3>
                  <p className="text-sm text-gray-500 mt-0.5">潜水认证等级占比</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Users size={20} className="text-oceanBlue" />
                </div>
              </div>
              <div className="h-64">
                <Doughnut data={memberLevelData} options={memberLevelOptions} />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-5 gap-2 text-center">
                {[
                  { label: 'OW', value: '70', color: 'text-oceanBlue' },
                  { label: 'AOW', value: '47', color: 'text-teal-500' },
                  { label: 'Rescue', value: '19', color: 'text-sky-400' },
                  { label: 'DM', value: '12', color: 'text-coralOrange' },
                  { label: '教练', value: '8', color: 'text-warning' },
                ].map((item) => (
                  <div key={item.label}>
                    <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card animate-slide-up [animation-delay:600ms]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">装备分类统计</h3>
                  <p className="text-sm text-gray-500 mt-0.5">各类型装备在库数量</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                  <Package size={20} className="text-coralOrange" />
                </div>
              </div>
              <div className="h-72">
                <Bar data={equipmentData} options={equipmentOptions} />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-oceanBlue" />
                  <span className="text-gray-600">常规装备</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-coralOrange" />
                  <span className="text-gray-600">气瓶</span>
                </div>
                <span className="text-oceanBlue font-semibold">总计 268 件</span>
              </div>
            </div>

            <div className="card animate-slide-up [animation-delay:700ms]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">充装趋势</h3>
                  <p className="text-sm text-gray-500 mt-0.5">近6个月气瓶充装次数</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center">
                  <Cylinder size={20} className="text-sky-600" />
                </div>
              </div>
              <div className="h-64">
                <Line data={fillData} options={fillOptions} />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">本月充装</p>
                  <p className="text-xl font-bold text-oceanBlue">386 <span className="text-sm font-normal text-gray-500">次</span></p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">环比增长</p>
                  <p className="text-xl font-bold text-success flex items-center gap-1">
                    <ArrowUp size={16} />1.6%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">日均充装</p>
                  <p className="text-xl font-bold text-teal-500">12.9 <span className="text-sm font-normal text-gray-500">次</span></p>
                </div>
              </div>
            </div>

            <div className="card animate-slide-up [animation-delay:800ms]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">行程报名趋势</h3>
                  <p className="text-sm text-gray-500 mt-0.5">近30天每日报名人数</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
                  <MapPin size={20} className="text-teal-500" />
                </div>
              </div>
              <div className="h-64">
                <Line data={tripData} options={tripOptions} />
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">30天累计</p>
                  <p className="text-xl font-bold text-teal-500">98 <span className="text-sm font-normal text-gray-500">人</span></p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">单日最高</p>
                  <p className="text-xl font-bold text-coralOrange">7 <span className="text-sm font-normal text-gray-500">人</span></p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">日均报名</p>
                  <p className="text-xl font-bold text-oceanBlue">3.3 <span className="text-sm font-normal text-gray-500">人</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card animate-slide-up [animation-delay:900ms]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <AlertTriangle size={20} className="text-warning" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">待处理事项</h3>
                  <p className="text-sm text-gray-500">共 18 项需要处理</p>
                </div>
              </div>
              <span className="text-sm text-oceanBlue font-medium cursor-pointer hover:underline">
                查看全部
              </span>
            </div>
            <div className="mt-4 space-y-0">
              <TodoItem
                icon={<CheckCircle size={18} />}
                iconBg="bg-blue-50"
                iconColor="text-oceanBlue"
                title="待审核证书"
                count={5}
                badgeColor="text-oceanBlue"
              />
              <TodoItem
                icon={<Clock size={18} />}
                iconBg="bg-warning/10"
                iconColor="text-warning"
                title="到期提醒"
                count={8}
                badgeColor="text-warning"
              />
              <TodoItem
                icon={<Cylinder size={18} />}
                iconBg="bg-sky-50"
                iconColor="text-sky-600"
                title="气瓶检测"
                count={3}
                badgeColor="text-sky-600"
              />
              <TodoItem
                icon={<Calendar size={18} />}
                iconBg="bg-teal-50"
                iconColor="text-teal-500"
                title="行程确认"
                count={2}
                badgeColor="text-teal-500"
              />
            </div>
          </div>

          <div className="card animate-slide-up [animation-delay:1000ms]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <Calendar size={20} className="text-success" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-deepBlue">即将开始的行程</h3>
                  <p className="text-sm text-gray-500">近期排期活动</p>
                </div>
              </div>
              <span className="text-sm text-oceanBlue font-medium cursor-pointer hover:underline">
                全部行程
              </span>
            </div>
            <div className="space-y-4">
              <TripCard
                image="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=scuba%20diving%20in%20crystal%20clear%20turquoise%20tropical%20waters%20with%20colorful%20coral%20reefs%20sunlight%20penetrating%20surface&image_size=landscape_16_9"
                title="薄荷岛深海探秘"
                location="菲律宾·薄荷岛"
                date="6月20日"
                days="5天4晚"
                registered={14}
                total={16}
                status="报名中"
                statusColor="bg-success text-white"
              />
              <TripCard
                image="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=underwater%20wreck%20diving%20exploration%20sunken%20ship%20in%20deep%20blue%20ocean%20with%20divers&image_size=landscape_16_9"
                title="帕劳沉船探险"
                location="帕劳·科罗尔"
                date="6月25日"
                days="7天6晚"
                registered={8}
                total={12}
                status="名额紧张"
                statusColor="bg-warning text-white"
              />
              <TripCard
                image="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20tropical%20island%20beach%20with%20palm%20trees%20turquoise%20water%20sunset%20diving%20boat&image_size=landscape_16_9"
                title="三亚蜈支洲岛休闲潜"
                location="中国·三亚"
                date="7月1日"
                days="3天2晚"
                registered={6}
                total={20}
                status="招募中"
                statusColor="bg-oceanBlue text-white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
