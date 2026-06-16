import { useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';
import {
  Shield,
  AlertTriangle,
  FileWarning,
  GraduationCap,
  Plus,
  ChevronRight,
  ChevronDown,
  Phone,
  MapPin,
  Clock,
  Home,
  Wind,
  Heart,
  Waves,
  LifeBuoy,
  Bug,
  Fish,
  CheckCircle2,
  Circle,
  Upload,
  Camera,
  Video,
  User,
  Calendar,
  Users,
  Clock3,
  Check,
  X,
  Trash2,
  AlertCircle,
  Flame,
  ClipboardCheck,
  FileText,
  BookOpen,
  Award,
  ChevronLeft,
  ChevronUp,
  Star,
  HelpCircle,
  CheckCircle,
  XCircle,
} from 'lucide-react';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const deepBlue = '#0B2545';
const oceanBlue = '#1D609A';
const coralOrange = '#F46036';
const successGreen = '#22C55E';
const warningAmber = '#F59E0B';
const errorRed = '#EF4444';
const teal = '#14B8A6';

type SafetyTab = 'plans' | 'reports' | 'trace' | 'training';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  valueColor?: string;
  pulse?: boolean;
  delay?: string;
}

function StatCard({ title, value, icon, iconBg, iconColor, valueColor, pulse, delay = '' }: StatCardProps) {
  return (
    <div className={`card animate-slide-up ${delay}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <p className={`text-3xl font-bold mb-2 ${valueColor || 'text-deepBlue'} ${pulse ? 'animate-pulse' : ''}`}>
            {value}
          </p>
        </div>
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconBg} ${pulse ? 'animate-pulse' : ''}`}>
          <div className={iconColor}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function TabButton({ active, onClick, icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-200 ${
        active
          ? 'bg-oceanBlue text-white shadow-md'
          : 'text-gray-600 hover:bg-oceanBlue/10 hover:text-oceanBlue'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function EmergencyPlansTab() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [inventoryChecked, setInventoryChecked] = useState<Record<string, boolean>>({
    oxygen: true,
    firstAid: true,
    aed: true,
    radio: true,
    blankets: false,
    epipen: true,
  });

  const dcsSteps = [
    {
      title: '识别症状',
      detail: '常见症状包括：关节或肌肉疼痛、皮肤瘙痒或红疹、疲劳、呼吸困难、头晕头痛、视力模糊、言语困难、肌肉无力或瘫痪、意识模糊等。若潜水后出现以上任何症状，应高度怀疑DCS。',
    },
    {
      title: '停止潜水',
      detail: '立即终止所有潜水活动，让患者保持在水面。不要让患者继续潜水或进行任何增加压力的活动。确保患者在安全的环境中，避免继续暴露在水下环境。',
    },
    {
      title: '保持呼吸',
      detail: '确保患者呼吸道通畅，保持平静呼吸。如果患者呼吸困难，让其采取半坐位。观察呼吸频率和深度，若出现呼吸停止应立即进行心肺复苏(CPR)。',
    },
    {
      title: '100%氧气',
      detail: '立即给予100%纯氧吸入，流量10-15升/分钟。使用非再呼吸面罩(NRB mask)。持续给氧直至送达减压舱或医疗机构。氧气是DCS治疗的关键第一步。',
    },
    {
      title: '平躺保暖',
      detail: '让患者平躺，下肢略微抬高(如有休克症状)。注意保暖，用保温毯或干毛巾包裹患者，防止低体温。避免让患者长时间保持一个姿势，适当翻身预防压疮。',
    },
    {
      title: '记录信息',
      detail: '详细记录：潜水剖面(深度、时间)、最近潜水时间和次数、水面间隔、症状出现时间、初始症状及变化、给予的急救措施、生命体征(血压、脉搏、呼吸、意识)。',
    },
    {
      title: '紧急送医',
      detail: '立即联系急救系统，告知疑似减压病。选择有高压氧舱治疗能力的医院。运送途中保持仰卧位，持续吸氧，避免空中运输(气压变化可能加重病情)，如必须空运，应在增压机舱中。',
    },
    {
      title: '联系减压舱',
      detail: '在送医途中提前联系目的地减压舱，告知患者情况、潜水记录和症状。准备好转诊相关文件，确保到达后能立即开始加压治疗。DCS治疗黄金时间为发病后6小时内。',
    },
  ];

  const inventoryItems = [
    { key: 'oxygen', name: '氧气瓶(含备用)', icon: <Wind size={20} />, count: '12L × 3' },
    { key: 'firstAid', name: '急救包', icon: <Heart size={20} />, count: '2套' },
    { key: 'aed', name: 'AED除颤器', icon: <Zap size={20} />, count: '1台' },
    { key: 'radio', name: 'VHF通讯设备', icon: <Radio size={20} />, count: '3台' },
    { key: 'blankets', name: '保温毯', icon: <Waves size={20} />, count: '10条' },
    { key: 'epipen', name: '肾上腺素笔', icon: <Syringe size={20} />, count: '4支' },
  ];

  function Zap(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  }

  function Radio(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
        <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
        <circle cx="12" cy="12" r="2" />
        <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
        <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
      </svg>
    );
  }

  function Syringe(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 2 4 4" />
        <path d="m17 7 3-3" />
        <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
        <path d="m9 11 4 4" />
        <path d="m5 19-3 3" />
        <path d="m14 4 6 6" />
      </svg>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-4 border-error rounded-2xl p-6 bg-gradient-to-r from-error/5 via-red-50 to-error/5 animate-slide-up">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-error text-white flex items-center justify-center">
            <Phone size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-error-dark">紧急联系方式</h3>
            <p className="text-sm text-gray-500">潜水安全 · 生命至上</p>
          </div>
          <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-error text-white rounded-full font-bold animate-pulse">
            <AlertTriangle size={18} />
            <span>24小时待命</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 border-2 border-error/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Heart size={18} className="text-error" />
              <span className="text-sm font-medium text-gray-600">急救中心</span>
            </div>
            <p className="text-5xl font-bold text-error tracking-tight">120</p>
            <p className="text-xs text-gray-400 mt-1">全国统一急救电话</p>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-error/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Home size={18} className="text-error" />
              <span className="text-sm font-medium text-gray-600">最近减压舱医院</span>
            </div>
            <p className="text-lg font-bold text-deepBlue">市立第一医院</p>
            <div className="flex items-center gap-1 text-sm text-oceanBlue mt-1">
              <Phone size={14} />
              <span>0571-8888-1234</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <MapPin size={12} />
              <span>市中心解放路88号</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-success-dark mt-1 bg-success/10 rounded-full px-2 py-0.5 w-fit">
              <Clock size={12} />
              <span>距离12km · 车程约25分钟</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-error/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <LifeBuoy size={18} className="text-error" />
              <span className="text-sm font-medium text-gray-600">海岸救援</span>
            </div>
            <p className="text-3xl font-bold text-error-dark">12395</p>
            <p className="text-xs text-gray-400 mt-1">中国海上搜救中心</p>
            <div className="flex items-center gap-1 text-xs text-oceanBlue mt-2">
              <Phone size={12} />
              <span>海事局: 0571-8666-1239</span>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-error/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={18} className="text-error" />
              <span className="text-sm font-medium text-gray-600">俱乐部应急联系人</span>
            </div>
            <p className="text-lg font-bold text-deepBlue">张安全 (安全总监)</p>
            <div className="flex items-center gap-1 text-sm text-oceanBlue mt-1">
              <Phone size={14} />
              <span className="font-bold">138-0000-8888</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">李教练 (备用): 139-1234-5678</p>
          </div>
        </div>
      </div>

      <div className="card animate-slide-up [animation-delay:100ms]">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center">
            <Wind size={22} className="text-error" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-deepBlue">减压病(DCS)应急处理流程</h3>
            <p className="text-sm text-gray-500">黄金6小时 · 每一步都至关重要</p>
          </div>
        </div>

        <div className="relative pl-8 space-y-3">
          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-error via-warning to-success" />

          {dcsSteps.map((step, index) => {
            const isExpanded = expandedStep === index;
            const colors = [
              'bg-error text-white',
              'bg-error/80 text-white',
              'bg-error/60 text-white',
              'bg-warning text-white',
              'bg-warning/80 text-white',
              'bg-oceanBlue text-white',
              'bg-oceanBlue/80 text-white',
              'bg-success text-white',
            ];
            return (
              <div key={index} className="relative">
                <div
                  className={`absolute -left-8 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-lg ${colors[index]}`}
                >
                  {index + 1}
                </div>
                <div
                  className={`ml-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                    isExpanded ? 'border-oceanBlue bg-oceanBlue/5' : 'border-gray-200 hover:border-oceanBlue/50'
                  }`}
                  onClick={() => setExpandedStep(isExpanded ? null : index)}
                >
                  <div className="flex items-center justify-between p-4">
                    <h4 className="font-semibold text-deepBlue flex items-center gap-2">
                      {step.title}
                      <span className="text-xs text-gray-400 font-normal">
                        点击{isExpanded ? '收起' : '展开'}详细说明
                      </span>
                    </h4>
                    <ChevronDown
                      size={20}
                      className={`text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-100 pt-3 animate-slide-down">
                      <p className="text-gray-600 text-sm leading-relaxed">{step.detail}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-slide-up [animation-delay:200ms]">
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
              <Waves size={18} className="text-oceanBlue" />
            </div>
            <h4 className="font-bold text-deepBlue">溺水救援流程</h4>
          </div>
          <ol className="space-y-2 text-sm text-gray-600">
            {[
              '确保自身安全，评估现场环境',
              '呼救并拨打急救电话120',
              '接近溺水者，注意被抱紧',
              '将溺水者救上岸，清除口鼻异物',
              '判断呼吸意识，必要时CPR',
              '侧卧保暖，等待专业救援',
            ].map((item, i) => (
              <li key={i} className="flex gap-2 items-start">
                <span className="w-5 h-5 rounded-full bg-oceanBlue/10 text-oceanBlue text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center">
              <Wrench size={18} className="text-warning" />
            </div>
            <h4 className="font-bold text-deepBlue">装备故障处理</h4>
          </div>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="p-3 rounded-lg bg-warning/5 border-l-4 border-warning">
              <p className="font-medium text-warning-dark">调节器故障/漏气</p>
              <p className="text-xs text-gray-500 mt-1">使用备用气源，示意buddy，安全上升</p>
            </li>
            <li className="p-3 rounded-lg bg-error/5 border-l-4 border-error">
              <p className="font-medium text-error-dark">BCD放气失效</p>
              <p className="text-xs text-gray-500 mt-1">使用泄气阀/口头放气，丢弃配重紧急上升</p>
            </li>
            <li className="p-3 rounded-lg bg-oceanBlue/5 border-l-4 border-oceanBlue">
              <p className="font-medium text-oceanBlue">面镜进水/脱落</p>
              <p className="text-xs text-gray-500 mt-1">停住，用手按压排出水，练习无面镜呼吸</p>
            </li>
          </ul>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-coralOrange/10 flex items-center justify-center">
              <Fish size={18} className="text-coralOrange" />
            </div>
            <h4 className="font-bold text-deepBlue">海洋生物伤害处理</h4>
          </div>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="p-3 rounded-lg bg-purple-50 border-l-4 border-purple-400">
              <p className="font-medium text-purple-700">水母/海蜇蛰伤</p>
              <p className="text-xs text-gray-500 mt-1">海水冲洗→食醋浸泡→去除触手→冰敷送医</p>
            </li>
            <li className="p-3 rounded-lg bg-error/5 border-l-4 border-error">
              <p className="font-medium text-error-dark">鲨鱼攻击</p>
              <p className="text-xs text-gray-500 mt-1">保持冷静→抱团防御→击打眼/鳃→迅速撤离</p>
            </li>
            <li className="p-3 rounded-lg bg-success/5 border-l-4 border-success">
              <p className="font-medium text-success-dark">珊瑚/礁石割伤</p>
              <p className="text-xs text-gray-500 mt-1">清水冲洗→消毒→止血包扎→预防感染</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="card animate-slide-up [animation-delay:300ms]">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <ClipboardCheck size={22} className="text-success" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-deepBlue">应急物资库存检查清单</h3>
              <p className="text-sm text-gray-500">每次出航前必检项目</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-oceanBlue/10 text-oceanBlue font-bold text-sm">
            <CheckCircle2 size={18} />
            <span>
              {Object.values(inventoryChecked).filter(Boolean).length}/{inventoryItems.length} 已就绪
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {inventoryItems.map((item) => {
            const checked = inventoryChecked[item.key];
            return (
              <div
                key={item.key}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  checked
                    ? 'border-success bg-success/5'
                    : 'border-gray-200 bg-gray-50 hover:border-warning'
                }`}
                onClick={() =>
                  setInventoryChecked((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                }
              >
                <div
                  className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors ${
                    checked ? 'bg-success text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-deepBlue truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">库存: {item.count}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    checked
                      ? 'bg-success border-success'
                      : 'border-gray-300'
                  }`}
                >
                  {checked && <Check size={14} className="text-white" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  function Wrench(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    );
  }
}

function IncidentReportTab({ onGoToTrace }: { onGoToTrace: () => void }) {
  const [wizardStep, setWizardStep] = useState(1);
  const [formData, setFormData] = useState({
    type: '',
    severity: '',
    date: '',
    time: '',
    location: '',
    involvedMembers: [] as string[],
    description: '',
    relatedTrip: '',
    measures: '',
    witnessName: '',
    witnessPhone: '',
    witnessStatement: '',
  });
  const [showReportedList, setShowReportedList] = useState(false);

  const memberNames = ['张伟', '李明', '王芳', '赵强', '刘洋', '陈静', '杨帆', '黄磊'];

  const incidentTypes = [
    '受伤',
    '疾病',
    '装备故障',
    '虚惊事件',
    '减压病(DCS)',
    '溺水',
    '其他',
  ];

  const reportedIncidents = [
    {
      id: 'INC-2024-003',
      type: '装备故障',
      title: '调节器二级头漏气',
      severity: '中等',
      date: '2024-06-10',
      status: '调查中',
      statusColor: 'badge-warning',
    },
    {
      id: 'INC-2024-002',
      type: '受伤',
      title: '珊瑚割伤右前臂',
      severity: '轻微',
      date: '2024-05-22',
      status: '已解决',
      statusColor: 'badge-success',
    },
    {
      id: 'INC-2024-001',
      type: '虚惊事件',
      title: '深度警报误触发',
      severity: '轻微',
      date: '2024-04-08',
      status: '已关闭',
      statusColor: 'bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium',
    },
  ];

  const updateForm = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const toggleMember = (name: string) => {
    setFormData((prev) => ({
      ...prev,
      involvedMembers: prev.involvedMembers.includes(name)
        ? prev.involvedMembers.filter((m) => m !== name)
        : [...prev.involvedMembers, name],
    }));
  };

  const steps = [
    { num: 1, title: '基本信息', icon: <FileText size={18} /> },
    { num: 2, title: '事故描述', icon: <BookOpen size={18} /> },
    { num: 3, title: '证据上传', icon: <Camera size={18} /> },
    { num: 4, title: '确认提交', icon: <CheckCircle2 size={18} /> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between animate-slide-up">
        <div className="flex gap-3">
          <button
            onClick={() => setShowReportedList(false)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
              !showReportedList
                ? 'bg-oceanBlue text-white shadow-md'
                : 'text-gray-600 hover:bg-oceanBlue/10'
            }`}
          >
            <Plus size={18} />
            <span>新建上报</span>
          </button>
          <button
            onClick={() => setShowReportedList(true)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
              showReportedList
                ? 'bg-oceanBlue text-white shadow-md'
                : 'text-gray-600 hover:bg-oceanBlue/10'
            }`}
          >
            <FileText size={18} />
            <span>已上报记录</span>
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-sm">3</span>
          </button>
        </div>
        {showReportedList && (
          <button
            onClick={onGoToTrace}
            className="btn-outline !py-2 text-sm flex items-center gap-2"
          >
            <ChevronRight size={16} />
            查看事故追溯详情
          </button>
        )}
      </div>

      {!showReportedList ? (
        <>
          <div className="card animate-slide-up [animation-delay:100ms]">
            <div className="flex items-center justify-between mb-6">
              {steps.map((step, i) => (
                <div key={step.num} className="flex items-center flex-1">
                  <div
                    className={`flex items-center gap-2 ${
                      wizardStep >= step.num ? '' : 'opacity-50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                        wizardStep === step.num
                          ? 'bg-oceanBlue text-white shadow-glow scale-110'
                          : wizardStep > step.num
                          ? 'bg-success text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {wizardStep > step.num ? <Check size={18} /> : step.icon}
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-semibold text-deepBlue">{step.title}</p>
                      <p className="text-xs text-gray-400">Step {step.num}</p>
                    </div>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-3 rounded-full transition-all ${
                        wizardStep > step.num ? 'bg-success' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {wizardStep === 1 && (
            <div className="card animate-fade-in space-y-5">
              <h3 className="text-lg font-bold text-deepBlue flex items-center gap-2">
                <FileText size={20} className="text-oceanBlue" />
                基本信息
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="input-label">事故类型 <span className="text-error">*</span></label>
                  <select
                    className="select-field"
                    value={formData.type}
                    onChange={(e) => updateForm('type', e.target.value)}
                  >
                    <option value="">请选择事故类型</option>
                    {incidentTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="input-label">严重程度 <span className="text-error">*</span></label>
                  <div className="flex gap-2">
                    {[
                      { label: '轻微', color: 'success' },
                      { label: '中等', color: 'warning' },
                      { label: '严重', color: 'error' },
                    ].map((s) => (
                      <button
                        key={s.label}
                        onClick={() => updateForm('severity', s.label)}
                        className={`flex-1 py-2.5 rounded-lg border-2 font-medium transition-all ${
                          formData.severity === s.label
                            ? s.color === 'success'
                              ? 'border-success bg-success/10 text-success-dark'
                              : s.color === 'warning'
                              ? 'border-warning bg-warning/10 text-warning-dark'
                              : 'border-error bg-error/10 text-error-dark'
                            : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="input-label">发生日期</label>
                  <input
                    type="date"
                    className="input-field"
                    value={formData.date}
                    onChange={(e) => updateForm('date', e.target.value)}
                  />
                </div>

                <div>
                  <label className="input-label">发生时间</label>
                  <input
                    type="time"
                    className="input-field"
                    value={formData.time}
                    onChange={(e) => updateForm('time', e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="input-label">发生地点</label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="如：东海海域3号潜点、俱乐部泳池深水区..."
                      className="input-field pl-11"
                      value={formData.location}
                      onChange={(e) => updateForm('location', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="input-label mb-2 flex items-center gap-2">
                  <Users size={16} className="text-gray-500" />
                  涉事人员 (多选)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {memberNames.map((name) => {
                    const selected = formData.involvedMembers.includes(name);
                    const colors = [
                      'bg-oceanBlue',
                      'bg-coralOrange',
                      'bg-success-dark',
                      'bg-purple-500',
                      'bg-teal-500',
                      'bg-warning-dark',
                      'bg-error-dark',
                      'bg-indigo-500',
                    ];
                    const colorIdx = name.charCodeAt(0) % colors.length;
                    return (
                      <button
                        key={name}
                        onClick={() => toggleMember(name)}
                        className={`flex items-center gap-2 p-2.5 rounded-lg border-2 transition-all ${
                          selected
                            ? 'border-oceanBlue bg-oceanBlue/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${colors[colorIdx]}`}
                        >
                          {name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-deepBlue flex-1 text-left">{name}</span>
                        {selected && <CheckCircle2 size={16} className="text-oceanBlue" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setWizardStep(2)}
                  className="btn-primary flex items-center gap-2"
                >
                  下一步
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {wizardStep === 2 && (
            <div className="card animate-fade-in space-y-5">
              <h3 className="text-lg font-bold text-deepBlue flex items-center gap-2">
                <BookOpen size={20} className="text-oceanBlue" />
                事故描述
              </h3>

              <div>
                <label className="input-label">详细描述 <span className="text-error">*</span></label>
                <textarea
                  className="textarea-field h-40"
                  placeholder="请详细描述事故发生的经过、原因、造成的伤害或损失等..."
                  value={formData.description}
                  onChange={(e) => updateForm('description', e.target.value)}
                />
                <p className="text-xs text-gray-400 mt-1 text-right">{formData.description.length}/2000</p>
              </div>

              <div>
                <label className="input-label">关联行程/潜水日志</label>
                <select
                  className="select-field"
                  value={formData.relatedTrip}
                  onChange={(e) => updateForm('relatedTrip', e.target.value)}
                >
                  <option value="">无关联行程</option>
                  <option value="T006">T006 · 三亚蜈支洲岛潜 (2024-06-08)</option>
                  <option value="T005">T005 · 千岛湖淡水潜 (2024-06-01)</option>
                  <option value="T004">T004 · 舟山朱家尖船潜 (2024-05-25)</option>
                </select>
              </div>

              <div>
                <label className="input-label mb-2">即时处置措施</label>
                <div className="space-y-2">
                  {[
                    '现场急救处理',
                    '氧气瓶吸氧',
                    '送往医院检查',
                    '装备隔离检查',
                    '暂停相关活动',
                  ].map((measure, i) => (
                    <label key={i} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-oceanBlue/5 cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-oceanBlue"
                      />
                      <span className="text-sm text-gray-700">{measure}</span>
                    </label>
                  ))}
                </div>
                <textarea
                  className="textarea-field h-24 mt-3"
                  placeholder="其他处置措施或补充说明..."
                  value={formData.measures}
                  onChange={(e) => updateForm('measures', e.target.value)}
                />
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setWizardStep(1)}
                  className="btn-outline flex items-center gap-2"
                >
                  <ChevronLeft size={18} />
                  上一步
                </button>
                <button
                  onClick={() => setWizardStep(3)}
                  className="btn-primary flex items-center gap-2"
                >
                  下一步
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {wizardStep === 3 && (
            <div className="card animate-fade-in space-y-5">
              <h3 className="text-lg font-bold text-deepBlue flex items-center gap-2">
                <Camera size={20} className="text-oceanBlue" />
                证据上传
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div>
                  <label className="input-label mb-2">照片/视频证据</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-oceanBlue/50 hover:bg-oceanBlue/5 transition-all cursor-pointer">
                    <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-oceanBlue/10 flex items-center justify-center">
                      <Upload size={32} className="text-oceanBlue" />
                    </div>
                    <p className="font-semibold text-deepBlue mb-1">拖拽文件到此处</p>
                    <p className="text-sm text-gray-500 mb-3">或点击选择文件上传</p>
                    <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Camera size={14} /> JPG/PNG
                      </span>
                      <span className="flex items-center gap-1">
                        <Video size={14} /> MP4/MOV
                      </span>
                      <span>单个≤50MB</span>
                    </div>
                  </div>

                  <div className="mt-3 flex gap-2">
                    {['现场照片1.jpg', '装备特写.jpg'].map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-success/10 border border-success/20 flex-1"
                      >
                        <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                        <span className="text-xs text-gray-700 truncate flex-1">{f}</span>
                        <button className="text-gray-400 hover:text-error transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="input-label">目击者姓名</label>
                    <input
                      type="text"
                      placeholder="目击者姓名"
                      className="input-field"
                      value={formData.witnessName}
                      onChange={(e) => updateForm('witnessName', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="input-label">联系电话</label>
                    <input
                      type="tel"
                      placeholder="手机号码"
                      className="input-field"
                      value={formData.witnessPhone}
                      onChange={(e) => updateForm('witnessPhone', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="input-label">目击者证词</label>
                    <textarea
                      className="textarea-field h-28"
                      placeholder="请记录目击者对事件的描述..."
                      value={formData.witnessStatement}
                      onChange={(e) => updateForm('witnessStatement', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setWizardStep(2)}
                  className="btn-outline flex items-center gap-2"
                >
                  <ChevronLeft size={18} />
                  上一步
                </button>
                <button
                  onClick={() => setWizardStep(4)}
                  className="btn-primary flex items-center gap-2"
                >
                  下一步
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {wizardStep === 4 && (
            <div className="card animate-fade-in space-y-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                  <CheckCircle2 size={28} className="text-success" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-deepBlue">确认信息并提交</h3>
                  <p className="text-sm text-gray-500">请核对以下信息是否准确</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-lightBlue/50">
                <div className="flex gap-3">
                  <span className="text-sm text-gray-500 w-20 flex-shrink-0">事故类型:</span>
                  <span className="text-sm font-semibold text-deepBlue">{formData.type || '-'}</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-sm text-gray-500 w-20 flex-shrink-0">严重程度:</span>
                  <span
                    className={`text-sm font-semibold ${
                      formData.severity === '轻微'
                        ? 'text-success-dark'
                        : formData.severity === '中等'
                        ? 'text-warning-dark'
                        : formData.severity === '严重'
                        ? 'text-error-dark'
                        : ''
                    }`}
                  >
                    {formData.severity || '-'}
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="text-sm text-gray-500 w-20 flex-shrink-0">日期时间:</span>
                  <span className="text-sm font-semibold text-deepBlue">
                    {formData.date || '-'} {formData.time || ''}
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="text-sm text-gray-500 w-20 flex-shrink-0">发生地点:</span>
                  <span className="text-sm font-semibold text-deepBlue">{formData.location || '-'}</span>
                </div>
                <div className="flex gap-3 md:col-span-2">
                  <span className="text-sm text-gray-500 w-20 flex-shrink-0">涉事人员:</span>
                  <span className="text-sm font-semibold text-deepBlue">
                    {formData.involvedMembers.length > 0
                      ? formData.involvedMembers.join('、')
                      : '-'}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-gray-200">
                <p className="text-sm font-semibold text-deepBlue mb-2">事故描述</p>
                <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                  {formData.description || '（暂无描述）'}
                </p>
              </div>

              <div className="flex gap-2 items-center p-4 rounded-xl bg-warning/10 border border-warning/30">
                <AlertCircle size={22} className="text-warning flex-shrink-0" />
                <p className="text-sm text-gray-700">
                  提交后将自动通知安全总监进行调查，您可在
                  <span className="font-semibold text-oceanBlue mx-1">「事故追溯」</span>
                  中查看调查进度。
                </p>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setWizardStep(3)}
                  className="btn-outline flex items-center gap-2"
                >
                  <ChevronLeft size={18} />
                  返回修改
                </button>
                <button
                  onClick={() => {
                    alert('事故已成功上报！');
                    setShowReportedList(true);
                    setWizardStep(1);
                  }}
                  className="btn-success flex items-center gap-2"
                >
                  <CheckCircle2 size={18} />
                  确认提交
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="card animate-fade-in !p-0 overflow-hidden">
          <div className="table-container !rounded-none !border-0">
            <table className="w-full">
              <thead className="table-header">
                <tr>
                  <th className="table-cell font-medium">事故编号</th>
                  <th className="table-cell font-medium">类型</th>
                  <th className="table-cell font-medium">标题</th>
                  <th className="table-cell font-medium">严重程度</th>
                  <th className="table-cell font-medium">发生日期</th>
                  <th className="table-cell font-medium">状态</th>
                  <th className="table-cell font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {reportedIncidents.map((inc) => (
                  <tr key={inc.id} className="table-row cursor-pointer" onClick={onGoToTrace}>
                    <td className="table-cell font-mono text-sm text-oceanBlue font-semibold">
                      {inc.id}
                    </td>
                    <td className="table-cell">
                      <span className="badge-info">{inc.type}</span>
                    </td>
                    <td className="table-cell font-medium text-deepBlue">{inc.title}</td>
                    <td className="table-cell">
                      <span
                        className={
                          inc.severity === '轻微'
                            ? 'badge-success'
                            : inc.severity === '中等'
                            ? 'badge-warning'
                            : 'badge-error'
                        }
                      >
                        {inc.severity}
                      </span>
                    </td>
                    <td className="table-cell text-gray-600 text-sm">{inc.date}</td>
                    <td className="table-cell">
                      <span className={inc.statusColor}>{inc.status}</span>
                    </td>
                    <td className="table-cell">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onGoToTrace();
                        }}
                        className="px-3 py-1.5 rounded-lg text-sm text-oceanBlue hover:bg-oceanBlue/10 font-medium transition-colors"
                      >
                        查看详情
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function IncidentTraceTab() {
  const [selectedId, setSelectedId] = useState('INC-2024-003');
  const [completedCorrective, setCompletedCorrective] = useState<Record<string, boolean>>({
    c1: true,
    c2: false,
    c3: false,
  });

  const incidents = [
    {
      id: 'INC-2024-003',
      type: '装备故障',
      severity: '中等',
      date: '2024-06-10',
      location: '东海3号潜点',
      title: '调节器二级头漏气',
      involved: 2,
      progress: 60,
      status: '调查中',
      statusColor: 'badge-warning',
    },
    {
      id: 'INC-2024-002',
      type: '受伤',
      severity: '轻微',
      date: '2024-05-22',
      location: '三亚蜈支洲岛',
      title: '珊瑚割伤右前臂',
      involved: 1,
      progress: 100,
      status: '已解决',
      statusColor: 'badge-success',
    },
    {
      id: 'INC-2024-001',
      type: '虚惊事件',
      severity: '轻微',
      date: '2024-04-08',
      location: '俱乐部训练池',
      title: '深度警报误触发',
      involved: 1,
      progress: 100,
      status: '已关闭',
      statusColor: 'bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium',
    },
  ];

  const investigationSteps = [
    { title: '事故受理登记', time: '06-10 09:15', done: true, active: false },
    { title: '现场调查取证', time: '06-10 14:30', done: true, active: false },
    { title: '涉事人员问询', time: '06-11 10:00', done: true, active: false },
    { title: '专家技术分析', time: '进行中...', done: false, active: true },
    { title: '根因确定报告', time: '待开始', done: false, active: false },
    { title: '纠正措施落实', time: '待开始', done: false, active: false },
    { title: '经验教训归档', time: '待开始', done: false, active: false },
  ];

  const correctiveActions = [
    {
      id: 'c1',
      action: '更换所有同款调节器密封圈',
      owner: '李教练',
      deadline: '2024-06-18',
    },
    {
      id: 'c2',
      action: '全员装备检查流程再培训',
      owner: '张安全',
      deadline: '2024-06-25',
    },
    {
      id: 'c3',
      action: '修订装备采购标准',
      owner: '王经理',
      deadline: '2024-06-30',
    },
  ];

  const typePieData = {
    labels: ['受伤', '装备故障', '虚惊', '疾病', '其他'],
    datasets: [
      {
        data: [8, 5, 12, 3, 2],
        backgroundColor: [errorRed, coralOrange, warningAmber, teal, '#9CA3AF'],
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverOffset: 10,
      },
    ],
  };

  const severityTrendData = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
    datasets: [
      {
        label: '轻微',
        data: [3, 4, 2, 5, 3, 4],
        borderColor: successGreen,
        backgroundColor: 'rgba(34,197,94,0.1)',
        borderWidth: 2.5,
        tension: 0.4,
        fill: false,
        pointBackgroundColor: successGreen,
        pointRadius: 4,
      },
      {
        label: '中等',
        data: [1, 0, 2, 1, 1, 2],
        borderColor: warningAmber,
        backgroundColor: 'rgba(245,158,11,0.1)',
        borderWidth: 2.5,
        tension: 0.4,
        fill: false,
        pointBackgroundColor: warningAmber,
        pointRadius: 4,
      },
      {
        label: '严重',
        data: [0, 0, 0, 0, 1, 0],
        borderColor: errorRed,
        backgroundColor: 'rgba(239,68,68,0.1)',
        borderWidth: 2.5,
        tension: 0.4,
        fill: false,
        pointBackgroundColor: errorRed,
        pointRadius: 4,
      },
    ],
  };

  const monthBarData = {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
    datasets: [
      {
        label: '事故数',
        data: [4, 4, 4, 6, 5, 6],
        backgroundColor: [
          teal,
          teal,
          teal,
          coralOrange,
          warningAmber,
          coralOrange,
        ],
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 28,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { font: { family: "'Noto Sans SC'" } },
      },
      tooltip: {
        backgroundColor: deepBlue,
        titleFont: { family: "'Noto Sans SC'" },
        bodyFont: { family: "'Noto Sans SC'" },
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Noto Sans SC'" }, color: deepBlue },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(29,96,154,0.08)' },
        ticks: { font: { family: "'Noto Sans SC'" }, stepSize: 2 },
      },
    },
  };

  const selected = incidents.find((i) => i.id === selectedId)!;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="space-y-4">
          <h4 className="font-bold text-deepBlue flex items-center gap-2 px-1">
            <FileWarning size={18} className="text-coralOrange" />
            历史事故列表
          </h4>
          {incidents.map((inc) => (
            <div
              key={inc.id}
              onClick={() => setSelectedId(inc.id)}
              className={`card cursor-pointer transition-all animate-slide-up ${
                selectedId === inc.id
                  ? 'ring-2 ring-oceanBlue shadow-glow scale-[1.01]'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="badge-info">{inc.type}</span>
                  <span
                    className={
                      inc.severity === '轻微'
                        ? 'badge-success'
                        : inc.severity === '中等'
                        ? 'badge-warning'
                        : 'badge-error'
                    }
                  >
                    {inc.severity}
                  </span>
                </div>
                <span className={inc.statusColor}>{inc.status}</span>
              </div>
              <h5 className="font-bold text-deepBlue mb-2 line-clamp-1">{inc.title}</h5>
              <div className="text-xs text-gray-500 space-y-1 mb-3">
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  {inc.date} · {inc.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <Users size={12} />
                  涉事 {inc.involved} 人
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-500">调查进度</span>
                  <span className="font-bold text-oceanBlue">{inc.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      inc.progress === 100
                        ? 'bg-gradient-to-r from-success to-teal-500'
                        : 'bg-gradient-to-r from-oceanBlue to-coralOrange'
                    }`}
                    style={{ width: `${inc.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="xl:col-span-2 space-y-5">
          <div className="card animate-slide-up [animation-delay:100ms]">
            <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-100">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-sm text-oceanBlue font-bold">{selected.id}</span>
                  <span className="badge-info">{selected.type}</span>
                  <span
                    className={
                      selected.severity === '轻微'
                        ? 'badge-success'
                        : selected.severity === '中等'
                        ? 'badge-warning'
                        : 'badge-error'
                    }
                  >
                    {selected.severity}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-deepBlue">{selected.title}</h3>
              </div>
              <span className={selected.statusColor}>{selected.status}</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
              {[
                { label: '发生日期', value: selected.date, icon: <Calendar size={14} /> },
                { label: '发生地点', value: selected.location, icon: <MapPin size={14} /> },
                { label: '涉事人员', value: `${selected.involved}人`, icon: <Users size={14} /> },
                { label: '上报人', value: '李教练', icon: <User size={14} /> },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-lightBlue/50">
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    {item.icon}
                    {item.label}
                  </div>
                  <p className="font-semibold text-deepBlue text-sm">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-deepBlue mb-3 flex items-center gap-2">
                <Clock3 size={16} className="text-oceanBlue" />
                调查进度时间线
              </h4>
              <div className="relative pl-8">
                <div className="absolute left-[18px] top-2 bottom-2 w-0.5 bg-gray-200" />
                {investigationSteps.map((step, i) => (
                  <div key={i} className="relative mb-4 last:mb-0">
                    <div
                      className={`absolute -left-8 w-9 h-9 rounded-full flex items-center justify-center shadow-md ${
                        step.done
                          ? 'bg-success text-white'
                          : step.active
                          ? 'bg-oceanBlue text-white animate-pulse'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      {step.done ? <Check size={16} /> : step.active ? <Clock size={16} /> : i + 1}
                    </div>
                    <div
                      className={`ml-2 p-3 rounded-lg ${
                        step.done
                          ? 'bg-success/5 border border-success/20'
                          : step.active
                          ? 'bg-oceanBlue/5 border border-oceanBlue/30'
                          : 'bg-gray-50 border border-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p
                          className={`font-semibold ${
                            step.done || step.active ? 'text-deepBlue' : 'text-gray-400'
                          }`}
                        >
                          {step.title}
                        </p>
                        <span
                          className={`text-xs ${
                            step.active ? 'text-oceanBlue font-medium animate-pulse' : 'text-gray-400'
                          }`}
                        >
                          {step.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6 p-4 rounded-xl bg-error/5 border border-error/20">
              <h4 className="font-bold text-error-dark mb-2 flex items-center gap-2">
                <AlertTriangle size={16} />
                调查发现与根因分析
              </h4>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-deepBlue mb-1">🔍 直接原因</p>
                  <p className="text-gray-600 leading-relaxed pl-5">
                    调节器二级头密封圈在水下约28米处发生破裂，导致潜水员呼吸阻力增大，出现恐慌情绪。
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-deepBlue mb-1">🔧 间接原因</p>
                  <p className="text-gray-600 leading-relaxed pl-5">
                    该批次密封圈已使用超过18个月，超出建议更换周期；装备维护记录不完整，未按时进行年度全面检测。
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-deepBlue mb-1">💡 根本原因 (5-Why)</p>
                  <p className="text-gray-600 leading-relaxed pl-5">
                    采购的密封圈为非原厂替代件，材料耐温耐压性能不达标；装备维护SOP缺乏量化检查标准。
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-deepBlue mb-3 flex items-center gap-2">
                <ClipboardCheck size={16} className="text-success" />
                纠正措施清单
              </h4>
              <div className="space-y-2">
                {correctiveActions.map((item) => {
                  const done = completedCorrective[item.id];
                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border-2 flex items-center gap-4 cursor-pointer transition-all ${
                        done
                          ? 'border-success bg-success/5'
                          : 'border-gray-200 hover:border-oceanBlue/50'
                      }`}
                      onClick={() =>
                        setCompletedCorrective((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                    >
                      <div
                        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          done ? 'bg-success border-success' : 'border-gray-300'
                        }`}
                      >
                        {done && <Check size={14} className="text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-sm ${done ? 'text-gray-400 line-through' : 'text-deepBlue'}`}>
                          {item.action}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-gray-500">责任人</p>
                        <p className="text-sm font-semibold text-oceanBlue">{item.owner}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-gray-500">截止日期</p>
                        <p className={`text-sm font-semibold ${done ? 'text-success-dark' : 'text-warning-dark'}`}>
                          {item.deadline}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-oceanBlue/10 via-teal/10 to-coralOrange/10 border border-oceanBlue/20">
              <h4 className="font-bold text-deepBlue mb-2 flex items-center gap-2">
                <BookOpen size={16} className="text-oceanBlue" />
                经验教训总结
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                本次事故暴露出装备管理方面的系统性漏洞。<strong className="text-error-dark">非原厂配件使用</strong>和<strong className="text-error-dark">维护记录缺失</strong>是两大核心问题。
                建议：1) 严格执行原厂配件采购政策；2) 建立装备电子档案系统，自动提醒维护周期；3) 每月进行一次全员装备安全检查实操演练；4) 将装备检查纳入每次潜水前的buddy checklist必检项。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-coralOrange/10 flex items-center justify-center">
              <PieChartIcon size={18} className="text-coralOrange" />
            </div>
            <h4 className="font-bold text-deepBlue">事故类型分布</h4>
          </div>
          <div className="h-64">
            <Pie data={typePieData} options={{
              responsive: true,
              maintainAspectRatio: false,
              cutout: '60%',
              plugins: {
                legend: {
                  position: 'bottom' as const,
                  labels: { padding: 16, usePointStyle: true, pointStyle: 'circle', font: { family: "'Noto Sans SC'" } },
                },
                tooltip: { backgroundColor: deepBlue, titleFont: { family: "'Noto Sans SC'" }, bodyFont: { family: "'Noto Sans SC'" }, padding: 10, cornerRadius: 8 },
              },
            }} />
          </div>
        </div>

        <div className="card animate-slide-up [animation-delay:100ms]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center">
              <TrendingIcon size={18} className="text-warning" />
            </div>
            <h4 className="font-bold text-deepBlue">严重程度趋势</h4>
          </div>
          <div className="h-64">
            <Line data={severityTrendData} options={chartOptions} />
          </div>
        </div>

        <div className="card animate-slide-up [animation-delay:200ms]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center">
              <BarChart3Icon size={18} className="text-teal" />
            </div>
            <h4 className="font-bold text-deepBlue">月度事故统计</h4>
          </div>
          <div className="h-64">
            <Bar data={monthBarData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );

  function PieChartIcon(props: any) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" />
      </svg>
    );
  }
  function TrendingIcon(props: any) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22,7 13.5,15.5 8.5,10.5 2,17" /><polyline points="16,7 22,7 22,13" />
      </svg>
    );
  }
  function BarChart3Icon(props: any) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
      </svg>
    );
  }
}

function SafetyTrainingTab() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const trainingRecords = [
    {
      id: 'TR-001',
      name: '心肺复苏(CPR)标准认证培训',
      type: 'CPR',
      typeColor: 'bg-red-100 text-red-700',
      date: '2024-06-05',
      hours: 8,
      instructor: '王主任(市急救中心)',
      participants: 24,
      passRate: 95.8,
      status: 'completed',
      attendees: [
        { name: '张伟', passed: true, score: 92 },
        { name: '李明', passed: true, score: 88 },
        { name: '王芳', passed: true, score: 95 },
        { name: '赵强', passed: false, score: 58 },
        { name: '刘洋', passed: true, score: 90 },
      ],
      topics: ['基础生命支持(BLS)', 'AED使用', '人工呼吸', '气道异物梗阻处理'],
      materials: ['CPR操作手册.pdf', 'AED操作视频.mp4'],
    },
    {
      id: 'TR-002',
      name: '潜水氧气急救实操培训',
      type: '氧气',
      typeColor: 'bg-sky-100 text-sky-700',
      date: '2024-05-18',
      hours: 4,
      instructor: '张安全(安全总监)',
      participants: 18,
      passRate: 100,
      status: 'completed',
      attendees: [
        { name: '陈静', passed: true, score: 94 },
        { name: '杨帆', passed: true, score: 91 },
        { name: '黄磊', passed: true, score: 87 },
      ],
      topics: ['100%氧气供给系统', '面罩类型选择', 'DCS紧急给氧流程', '氧气安全操作规范'],
      materials: ['氧气急救操作指南.pdf'],
    },
    {
      id: 'TR-003',
      name: '水下救援技巧复训',
      type: '救援',
      typeColor: 'bg-orange-100 text-orange-700',
      date: '2024-04-22',
      hours: 6,
      instructor: '李教练',
      participants: 15,
      passRate: 93.3,
      status: 'completed',
      attendees: [
        { name: '周明', passed: true, score: 89 },
        { name: '吴敏', passed: true, score: 93 },
      ],
      topics: ['水面接近与控制', '拖拽与脱困技巧', '水下人工呼吸', '上岸转运'],
      materials: ['PADI救援潜水员手册.pdf'],
    },
    {
      id: 'TR-004',
      name: '减压病识别与处理专题',
      type: '减压病',
      typeColor: 'bg-purple-100 text-purple-700',
      date: '2024-06-15',
      hours: 3,
      instructor: '陈医生(高压氧科)',
      participants: 30,
      passRate: 0,
      status: 'upcoming',
      attendees: [],
      topics: ['DCS生理机制', '症状识别要点', '现场处理流程', '转运注意事项'],
      materials: [],
    },
  ];

  const quizQuestions = [
    {
      question: '减压病(DCS)的黄金治疗时间是发病后多久以内？',
      options: ['2小时', '6小时', '12小时', '24小时'],
      correct: 1,
    },
    {
      question: '以下哪种海洋生物伤害后严禁用淡水冲洗伤口？',
      options: ['珊瑚割伤', '鲨鱼咬伤', '水母蛰伤', '海胆刺伤'],
      correct: 2,
    },
    {
      question: '单人CPR时，成人胸外按压与人工呼吸的比例是？',
      options: ['15:2', '30:2', '30:1', '15:1'],
      correct: 1,
    },
  ];

  const calendarData = [
    { month: 1, items: [{ day: 15, type: '急救复训', done: true }] },
    { month: 2, items: [{ day: 20, type: '装备安全', done: true }] },
    { month: 3, items: [{ day: 10, type: 'CPR培训', done: true }] },
    { month: 4, items: [{ day: 22, type: '救援复训', done: true }] },
    { month: 5, items: [{ day: 18, type: '氧气急救', done: true }, { day: 30, type: '应急演练', done: true }] },
    { month: 6, items: [{ day: 5, type: 'CPR培训', done: true }, { day: 15, type: 'DCS专题', done: false }, { day: 28, type: '应急演练', done: false }] },
  ];
  const currentMonth = 6;

  const submitQuiz = () => {
    setQuizSubmitted(true);
  };
  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };
  const correctCount = quizQuestions.filter((q, i) => quizAnswers[i] === q.correct).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between animate-slide-up">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-oceanBlue to-teal flex items-center justify-center text-white shadow-lg">
            <GraduationCap size={26} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-deepBlue">安全培训管理</h3>
            <p className="text-sm text-gray-500">提升安全意识 · 防范安全风险</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          新增培训
        </button>
      </div>

      <div className="card animate-slide-up [animation-delay:100ms] !p-0 overflow-hidden">
        <div className="table-container !rounded-none !border-0">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                <th className="table-cell font-medium w-8"></th>
                <th className="table-cell font-medium">培训名称</th>
                <th className="table-cell font-medium">类型</th>
                <th className="table-cell font-medium">日期</th>
                <th className="table-cell font-medium">时长</th>
                <th className="table-cell font-medium">讲师</th>
                <th className="table-cell font-medium text-center">参训人数</th>
                <th className="table-cell font-medium text-center">通过率</th>
                <th className="table-cell font-medium">状态</th>
              </tr>
            </thead>
            <tbody>
              {trainingRecords.map((t) => (
                <>
                  <tr
                    key={t.id}
                    className="table-row cursor-pointer"
                    onClick={() => setExpandedRow(expandedRow === t.id ? null : t.id)}
                  >
                    <td className="table-cell">
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform ${expandedRow === t.id ? 'rotate-180' : ''}`}
                      />
                    </td>
                    <td className="table-cell font-semibold text-deepBlue">{t.name}</td>
                    <td className="table-cell">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${t.typeColor}`}>
                        {t.type}
                      </span>
                    </td>
                    <td className="table-cell text-gray-600 text-sm">{t.date}</td>
                    <td className="table-cell text-gray-600 text-sm">{t.hours}h</td>
                    <td className="table-cell text-gray-600 text-sm">{t.instructor}</td>
                    <td className="table-cell text-center font-semibold text-oceanBlue">{t.participants}</td>
                    <td className="table-cell text-center">
                      <span
                        className={`font-bold ${
                          t.passRate === 0
                            ? 'text-gray-400'
                            : t.passRate >= 95
                            ? 'text-success-dark'
                            : t.passRate >= 80
                            ? 'text-warning-dark'
                            : 'text-error-dark'
                        }`}
                      >
                        {t.passRate === 0 ? '-' : `${t.passRate}%`}
                      </span>
                    </td>
                    <td className="table-cell">
                      {t.status === 'completed' ? (
                        <span className="badge-success">已完成</span>
                      ) : (
                        <span className="badge-info">计划中</span>
                      )}
                    </td>
                  </tr>
                  {expandedRow === t.id && (
                    <tr className="animate-slide-down">
                      <td colSpan={9} className="!bg-lightBlue/30 !py-0">
                        <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
                          <div className="lg:col-span-1">
                            <h5 className="font-bold text-deepBlue mb-3 flex items-center gap-2 text-sm">
                              <Users size={14} className="text-oceanBlue" />
                              参训人员名单
                            </h5>
                            <div className="space-y-1.5 max-h-56 overflow-y-auto scrollbar-thin pr-2">
                              {t.attendees.length === 0 ? (
                                <p className="text-xs text-gray-400 py-3 text-center">培训未开始</p>
                              ) : (
                                t.attendees.map((a, i) => (
                                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white">
                                    <div className="flex items-center gap-2">
                                      <div
                                        className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                                          a.passed ? 'bg-success' : 'bg-error'
                                        }`}
                                      >
                                        {a.name.charAt(0)}
                                      </div>
                                      <span className="text-sm text-deepBlue font-medium">{a.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className={`text-sm font-bold ${a.passed ? 'text-success-dark' : 'text-error-dark'}`}>
                                        {a.score}
                                      </span>
                                      {a.passed ? <CheckCircle size={14} className="text-success" /> : <XCircle size={14} className="text-error" />}
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                          <div className="lg:col-span-1">
                            <h5 className="font-bold text-deepBlue mb-3 flex items-center gap-2 text-sm">
                              <BookOpen size={14} className="text-oceanBlue" />
                              培训主题覆盖
                            </h5>
                            <div className="space-y-2">
                              {t.topics.map((topic, i) => (
                                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-white">
                                  <CheckCircle2 size={14} className="text-success flex-shrink-0" />
                                  <span className="text-sm text-gray-700">{topic}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="lg:col-span-1">
                            <h5 className="font-bold text-deepBlue mb-3 flex items-center gap-2 text-sm">
                              <FileText size={14} className="text-oceanBlue" />
                              培训材料附件
                            </h5>
                            <div className="space-y-2">
                              {t.materials.length === 0 ? (
                                <p className="text-xs text-gray-400 py-3 text-center">暂无材料</p>
                              ) : (
                                t.materials.map((m, i) => (
                                  <a
                                    key={i}
                                    href="#"
                                    className="flex items-center gap-2 p-2.5 rounded-lg bg-white hover:bg-oceanBlue/5 border border-gray-100 transition-colors"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-oceanBlue/10 flex items-center justify-center text-oceanBlue flex-shrink-0">
                                      <FileText size={14} />
                                    </div>
                                    <span className="text-sm text-oceanBlue flex-1 truncate">{m}</span>
                                    <DownloadIcon size={14} className="text-gray-400" />
                                  </a>
                                ))
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-coralOrange/10 flex items-center justify-center">
              <HelpCircle size={22} className="text-coralOrange" />
            </div>
            <div>
              <h4 className="font-bold text-deepBlue">安全知识小测验</h4>
              <p className="text-xs text-gray-500">快速测试 · 3道选择题</p>
            </div>
            {quizSubmitted && (
              <div className={`ml-auto px-4 py-1.5 rounded-full font-bold text-sm flex items-center gap-1 ${
                correctCount === quizQuestions.length ? 'bg-success/10 text-success-dark' :
                correctCount >= 2 ? 'bg-warning/10 text-warning-dark' : 'bg-error/10 text-error-dark'
              }`}>
                {correctCount === quizQuestions.length ? <Star size={14} /> : <Award size={14} />}
                {correctCount}/{quizQuestions.length} 正确
              </div>
            )}
          </div>

          <div className="space-y-5">
            {quizQuestions.map((q, qi) => {
              const userAnswer = quizAnswers[qi];
              const isCorrect = quizSubmitted && userAnswer === q.correct;
              const isWrong = quizSubmitted && userAnswer !== undefined && userAnswer !== q.correct;
              return (
                <div key={qi} className={`p-4 rounded-xl transition-all ${
                  isCorrect ? 'bg-success/5 border-2 border-success/30' :
                  isWrong ? 'bg-error/5 border-2 border-error/30' : 'bg-lightBlue/30 border-2 border-transparent'
                }`}>
                  <p className="font-semibold text-deepBlue text-sm mb-3 flex items-start gap-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      quizSubmitted ? (isCorrect ? 'bg-success text-white' : isWrong ? 'bg-error text-white' : 'bg-oceanBlue/20 text-oceanBlue') : 'bg-oceanBlue/20 text-oceanBlue'
                    }`}>
                      {qi + 1}
                    </span>
                    {q.question}
                  </p>
                  <div className="space-y-2 pl-8">
                    {q.options.map((opt, oi) => {
                      const selected = userAnswer === oi;
                      const correctOpt = quizSubmitted && oi === q.correct;
                      const wrongOpt = quizSubmitted && selected && oi !== q.correct;
                      return (
                        <button
                          key={oi}
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qi]: oi }))}
                          className={`w-full text-left p-2.5 rounded-lg text-sm transition-all flex items-center gap-2 ${
                            correctOpt ? 'bg-success text-white font-medium' :
                            wrongOpt ? 'bg-error text-white font-medium' :
                            selected ? 'bg-oceanBlue text-white' : 'bg-white hover:bg-oceanBlue/5 border border-gray-100'
                          }`}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                            correctOpt ? 'bg-white/20' : wrongOpt ? 'bg-white/20' : selected ? 'bg-white/20' : 'bg-gray-100'
                          }`}>
                            {String.fromCharCode(65 + oi)}
                          </span>
                          {opt}
                          {correctOpt && <Check size={14} className="ml-auto" />}
                          {wrongOpt && <X size={14} className="ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex gap-3">
            {!quizSubmitted ? (
              <button
                onClick={submitQuiz}
                disabled={Object.keys(quizAnswers).length !== quizQuestions.length}
                className={`flex-1 py-2.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  Object.keys(quizAnswers).length !== quizQuestions.length
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-oceanBlue text-white hover:bg-deepBlue shadow-md active:scale-95'
                }`}
              >
                <CheckCircle2 size={16} />
                提交答案
              </button>
            ) : (
              <button
                onClick={resetQuiz}
                className="flex-1 btn-outline flex items-center justify-center gap-2"
              >
                <HelpCircle size={16} />
                重新测试
              </button>
            )}
          </div>
        </div>

        <div className="card animate-slide-up [animation-delay:100ms]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center">
                <Calendar size={22} className="text-teal" />
              </div>
              <div>
                <h4 className="font-bold text-deepBlue">年度培训计划日历</h4>
                <p className="text-xs text-gray-500">2024年度培训排期</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-gray-600">已完成</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-oceanBlue" />
                <span className="text-gray-600">计划中</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {calendarData.map((m, mi) => {
              const isCurrent = m.month === currentMonth;
              const done = m.items.filter((i) => i.done).length;
              const total = m.items.length;
              return (
                <div
                  key={mi}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    isCurrent ? 'border-oceanBlue bg-oceanBlue/5' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                      isCurrent ? 'bg-oceanBlue text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {m.month}月
                    </span>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${total === 0 ? 'bg-gray-200' : done === total ? 'bg-success' : 'bg-oceanBlue'}`}
                          style={{ width: `${total === 0 ? 0 : (done / total) * 100}%` }}
                        />
                      </div>
                    </div>
                    <span className={`text-xs font-semibold w-14 text-right ${
                      total === 0 ? 'text-gray-400' : done === total ? 'text-success-dark' : 'text-oceanBlue'
                    }`}>
                      {done}/{total}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pl-13">
                    {m.items.map((item, ii) => (
                      <div
                        key={ii}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 ${
                          item.done ? 'bg-success/10 text-success-dark' : 'bg-oceanBlue/10 text-oceanBlue'
                        }`}
                      >
                        <span className="font-bold">{item.day}日</span>
                        <span>{item.type}</span>
                        {item.done && <Check size={10} />}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-deepBlue/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-slide-up">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h4 className="font-bold text-xl text-deepBlue">新增培训记录</h4>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto scrollbar-thin">
              <div>
                <label className="input-label">培训名称 <span className="text-error">*</span></label>
                <input type="text" placeholder="请输入培训名称" className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">培训类型</label>
                  <select className="select-field">
                    <option>急救</option><option>CPR</option><option>氧气</option>
                    <option>救援</option><option>减压病</option><option>应急</option>
                  </select>
                </div>
                <div>
                  <label className="input-label">培训时长(小时)</label>
                  <input type="number" placeholder="8" className="input-field" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">培训日期</label>
                  <input type="date" className="input-field" />
                </div>
                <div>
                  <label className="input-label">培训讲师</label>
                  <input type="text" placeholder="讲师姓名" className="input-field" />
                </div>
              </div>
              <div>
                <label className="input-label">培训主题</label>
                <textarea className="textarea-field h-20" placeholder="请输入培训覆盖的主题，多个主题用逗号分隔..." />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
              <button onClick={() => setShowAddModal(false)} className="btn-outline">
                取消
              </button>
              <button
                onClick={() => { alert('培训已添加！'); setShowAddModal(false); }}
                className="btn-primary flex items-center gap-2"
              >
                <CheckCircle2 size={16} />
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  function DownloadIcon(props: any) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    );
  }
}

export default function Safety() {
  const [activeTab, setActiveTab] = useState<SafetyTab>('plans');

  const monthlyAccidents: number = 2;
  const pendingAccidents: number = 1;
  const monthlyTrainings: number = 3;
  const emergencyDrills: number = 2;

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 animate-slide-up">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2">安全管理</h1>
          <div className="flex items-center gap-3 text-gray-600">
            <span className="flex items-center gap-1.5">
              <Shield size={16} className="text-oceanBlue" />
              安全第一 · 预防为主
            </span>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('reports')}
          className="btn-secondary flex items-center gap-2 self-start md:self-auto shadow-md"
        >
          <Plus size={18} />
          上报事故
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="本月事故数"
          value={monthlyAccidents}
          icon={<AlertTriangle size={28} />}
          iconBg={monthlyAccidents === 0 ? 'bg-success/10' : monthlyAccidents <= 2 ? 'bg-warning/10' : 'bg-error/10'}
          iconColor={monthlyAccidents === 0 ? 'text-success' : monthlyAccidents <= 2 ? 'text-warning' : 'text-error'}
          valueColor={monthlyAccidents === 0 ? 'text-success' : monthlyAccidents <= 2 ? 'text-warning-dark' : 'text-error-dark'}
          delay="[animation-delay:100ms]"
        />
        <StatCard
          title="待处理事故数"
          value={pendingAccidents}
          icon={<FileWarning size={28} />}
          iconBg="bg-error/10"
          iconColor="text-error"
          valueColor="text-error-dark"
          pulse={pendingAccidents > 0}
          delay="[animation-delay:200ms]"
        />
        <StatCard
          title="本月培训场次"
          value={monthlyTrainings}
          icon={<GraduationCap size={28} />}
          iconBg="bg-oceanBlue/10"
          iconColor="text-oceanBlue"
          valueColor="text-oceanBlue"
          delay="[animation-delay:300ms]"
        />
        <StatCard
          title="应急预案演练次数"
          value={emergencyDrills}
          icon={<ClipboardCheck size={28} />}
          iconBg="bg-teal/10"
          iconColor="text-teal"
          valueColor="text-teal"
          delay="[animation-delay:400ms]"
        />
      </div>

      <div className="flex flex-wrap gap-2 animate-slide-up">
        <TabButton
          active={activeTab === 'plans'}
          onClick={() => setActiveTab('plans')}
          icon={<LifeBuoy size={18} />}
          label="应急预案"
        />
        <TabButton
          active={activeTab === 'reports'}
          onClick={() => setActiveTab('reports')}
          icon={<FileWarning size={18} />}
          label="事故上报"
        />
        <TabButton
          active={activeTab === 'trace'}
          onClick={() => setActiveTab('trace')}
          icon={<ClipboardCheck size={18} />}
          label="事故追溯"
        />
        <TabButton
          active={activeTab === 'training'}
          onClick={() => setActiveTab('training')}
          icon={<GraduationCap size={18} />}
          label="安全培训"
        />
      </div>

      {activeTab === 'plans' && <EmergencyPlansTab />}
      {activeTab === 'reports' && <IncidentReportTab onGoToTrace={() => setActiveTab('trace')} />}
      {activeTab === 'trace' && <IncidentTraceTab />}
      {activeTab === 'training' && <SafetyTrainingTab />}
    </div>
  );
}