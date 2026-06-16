import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  ChevronDown,
  ChevronUp,
  Eye,
  Edit2,
  X,
  User,
  Phone,
  Mail,
  Calendar,
  MapPin,
  AlertCircle,
  Award,
  Clock,
  Heart,
  Activity,
  Star,
  TrendingUp,
  FileText,
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { members, certificates, diveLogs, type Member as MockMember, type DiverLevel } from '../data/mockData';

type Gender = '男' | '女';
type MemberStatus = '活跃' | '休眠' | '暂停';
type CertStatusDisplay = '正常' | '即将到期' | '已过期';

interface ExtendedMember extends MockMember {
  gender: Gender;
  age: number;
  status: MemberStatus;
  lastDiveDate: string;
}

interface LevelTimelineItem {
  level: DiverLevel;
  date: string;
  instructor: string;
  location: string;
}

const genders: Gender[] = ['男', '女'];
const statuses: MemberStatus[] = ['活跃', '休眠', '暂停', '活跃', '活跃', '活跃', '活跃', '休眠', '活跃', '活跃', '暂停', '活跃', '活跃', '活跃', '活跃'];
const ages = [32, 28, 35, 41, 26, 30, 45, 33, 24, 38, 36, 29, 27, 31, 34];
const lastDiveDates = [
  '2026-06-10', '2026-06-08', '2026-05-28', '2026-04-15', '2026-06-12',
  '2026-06-05', '2026-05-20', '2026-03-10', '2026-06-14', '2026-06-11',
  '2026-02-28', '2026-06-09', '2026-06-07', '2026-06-03', '2026-06-01',
];

const extendedMembers: ExtendedMember[] = members.map((m, i) => ({
  ...m,
  gender: genders[i % genders.length],
  age: ages[i],
  status: statuses[i],
  lastDiveDate: lastDiveDates[i],
}));

const levelColors: Record<DiverLevel, string> = {
  OW: 'bg-blue-100 text-oceanBlue border-blue-200',
  AOW: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Rescue: 'bg-amber-100 text-amber-700 border-amber-200',
  DiveMaster: 'bg-purple-100 text-purple-700 border-purple-200',
  Instructor: 'bg-rose-100 text-rose-700 border-rose-200',
};

const levelOrder: DiverLevel[] = ['OW', 'AOW', 'Rescue', 'DiveMaster', 'Instructor'];

const statusColors: Record<MemberStatus, string> = {
  活跃: 'bg-success-light text-success-dark',
  休眠: 'bg-gray-100 text-gray-600',
  暂停: 'bg-error-light text-error-dark',
};

function getCertStatusDisplay(expiryDate: string): CertStatusDisplay {
  const today = new Date('2026-06-17');
  const expiry = new Date(expiryDate);
  const diffDays = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return '已过期';
  if (diffDays <= 90) return '即将到期';
  return '正常';
}

const certBadgeColors: Record<CertStatusDisplay, string> = {
  正常: 'bg-success-light text-success-dark',
  即将到期: 'bg-warning-light text-warning-dark',
  已过期: 'bg-error-light text-error-dark',
};

function getMemberCerts(memberId: string) {
  return certificates.filter((c) => c.memberId === memberId);
}

function getOverallCertStatus(memberId: string): CertStatusDisplay {
  const certs = getMemberCerts(memberId);
  if (certs.length === 0) return '正常';
  const statuses = certs.map((c) => getCertStatusDisplay(c.expiryDate));
  if (statuses.includes('已过期')) return '已过期';
  if (statuses.includes('即将到期')) return '即将到期';
  return '正常';
}

function generateLevelTimeline(member: ExtendedMember): LevelTimelineItem[] {
  const idx = levelOrder.indexOf(member.level);
  const timeline: LevelTimelineItem[] = [];
  const baseDate = new Date(member.joinDate);
  const instructors = ['陈教练', '李教练', '张教练', '王教练', '赵教练'];
  const locations = ['蓝海潜水培训中心', '深蓝潜水学校', '海洋之星潜水俱乐部', '技术潜水国际', '国际潜水联盟'];

  for (let i = 0; i <= idx; i++) {
    const d = new Date(baseDate);
    d.setMonth(d.getMonth() + i * 3);
    timeline.push({
      level: levelOrder[i],
      date: d.toISOString().split('T')[0],
      instructor: instructors[i % instructors.length],
      location: locations[i % locations.length],
    });
  }
  return timeline;
}

function getInitials(name: string) {
  return name.slice(0, 1);
}

function getAvatarColor(name: string) {
  const colors = [
    'bg-oceanBlue',
    'bg-emerald-600',
    'bg-purple-600',
    'bg-amber-600',
    'bg-rose-600',
    'bg-cyan-600',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export default function Members() {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('全部');
  const [statusFilter, setStatusFilter] = useState<string>('全部');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [detailMember, setDetailMember] = useState<ExtendedMember | null>(null);

  const filteredMembers = useMemo(() => {
    return extendedMembers.filter((m) => {
      const matchSearch =
        m.name.includes(search) ||
        m.phone.includes(search) ||
        m.email.includes(search) ||
        m.id.toLowerCase().includes(search.toLowerCase());
      const matchLevel = levelFilter === '全部' || m.level === levelFilter;
      const matchStatus = statusFilter === '全部' || m.status === statusFilter;
      return matchSearch && matchLevel && matchStatus;
    });
  }, [search, levelFilter, statusFilter]);

  const levelOptions: string[] = ['全部', ...levelOrder];
  const statusOptions: string[] = ['全部', '活跃', '休眠', '暂停'];

  const memberCerts = detailMember ? getMemberCerts(detailMember.id) : [];
  const timeline = detailMember ? generateLevelTimeline(detailMember) : [];

  const memberDiveStats = useMemo(() => {
    if (!detailMember) return null;
    
    const memberLogs = diveLogs.filter(d => d.memberId === detailMember.id);
    const thisYearLogs = memberLogs.filter(d => d.date.startsWith('2026'));
    
    const buddySet = new Set<string>();
    memberLogs.forEach(log => {
      if (log.buddyName) buddySet.add(log.buddyName);
      if (log.guideName) buddySet.add(log.guideName);
    });
    
    return {
      totalDives: detailMember.totalDives,
      thisYearDives: thisYearLogs.length,
      avgMonthly: Math.max(1, Math.round(memberLogs.length / 18)),
      uniqueBuddies: buddySet.size,
    };
  }, [detailMember]);

  const displayStats = memberDiveStats || {
    totalDives: detailMember?.totalDives || 0,
    thisYearDives: 0,
    avgMonthly: 0,
    uniqueBuddies: 0,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-deepBlue">会员档案</h1>
          <p className="mt-1 text-gray-500">管理俱乐部会员信息、潜水记录与证书状态</p>
        </div>
        <button className="btn-primary flex items-center gap-2 shadow-md">
          <Plus size={18} />
          新增会员
        </button>
      </div>

      <div className="card">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="搜索会员姓名、电话、邮箱或编号..."
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <select
              className="select-field md:w-44"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
            >
              {levelOptions.map((opt) => (
                <option key={opt} value={opt}>
                  等级：{opt}
                </option>
              ))}
            </select>
            <select
              className="select-field md:w-40"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statusOptions.map((opt) => (
                <option key={opt} value={opt}>
                  状态：{opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="w-full">
          <thead className="table-header">
            <tr>
              <th className="table-cell w-10"></th>
              <th className="table-cell">会员信息</th>
              <th className="table-cell">等级</th>
              <th className="table-cell">总潜次</th>
              <th className="table-cell">最近潜水</th>
              <th className="table-cell">会员状态</th>
              <th className="table-cell">证书状态</th>
              <th className="table-cell text-right">操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-3">
                    <User size={48} className="text-gray-300" />
                    <div>未找到符合条件的会员</div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredMembers.map((member) => {
                const isExpanded = expandedRow === member.id;
                const certStatus = getOverallCertStatus(member.id);
                return (
                  <>
                    <tr
                      key={member.id}
                      className={`table-row cursor-pointer ${isExpanded ? 'bg-lightBlue/70' : ''}`}
                      onClick={() => setExpandedRow(isExpanded ? null : member.id)}
                    >
                      <td className="table-cell w-10">
                        <span className="flex items-center justify-center text-oceanBlue">
                          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white shadow-sm ${getAvatarColor(
                              member.name
                            )}`}
                          >
                            {getInitials(member.name)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-deepBlue">{member.name}</span>
                              <span className="text-xs text-gray-400">#{member.id}</span>
                            </div>
                            <div className="mt-0.5 flex items-center gap-3 text-xs text-gray-500">
                              <span className="inline-flex items-center gap-1">
                                <User size={12} />
                                {member.gender} · {member.age}岁
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Phone size={12} />
                                {member.phone}
                              </span>
                            </div>
                            <div className="mt-0.5 text-xs text-gray-400">
                              <Mail size={12} className="mr-1 inline" />
                              {member.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell">
                        <span
                          className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${levelColors[member.level]}`}
                        >
                          <Award size={12} className="mr-1" />
                          {member.level}
                        </span>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1.5">
                          <Activity size={15} className="text-oceanBlue" />
                          <span className="font-semibold text-deepBlue">{member.totalDives}</span>
                          <span className="text-xs text-gray-400">潜</span>
                        </div>
                      </td>
                      <td className="table-cell">
                        <div className="flex items-center gap-1.5 text-sm text-gray-600">
                          <Calendar size={14} className="text-gray-400" />
                          {member.lastDiveDate}
                        </div>
                      </td>
                      <td className="table-cell">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusColors[member.status]}`}
                        >
                          {member.status === '活跃' && <CheckCircle2 size={12} className="mr-1" />}
                          {member.status === '休眠' && <Clock size={12} className="mr-1" />}
                          {member.status === '暂停' && <XCircle size={12} className="mr-1" />}
                          {member.status}
                        </span>
                      </td>
                      <td className="table-cell">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${certBadgeColors[certStatus]}`}
                        >
                          {certStatus === '正常' && <Shield size={12} className="mr-1" />}
                          {certStatus === '即将到期' && <AlertTriangle size={12} className="mr-1" />}
                          {certStatus === '已过期' && <AlertCircle size={12} className="mr-1" />}
                          {certStatus}
                        </span>
                      </td>
                      <td className="table-cell" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1">
                          <button
                            className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-oceanBlue hover:bg-oceanBlue/10 transition-colors"
                            onClick={() => setDetailMember(member)}
                          >
                            <Eye size={14} />
                            详情
                          </button>
                          <button className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 transition-colors">
                            <Edit2 size={14} />
                            编辑
                          </button>
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="border-b border-gray-100 bg-lightBlue/30">
                        <td colSpan={8} className="px-6 py-5 animate-slide-down">
                          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-100">
                              <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                                <MapPin size={13} />
                                联系方式
                              </div>
                              <div className="space-y-1.5 text-sm">
                                <div className="flex items-center gap-2">
                                  <Phone size={14} className="text-oceanBlue" />
                                  <span>{member.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Mail size={14} className="text-oceanBlue" />
                                  <span className="truncate">{member.email}</span>
                                </div>
                              </div>
                            </div>
                            <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-100">
                              <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                                <Heart size={13} />
                                紧急联系人
                              </div>
                              <div className="space-y-1.5 text-sm">
                                <div>
                                  <span className="font-medium text-deepBlue">
                                    {member.emergencyContact.name}
                                  </span>
                                  <span className="ml-2 text-xs text-gray-400">
                                    ({member.emergencyContact.relationship})
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                  <Phone size={14} className="text-error" />
                                  <span>{member.emergencyContact.phone}</span>
                                </div>
                              </div>
                            </div>
                            <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-100">
                              <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                                <FileText size={13} />
                                医疗信息
                              </div>
                              <div className="space-y-1.5 text-sm">
                                <div>
                                  <span className="text-xs text-gray-400">慢性病：</span>
                                  {member.medicalInfo.chronicDiseases.length > 0 ? (
                                    <span className="text-amber-600">
                                      {member.medicalInfo.chronicDiseases.join('、')}
                                    </span>
                                  ) : (
                                    <span className="text-gray-400">无</span>
                                  )}
                                </div>
                                <div>
                                  <span className="text-xs text-gray-400">过敏史：</span>
                                  {member.medicalInfo.allergies.length > 0 ? (
                                    <span className="text-error-dark">
                                      {member.medicalInfo.allergies.join('、')}
                                    </span>
                                  ) : (
                                    <span className="text-gray-400">无</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="rounded-lg bg-white p-4 shadow-sm border border-gray-100">
                              <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                                <Award size={13} />
                                证书概览
                              </div>
                              <div className="space-y-1.5 text-sm">
                                <div className="flex items-center justify-between">
                                  <span className="text-gray-500">证书数量</span>
                                  <span className="font-semibold text-deepBlue">
                                    {getMemberCerts(member.id).length} 张
                                  </span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-gray-500">最近体检</span>
                                  <span className="text-gray-700">
                                    {member.medicalInfo.lastPhysicalDate}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {detailMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-deepBlue/50 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setDetailMember(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-gray-100 bg-gradient-to-r from-deepBlue to-oceanBlue px-7 py-5 text-white">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold shadow-md ring-2 ring-white/30 ${getAvatarColor(
                    detailMember.name
                  )}`}
                >
                  {getInitials(detailMember.name)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{detailMember.name}</h2>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-blue-100">
                    <span>#{detailMember.id}</span>
                    <span>·</span>
                    <span>
                      {detailMember.gender} · {detailMember.age}岁
                    </span>
                    <span>·</span>
                    <span>入会 {detailMember.joinDate}</span>
                  </div>
                </div>
              </div>
              <button
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                onClick={() => setDetailMember(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-7 space-y-7 scrollbar-thin">
              <div className="grid gap-5 lg:grid-cols-3">
                <div className="card lg:col-span-2">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-deepBlue">
                    <User size={18} className="text-oceanBlue" />
                    基本信息
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex gap-3">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-oceanBlue shrink-0">
                        <Phone size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">联系电话</div>
                        <div className="font-medium text-deepBlue">{detailMember.phone}</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-oceanBlue shrink-0">
                        <Mail size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">电子邮箱</div>
                        <div className="font-medium text-deepBlue">{detailMember.email}</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-oceanBlue shrink-0">
                        <Award size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">当前等级</div>
                        <span
                          className={`mt-0.5 inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${levelColors[detailMember.level]}`}
                        >
                          {detailMember.level}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-oceanBlue shrink-0">
                        <Calendar size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">最近潜水日期</div>
                        <div className="font-medium text-deepBlue">{detailMember.lastDiveDate}</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-oceanBlue shrink-0">
                        <Activity size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">总潜次</div>
                        <div className="font-medium text-deepBlue">{detailMember.totalDives} 潜</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-oceanBlue shrink-0">
                        <Star size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">会员状态</div>
                        <span
                          className={`mt-0.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[detailMember.status]}`}
                        >
                          {detailMember.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card bg-gradient-to-br from-deepBlue to-oceanBlue text-white border-none">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                    <TrendingUp size={18} />
                    潜水统计
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-xs text-blue-200">累计潜水</div>
                        <div className="text-3xl font-bold">{detailMember.totalDives}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-blue-200">次</div>
                      </div>
                    </div>
                    <div className="h-px bg-white/20" />
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-xs text-blue-200">本月潜水</div>
                        <div className="text-2xl font-bold">
                          {Math.max(1, Math.floor(Math.random() * 8) + 1)}
                        </div>
                      </div>
                      <div className="text-xs text-emerald-300">
                        ↑ {Math.floor(Math.random() * 30) + 10}%
                      </div>
                    </div>
                    <div className="h-px bg-white/20" />
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-xs text-blue-200">持有证书</div>
                        <div className="text-2xl font-bold">{memberCerts.length}</div>
                      </div>
                      <div className="text-xs text-blue-200">张</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-deepBlue">
                  <Award size={18} className="text-oceanBlue" />
                  潜水等级晋升时间线
                </h3>
                <div className="relative ml-3">
                  <div className="absolute left-3 top-1 h-full w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-rose-200" />
                  <div className="space-y-5">
                    {timeline.map((item, idx) => (
                      <div key={item.level} className="relative flex gap-4">
                        <div
                          className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-white shadow-md ${
                            idx === timeline.length - 1
                              ? 'bg-gradient-to-br from-coralOrange to-rose-500 text-white'
                              : 'bg-oceanBlue text-white'
                          }`}
                        >
                          <Star size={13} fill="currentColor" />
                        </div>
                        <div className="flex-1 pb-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${levelColors[item.level]}`}
                            >
                              {item.level}
                            </span>
                            <span className="text-sm text-gray-500">
                              <Calendar size={12} className="mr-1 inline" />
                              {item.date}
                            </span>
                            {idx === timeline.length - 1 && (
                              <span className="inline-flex items-center rounded-full bg-coralOrange/10 px-2 py-0.5 text-xs font-medium text-coralOrange">
                                当前等级
                              </span>
                            )}
                          </div>
                          <div className="mt-1.5 text-sm text-gray-600">
                            发证教练：{item.instructor}
                            <span className="mx-2 text-gray-300">|</span>
                            培训机构：{item.location}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-deepBlue">
                  <Shield size={18} className="text-oceanBlue" />
                  证书列表
                </h3>
                {memberCerts.length === 0 ? (
                  <div className="py-10 text-center text-gray-400">暂无证书记录</div>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-gray-100">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-lightBlue/60">
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-deepBlue">
                            证书类型
                          </th>
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-deepBlue">
                            证书编号
                          </th>
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-deepBlue">
                            发证日期
                          </th>
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-deepBlue">
                            有效期至
                          </th>
                          <th className="px-4 py-2.5 text-left text-xs font-semibold text-deepBlue">
                            状态
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {memberCerts.map((cert) => {
                          const display = getCertStatusDisplay(cert.expiryDate);
                          return (
                            <tr key={cert.id} className="border-t border-gray-100 hover:bg-lightBlue/30">
                              <td className="px-4 py-3 text-sm font-medium text-deepBlue">
                                {cert.type}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600 font-mono">
                                {cert.certNumber}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">{cert.issueDate}</td>
                              <td className="px-4 py-3 text-sm text-gray-600">{cert.expiryDate}</td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${certBadgeColors[display]}`}
                                >
                                  {display}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <div className="card">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-deepBlue">
                    <Heart size={18} className="text-error" />
                    紧急联系人
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-error/5 px-4 py-3">
                      <div>
                        <div className="text-xs text-gray-400">姓名</div>
                        <div className="font-semibold text-deepBlue">
                          {detailMember.emergencyContact.name}
                        </div>
                      </div>
                      <span className="rounded-full bg-error/10 px-2.5 py-0.5 text-xs font-medium text-error-dark">
                        {detailMember.emergencyContact.relationship}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-lg bg-gray-50 px-4 py-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-error text-white">
                        <Phone size={18} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">联系电话</div>
                        <div className="font-semibold text-deepBlue tracking-wide">
                          {detailMember.emergencyContact.phone}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-deepBlue">
                    <Activity size={18} className="text-oceanBlue" />
                    医疗信息
                  </h3>
                  <div className="space-y-3">
                    <div className="rounded-lg bg-amber-50 px-4 py-3">
                      <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-amber-700">
                        <AlertCircle size={13} />
                        慢性病
                      </div>
                      {detailMember.medicalInfo.chronicDiseases.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {detailMember.medicalInfo.chronicDiseases.map((d, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-amber-100 px-2 py-0.5 text-xs text-amber-700"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-400">无慢性病史</div>
                      )}
                    </div>
                    <div className="rounded-lg bg-rose-50 px-4 py-3">
                      <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-rose-700">
                        <AlertCircle size={13} />
                        过敏史
                      </div>
                      {detailMember.medicalInfo.allergies.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {detailMember.medicalInfo.allergies.map((a, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-rose-100 px-2 py-0.5 text-xs text-rose-700"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-400">无过敏史</div>
                      )}
                    </div>
                    <div className="rounded-lg bg-blue-50 px-4 py-3">
                      <div className="mb-1 text-xs font-medium text-oceanBlue">长期用药</div>
                      {detailMember.medicalInfo.medications &&
                      detailMember.medicalInfo.medications.length > 0 ? (
                        <div className="text-sm text-deepBlue">
                          {detailMember.medicalInfo.medications.join('、')}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-400">无</div>
                      )}
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
                      <span className="text-sm text-gray-500">最近体检日期</span>
                      <span className="text-sm font-medium text-deepBlue">
                        {detailMember.medicalInfo.lastPhysicalDate}
                      </span>
                    </div>
                    {detailMember.medicalInfo.notes && (
                      <div className="rounded-lg border border-gray-200 bg-white px-4 py-3">
                        <div className="mb-1 text-xs text-gray-400">备注</div>
                        <div className="text-sm text-gray-600">
                          {detailMember.medicalInfo.notes}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-deepBlue">
                  <TrendingUp size={18} className="text-oceanBlue" />
                  历史潜水统计
                </h3>
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Activity size={13} className="text-oceanBlue" />
                      总潜次
                    </div>
                    <div className="mt-2 flex items-end gap-1">
                      <span className="text-3xl font-bold text-deepBlue">
                        {detailMember.totalDives}
                      </span>
                      <span className="mb-1 text-xs text-gray-400">次</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <TrendingUp size={13} className="text-emerald-600" />
                      本年潜水
                    </div>
                    <div className="mt-2 flex items-end gap-1">
                      <span className="text-3xl font-bold text-emerald-600">
                        {displayStats.thisYearDives}
                      </span>
                      <span className="mb-1 text-xs text-gray-400">次</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar size={13} className="text-purple-600" />
                      平均每月
                    </div>
                    <div className="mt-2 flex items-end gap-1">
                      <span className="text-3xl font-bold text-purple-600">
                        {displayStats.avgMonthly}
                      </span>
                      <span className="mb-1 text-xs text-gray-400">次</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Star size={13} className="text-amber-600" />
                      潜伴记录
                    </div>
                    <div className="mt-2 flex items-end gap-1">
                      <span className="text-3xl font-bold text-amber-600">
                        {displayStats.uniqueBuddies}
                      </span>
                      <span className="mb-1 text-xs text-gray-400">人</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 bg-gray-50 px-7 py-4">
              <button
                className="btn-outline px-5 py-2"
                onClick={() => setDetailMember(null)}
              >
                关闭
              </button>
              <button className="btn-primary px-5 py-2 inline-flex items-center gap-2">
                <Edit2 size={16} />
                编辑资料
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
