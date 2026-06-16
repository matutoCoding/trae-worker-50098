import { useState, useMemo } from 'react';
import {
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileCheck,
  Plus,
  Eye,
  ThumbsUp,
  ThumbsDown,
  User,
  Calendar,
  Building2,
  Hash,
  ChevronRight,
  Upload,
  Send,
  BookOpen,
  Users,
  TrendingUp,
  Flame,
  Filter,
  X,
  Check,
  FileText,
  Bell,
  BadgeCheck,
  Timer,
  CalendarClock,
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { certificates, members } from '@/data/mockData';
import type { Certificate, CertificateStatus } from '@/data/mockData';

function cn(...inputs: unknown[]) {
  return twMerge(clsx(inputs));
}

type TabType = 'list' | 'review' | 'training';

interface TrainingRecord {
  id: string;
  courseName: string;
  memberName: string;
  instructorName: string;
  startDate: string;
  endDate: string;
  score: number;
  status: '培训中' | '已通过' | '未通过';
}

const trainingRecords: TrainingRecord[] = [
  { id: 'T001', courseName: 'OW开放水域潜水员', memberName: '陈静', instructorName: '张伟', startDate: '2024-05-18', endDate: '2024-05-22', score: 92, status: '已通过' },
  { id: 'T002', courseName: 'AOW进阶开放水域', memberName: '杨帆', instructorName: '李教练', startDate: '2024-06-25', endDate: '2024-06-30', score: 88, status: '已通过' },
  { id: 'T003', courseName: '救援潜水员', memberName: '赵磊', instructorName: '张教练', startDate: '2024-08-10', endDate: '2024-08-17', score: 95, status: '已通过' },
  { id: 'T004', courseName: '水下摄影专长', memberName: '孙艳', instructorName: '孙教练', startDate: '2024-12-10', endDate: '2024-12-18', score: 68, status: '未通过' },
  { id: 'T005', courseName: '高氧空气潜水员', memberName: '徐强', instructorName: '赵教练', startDate: '2025-05-01', endDate: '2025-05-10', score: 0, status: '培训中' },
  { id: 'T006', courseName: '深潜专长', memberName: '朱琳', instructorName: '陈教练', startDate: '2025-06-01', endDate: '2025-06-12', score: 85, status: '已通过' },
  { id: 'T007', courseName: '夜潜专长', memberName: '杨帆', instructorName: '王教练', startDate: '2024-09-20', endDate: '2024-09-28', score: 90, status: '已通过' },
  { id: 'T008', courseName: '潜水长DM', memberName: '胡晓东', instructorName: '赵教练', startDate: '2024-10-01', endDate: '2024-11-20', score: 93, status: '已通过' },
];

const statusConfig: Record<CertificateStatus, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  '待审核': { label: '待审核', className: 'bg-amber-100 text-amber-700', icon: Clock },
  '已通过': { label: '已通过', className: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  '已驳回': { label: '已驳回', className: 'bg-red-100 text-red-700', icon: XCircle },
  '已过期': { label: '已过期', className: 'bg-gray-100 text-gray-600', icon: AlertTriangle },
};

const certTypeColors: Record<string, string> = {
  'OW': 'bg-blue-500',
  'AOW': 'bg-cyan-500',
  'Rescue': 'bg-purple-500',
  'DiveMaster': 'bg-orange-500',
  'Instructor': 'bg-coralOrange',
  '高氧空气': 'bg-teal-500',
  '深潜': 'bg-indigo-500',
  '沉船潜水': 'bg-slate-600',
  '水下摄影': 'bg-pink-500',
  '夜潜': 'bg-deepBlue',
};

function getMemberAvatar(memberId: string, memberName: string) {
  const member = members.find((m) => m.id === memberId);
  return member?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(memberName)}`;
}

function calculateDaysUntilExpiry(expiryDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);
  const diff = expiry.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function calculateProgress(issueDate: string, expiryDate: string): number {
  const today = new Date().getTime();
  const issue = new Date(issueDate).getTime();
  const expiry = new Date(expiryDate).getTime();
  if (today >= expiry) return 100;
  if (today <= issue) return 0;
  return Math.round(((today - issue) / (expiry - issue)) * 100);
}

function getProgressColor(progress: number, daysLeft: number): string {
  if (daysLeft <= 0) return 'bg-gray-400';
  if (daysLeft <= 30) return 'bg-red-500';
  if (daysLeft <= 90) return 'bg-amber-500';
  if (progress >= 80) return 'bg-amber-400';
  return 'bg-gradient-to-r from-oceanBlue to-cyan-400';
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export default function Certifications() {
  const [activeTab, setActiveTab] = useState<TabType>('list');
  const [statusFilter, setStatusFilter] = useState<CertificateStatus | 'all'>('all');
  const [selectedCertForReview, setSelectedCertForReview] = useState<Certificate | null>(
    certificates.find((c) => c.status === '待审核') || null
  );
  const [reviewDecision, setReviewDecision] = useState<'approve' | 'reject'>('approve');
  const [reviewNotes, setReviewNotes] = useState('');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedCertDetail, setSelectedCertDetail] = useState<Certificate | null>(null);

  const stats = useMemo(() => {
    const pending = certificates.filter((c) => c.status === '待审核').length;
    const approved = certificates.filter((c) => c.status === '已通过').length;
    const expiring = certificates.filter((c) => {
      if (c.status === '已过期' || c.status === '已驳回') return false;
      const days = calculateDaysUntilExpiry(c.expiryDate);
      return days > 0 && days <= 30;
    }).length;
    const expired = certificates.filter((c) => c.status === '已过期').length;
    return { pending, approved, expiring, expired };
  }, []);

  const filteredCertificates = useMemo(() => {
    if (statusFilter === 'all') return certificates;
    return certificates.filter((c) => c.status === statusFilter);
  }, [statusFilter]);

  const pendingCerts = useMemo(() => certificates.filter((c) => c.status === '待审核'), []);

  const trainingStats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const thisMonthRecords = trainingRecords.filter((r) => {
      const start = new Date(r.startDate);
      return start.getMonth() === currentMonth && start.getFullYear() === currentYear;
    });
    const passedCount = trainingRecords.filter((r) => r.status === '已通过').length;
    const totalScored = trainingRecords.filter((r) => r.status !== '培训中').length;
    const avgPassRate = totalScored > 0 ? Math.round((passedCount / totalScored) * 100) : 0;
    const courseCount: Record<string, number> = {};
    trainingRecords.forEach((r) => {
      courseCount[r.courseName] = (courseCount[r.courseName] || 0) + 1;
    });
    const hotCourse = Object.entries(courseCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';
    return {
      thisMonthCount: thisMonthRecords.length,
      avgPassRate,
      hotCourse,
    };
  }, []);

  const handleStatCardClick = (filter: CertificateStatus | 'all') => {
    setActiveTab('list');
    setStatusFilter(filter);
  };

  const handleViewDetail = (cert: Certificate) => {
    setSelectedCertDetail(cert);
    setShowDetailModal(true);
  };

  const handleSubmitReview = () => {
    if (!selectedCertForReview) return;
    alert(`审核已提交：${reviewDecision === 'approve' ? '通过' : '驳回'}\n意见：${reviewNotes || '无'}`);
    setReviewNotes('');
  };

  return (
    <div className="min-h-screen bg-lightBlue p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-deepBlue flex items-center gap-3">
              <BadgeCheck className="w-9 h-9 text-oceanBlue" />
              资质认证
            </h1>
            <p className="text-gray-500 mt-1">管理会员潜水资质证书的审核与培训记录</p>
          </div>
          <button className="btn-primary flex items-center gap-2 shadow-lg shadow-oceanBlue/20">
            <Plus className="w-5 h-5" />
            提交认证
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            icon={Clock}
            title="待审核证书"
            value={stats.pending}
            gradient="from-amber-400 to-orange-500"
            badgeColor="bg-coralOrange text-white"
            onClick={() => handleStatCardClick('待审核')}
            clickable
            active={statusFilter === '待审核' && activeTab === 'list'}
          />
          <StatCard
            icon={CheckCircle2}
            title="已通过证书"
            value={stats.approved}
            gradient="from-green-400 to-emerald-600"
            badgeColor="bg-green-500 text-white"
            onClick={() => handleStatCardClick('已通过')}
            clickable
            active={statusFilter === '已通过' && activeTab === 'list'}
          />
          <StatCard
            icon={Timer}
            title="即将到期"
            value={stats.expiring}
            subtitle="30天内"
            gradient="from-sky-400 to-blue-600"
            badgeColor="bg-oceanBlue text-white"
            onClick={() => handleStatCardClick('all')}
            clickable
            active={false}
          />
          <StatCard
            icon={AlertTriangle}
            title="已过期证书"
            value={stats.expired}
            gradient="from-red-400 to-rose-600"
            badgeColor="bg-red-500 text-white"
            onClick={() => handleStatCardClick('已过期')}
            clickable
            active={statusFilter === '已过期' && activeTab === 'list'}
          />
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100 bg-gradient-to-r from-deepBlue/5 to-oceanBlue/5">
            <TabButton
              active={activeTab === 'list'}
              onClick={() => setActiveTab('list')}
              icon={FileCheck}
              label="认证列表"
            />
            <TabButton
              active={activeTab === 'review'}
              onClick={() => setActiveTab('review')}
              icon={Bell}
              label="审核流程"
              badge={stats.pending > 0 ? stats.pending : undefined}
            />
            <TabButton
              active={activeTab === 'training'}
              onClick={() => setActiveTab('training')}
              icon={BookOpen}
              label="培训记录"
            />
          </div>

          <div className="p-6">
            {activeTab === 'list' && (
              <CertListTab
                certificates={filteredCertificates}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                onViewDetail={handleViewDetail}
                onApprove={(cert) => {
                  setSelectedCertForReview(cert);
                  setReviewDecision('approve');
                  setActiveTab('review');
                }}
                onReject={(cert) => {
                  setSelectedCertForReview(cert);
                  setReviewDecision('reject');
                  setActiveTab('review');
                }}
              />
            )}
            {activeTab === 'review' && (
              <ReviewWorkflowTab
                pendingCerts={pendingCerts}
                selectedCert={selectedCertForReview}
                onSelectCert={setSelectedCertForReview}
                reviewDecision={reviewDecision}
                onDecisionChange={setReviewDecision}
                reviewNotes={reviewNotes}
                onNotesChange={setReviewNotes}
                onSubmit={handleSubmitReview}
              />
            )}
            {activeTab === 'training' && (
              <TrainingRecordsTab records={trainingRecords} stats={trainingStats} />
            )}
          </div>
        </div>
      </div>

      {showDetailModal && selectedCertDetail && (
        <DetailModal cert={selectedCertDetail} onClose={() => setShowDetailModal(false)} />
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  gradient,
  badgeColor,
  onClick,
  clickable,
  active,
}: {
  icon: typeof Award;
  title: string;
  value: number;
  subtitle?: string;
  gradient: string;
  badgeColor: string;
  onClick?: () => void;
  clickable?: boolean;
  active?: boolean;
}) {
  return (
    <div
      onClick={clickable ? onClick : undefined}
      className={cn(
        'card relative overflow-hidden group',
        clickable && 'cursor-pointer hover:-translate-y-1 transition-all duration-300',
        active && 'ring-2 ring-oceanBlue ring-offset-2'
      )}
    >
      <div className={cn('absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br opacity-20 blur-2xl', gradient)} />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={cn('w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg', gradient)}>
            <Icon className="w-6 h-6" />
          </div>
          {value > 0 && (
            <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-bold shadow-md', badgeColor)}>
              {value}
            </span>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-deepBlue">{value}</span>
            {subtitle && <span className="text-xs text-gray-400">{subtitle}</span>}
          </div>
        </div>
        {clickable && (
          <div className="mt-4 flex items-center text-xs text-oceanBlue font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            点击筛选 <ChevronRight className="w-3 h-3 ml-0.5" />
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof FileCheck;
  label: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium text-sm transition-all duration-200',
        active
          ? 'text-oceanBlue bg-white'
          : 'text-gray-500 hover:text-deepBlue hover:bg-white/50'
      )}
    >
      <Icon className={cn('w-4 h-4', active && 'text-oceanBlue')} />
      {label}
      {badge !== undefined && badge > 0 && (
        <span className="px-2 py-0.5 rounded-full text-xs bg-coralOrange text-white font-bold shadow-md">
          {badge}
        </span>
      )}
      {active && (
        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-oceanBlue to-cyan-400 rounded-full" />
      )}
    </button>
  );
}

function CertListTab({
  certificates,
  statusFilter,
  onStatusFilterChange,
  onViewDetail,
  onApprove,
  onReject,
}: {
  certificates: Certificate[];
  statusFilter: CertificateStatus | 'all';
  onStatusFilterChange: (s: CertificateStatus | 'all') => void;
  onViewDetail: (c: Certificate) => void;
  onApprove: (c: Certificate) => void;
  onReject: (c: Certificate) => void;
}) {
  const filterOptions: Array<{ key: CertificateStatus | 'all'; label: string }> = [
    { key: 'all', label: '全部' },
    { key: '待审核', label: '待审核' },
    { key: '已通过', label: '已通过' },
    { key: '已驳回', label: '已驳回' },
    { key: '已过期', label: '已过期' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">筛选状态：</span>
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => (
              <button
                key={opt.key}
                onClick={() => onStatusFilterChange(opt.key)}
                className={cn(
                  'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                  statusFilter === opt.key
                    ? 'bg-deepBlue text-white shadow-md shadow-deepBlue/20'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-400">
          共 <span className="font-bold text-deepBlue">{certificates.length}</span> 条记录
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {certificates.map((cert) => (
          <CertCard
            key={cert.id}
            cert={cert}
            onViewDetail={onViewDetail}
            onApprove={onApprove}
            onReject={onReject}
          />
        ))}
      </div>

      {certificates.length === 0 && (
        <div className="py-20 text-center text-gray-400">
          <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p>暂无符合条件的证书</p>
        </div>
      )}
    </div>
  );
}

function CertCard({
  cert,
  onViewDetail,
  onApprove,
  onReject,
}: {
  cert: Certificate;
  onViewDetail: (c: Certificate) => void;
  onApprove: (c: Certificate) => void;
  onReject: (c: Certificate) => void;
}) {
  const StatusIcon = statusConfig[cert.status].icon;
  const daysLeft = calculateDaysUntilExpiry(cert.expiryDate);
  const progress = calculateProgress(cert.issueDate, cert.expiryDate);
  const progressColor = getProgressColor(progress, daysLeft);
  const typeColor = certTypeColors[cert.type] || 'bg-oceanBlue';

  return (
    <div className="card hover:shadow-xl transition-all duration-300 group animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={getMemberAvatar(cert.memberId, cert.memberName)}
            alt={cert.memberName}
            className="w-11 h-11 rounded-full border-2 border-white shadow-md object-cover bg-lightBlue"
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-deepBlue">{cert.memberName}</h4>
            </div>
            <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium text-white mt-1 shadow-sm', typeColor)}>
              <Award className="w-3 h-3" />
              {cert.type}
            </span>
          </div>
        </div>
        <span className={cn('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium', statusConfig[cert.status].className)}>
          <StatusIcon className="w-3.5 h-3.5" />
          {statusConfig[cert.status].label}
        </span>
      </div>

      <div className="space-y-2 mb-4 p-3 bg-lightBlue/60 rounded-xl text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <Hash className="w-4 h-4 text-oceanBlue flex-shrink-0" />
          <span className="font-mono text-xs truncate">{cert.certNumber}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Building2 className="w-4 h-4 text-oceanBlue flex-shrink-0" />
          <span className="truncate">{cert.trainingCenter}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200/60">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-4 h-4 text-oceanBlue flex-shrink-0" />
            <div>
              <p className="text-[10px] text-gray-400">发证日期</p>
              <p className="text-xs font-medium">{formatDate(cert.issueDate)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <CalendarClock className="w-4 h-4 text-oceanBlue flex-shrink-0" />
            <div>
              <p className="text-[10px] text-gray-400">有效期至</p>
              <p className={cn('text-xs font-medium', daysLeft <= 30 && daysLeft > 0 && 'text-coralOrange', daysLeft <= 0 && 'text-red-500')}>
                {formatDate(cert.expiryDate)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-gray-500">有效进度</span>
          <span className={cn('font-bold', daysLeft <= 0 ? 'text-gray-400' : daysLeft <= 30 ? 'text-coralOrange' : 'text-oceanBlue')}>
            {daysLeft > 0 ? `剩余 ${daysLeft} 天` : '已过期'}
          </span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-all duration-500', progressColor)}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      {cert.rejectReason && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-xs text-red-600">
          <div className="flex items-start gap-1.5">
            <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <p><span className="font-bold">驳回原因：</span>{cert.rejectReason}</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          onClick={() => onViewDetail(cert)}
          className="flex-1 btn-outline text-sm py-2 px-3 flex items-center justify-center gap-1.5"
        >
          <Eye className="w-4 h-4" />
          查看详情
        </button>
        {cert.status === '待审核' && (
          <>
            <button
              onClick={() => onApprove(cert)}
              className="btn-success text-sm py-2 px-3 flex items-center justify-center gap-1.5"
              title="审核通过"
            >
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => onReject(cert)}
              className="btn-error text-sm py-2 px-3 flex items-center justify-center gap-1.5"
              title="驳回"
            >
              <ThumbsDown className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function ReviewWorkflowTab({
  pendingCerts,
  selectedCert,
  onSelectCert,
  reviewDecision,
  onDecisionChange,
  reviewNotes,
  onNotesChange,
  onSubmit,
}: {
  pendingCerts: Certificate[];
  selectedCert: Certificate | null;
  onSelectCert: (c: Certificate) => void;
  reviewDecision: 'approve' | 'reject';
  onDecisionChange: (d: 'approve' | 'reject') => void;
  reviewNotes: string;
  onNotesChange: (s: string) => void;
  onSubmit: () => void;
}) {
  const timelineSteps = [
    { title: '会员提交认证', date: selectedCert?.submitDate, done: true, icon: FileText },
    { title: '资料完整性检查', date: '自动校验通过', done: true, icon: CheckCircle2 },
    { title: '审核人审核中', date: '进行中', done: false, active: true, icon: User },
    { title: '审核结果通知', date: '待处理', done: false, icon: Send },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
      <div className="lg:col-span-3 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-deepBlue flex items-center gap-2">
            <Clock className="w-4 h-4 text-coralOrange" />
            待审核队列
          </h3>
          <span className="px-2 py-0.5 rounded-full text-xs bg-coralOrange text-white font-bold">
            {pendingCerts.length}
          </span>
        </div>
        {pendingCerts.length === 0 ? (
          <div className="card text-center text-gray-400 py-10">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-green-400" />
            <p className="text-sm">暂无待审核证书</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
            {pendingCerts.map((cert) => (
              <button
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                className={cn(
                  'w-full text-left p-4 rounded-xl border-2 transition-all duration-200',
                  selectedCert?.id === cert.id
                    ? 'border-oceanBlue bg-oceanBlue/5 shadow-md shadow-oceanBlue/10'
                    : 'border-gray-100 bg-white hover:border-oceanBlue/40 hover:bg-lightBlue/50'
                )}
              >
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={getMemberAvatar(cert.memberId, cert.memberName)}
                    alt={cert.memberName}
                    className="w-9 h-9 rounded-full object-cover bg-lightBlue"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-deepBlue text-sm truncate">{cert.memberName}</p>
                    <span className={cn('inline-block px-2 py-0.5 rounded text-[10px] font-medium text-white mt-0.5', certTypeColors[cert.type] || 'bg-oceanBlue')}>
                      {cert.type}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-gray-500 space-y-0.5">
                  <p className="flex items-center gap-1">
                    <Hash className="w-3 h-3" /> <span className="font-mono truncate">{cert.certNumber}</span>
                  </p>
                  <p className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> 提交于 {formatDate(cert.submitDate)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-5 space-y-6">
        <h3 className="font-bold text-deepBlue flex items-center gap-2">
          <Clock className="w-4 h-4 text-oceanBlue" />
          审核流程时间线
        </h3>
        {selectedCert ? (
          <div className="bg-gradient-to-br from-deepBlue via-oceanBlue to-blue-400 rounded-2xl p-6 text-white shadow-xl">
            <div className="relative">
              <div className="absolute left-[22px] top-2 bottom-2 w-0.5 bg-white/20" />
              <div className="space-y-6">
                {timelineSteps.map((step, idx) => {
                  const StepIcon = step.icon;
                  return (
                    <div key={idx} className="relative flex gap-4">
                      <div
                        className={cn(
                          'relative z-10 w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg',
                          step.done && !step.active && 'bg-green-400 text-white',
                          step.active && 'bg-white text-oceanBlue ring-4 ring-white/30 animate-pulse-slow',
                          !step.done && !step.active && 'bg-white/20 text-white/60'
                        )}
                      >
                        <StepIcon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 pt-1">
                        <p className={cn('font-bold', step.active ? 'text-yellow-300' : '')}>
                          {step.title}
                        </p>
                        <p className={cn('text-sm mt-0.5', step.done || step.active ? 'text-white/80' : 'text-white/40')}>
                          {step.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="card text-center text-gray-400 py-20">
            <User className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>请从左侧选择待审核证书</p>
          </div>
        )}

        {selectedCert && (
          <div className="card">
            <h4 className="font-bold text-deepBlue mb-4 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-oceanBlue" />
              证书详情摘要
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <DetailRow icon={User} label="会员姓名" value={selectedCert.memberName} />
              <DetailRow icon={Award} label="证书类型" value={selectedCert.type} />
              <DetailRow icon={Hash} label="证书编号" value={selectedCert.certNumber} mono />
              <DetailRow icon={Building2} label="培训机构" value={selectedCert.trainingCenter} />
              <DetailRow icon={User} label="签发教练" value={selectedCert.instructorName} />
              <DetailRow icon={Calendar} label="签发日期" value={formatDate(selectedCert.issueDate)} />
              <DetailRow icon={CalendarClock} label="有效期至" value={formatDate(selectedCert.expiryDate)} />
              <DetailRow icon={Calendar} label="提交日期" value={formatDate(selectedCert.submitDate)} />
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-4 space-y-6">
        <h3 className="font-bold text-deepBlue flex items-center gap-2">
          <Send className="w-4 h-4 text-oceanBlue" />
          审核表单
        </h3>
        {selectedCert ? (
          <div className="card space-y-5">
            <div>
              <label className="block text-sm font-bold text-deepBlue mb-3">审核结果</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => onDecisionChange('approve')}
                  className={cn(
                    'p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2',
                    reviewDecision === 'approve'
                      ? 'border-green-500 bg-green-50 text-green-700 shadow-md shadow-green-500/10'
                      : 'border-gray-200 text-gray-500 hover:border-green-300 hover:bg-green-50/50'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-full flex items-center justify-center', reviewDecision === 'approve' ? 'bg-green-500 text-white' : 'bg-gray-100')}>
                    <Check className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm">审核通过</span>
                </button>
                <button
                  onClick={() => onDecisionChange('reject')}
                  className={cn(
                    'p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2',
                    reviewDecision === 'reject'
                      ? 'border-red-500 bg-red-50 text-red-700 shadow-md shadow-red-500/10'
                      : 'border-gray-200 text-gray-500 hover:border-red-300 hover:bg-red-50/50'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-full flex items-center justify-center', reviewDecision === 'reject' ? 'bg-red-500 text-white' : 'bg-gray-100')}>
                    <X className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm">审核驳回</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-deepBlue mb-2">
                审核意见
                <span className={cn('ml-1', reviewDecision === 'reject' ? 'text-coralOrange' : 'text-gray-400')}>
                  {reviewDecision === 'reject' ? '*必填' : '（选填）'}
                </span>
              </label>
              <textarea
                value={reviewNotes}
                onChange={(e) => onNotesChange(e.target.value)}
                rows={4}
                placeholder={reviewDecision === 'reject' ? '请填写驳回原因，会员将收到此通知...' : '可以补充审核说明或给会员的建议...'}
                className="textarea-field"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-deepBlue mb-2">
                附件上传
                <span className="text-gray-400 ml-1">（选填）</span>
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-oceanBlue/50 hover:bg-lightBlue/30 transition-all cursor-pointer group">
                <Upload className="w-10 h-10 mx-auto text-gray-300 group-hover:text-oceanBlue mb-2 transition-colors" />
                <p className="text-sm text-gray-500">点击或拖拽文件到此处上传</p>
                <p className="text-xs text-gray-400 mt-1">支持 PDF, JPG, PNG 格式</p>
              </div>
            </div>

            <button
              onClick={onSubmit}
              className={cn(
                'w-full py-3 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all',
                reviewDecision === 'approve'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:shadow-green-500/30'
                  : 'bg-gradient-to-r from-red-500 to-rose-600 hover:shadow-red-500/30'
              )}
            >
              <Send className="w-5 h-5" />
              提交{reviewDecision === 'approve' ? '通过' : '驳回'}
            </button>
          </div>
        ) : (
          <div className="card text-center text-gray-400 py-20">
            <FileCheck className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>请选择待审核证书以填写审核意见</p>
          </div>
        )}
      </div>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof User;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Icon className="w-3 h-3" />
        {label}
      </div>
      <p className={cn('font-medium text-deepBlue truncate', mono && 'font-mono text-xs')}>{value}</p>
    </div>
  );
}

function TrainingRecordsTab({
  records,
  stats,
}: {
  records: TrainingRecord[];
  stats: { thisMonthCount: number; avgPassRate: number; hotCourse: string };
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-br from-oceanBlue to-cyan-400 opacity-20 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-oceanBlue to-cyan-400 text-white flex items-center justify-center shadow-lg">
              <Calendar className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">本月培训场次</p>
              <p className="text-3xl font-bold text-deepBlue">{stats.thisMonthCount}</p>
            </div>
          </div>
        </div>
        <div className="card relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 opacity-20 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 text-white flex items-center justify-center shadow-lg">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">平均通过率</p>
              <p className="text-3xl font-bold text-deepBlue">{stats.avgPassRate}%</p>
            </div>
          </div>
        </div>
        <div className="card relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-br from-coralOrange to-orange-500 opacity-20 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-coralOrange to-orange-500 text-white flex items-center justify-center shadow-lg">
              <Flame className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-500 font-medium">热门课程</p>
              <p className="text-xl font-bold text-deepBlue truncate">{stats.hotCourse}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="w-full">
          <thead className="table-header">
            <tr>
              <th className="px-5 py-4 text-left text-sm font-bold">课程名称</th>
              <th className="px-5 py-4 text-left text-sm font-bold">会员</th>
              <th className="px-5 py-4 text-left text-sm font-bold">教练</th>
              <th className="px-5 py-4 text-left text-sm font-bold">开始日期</th>
              <th className="px-5 py-4 text-left text-sm font-bold">结束日期</th>
              <th className="px-5 py-4 text-center text-sm font-bold">成绩</th>
              <th className="px-5 py-4 text-center text-sm font-bold">状态</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, idx) => (
              <tr key={r.id} className={cn('table-row', idx % 2 === 0 ? 'bg-white' : 'bg-lightBlue/30')}>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-oceanBlue to-cyan-400 text-white flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-deepBlue">{r.courseName}</span>
                  </div>
                </td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <img
                      src={getMemberAvatar(`M${idx}`, r.memberName)}
                      alt={r.memberName}
                      className="w-7 h-7 rounded-full object-cover bg-lightBlue"
                    />
                    <span className="text-gray-700">{r.memberName}</span>
                  </div>
                </td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-oceanBlue" />
                    <span className="text-gray-700">{r.instructorName}</span>
                  </div>
                </td>
                <td className="table-cell text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    {formatDate(r.startDate)}
                  </div>
                </td>
                <td className="table-cell text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <CalendarClock className="w-3.5 h-3.5 text-gray-400" />
                    {formatDate(r.endDate)}
                  </div>
                </td>
                <td className="table-cell text-center">
                  {r.status === '培训中' ? (
                    <span className="text-gray-400 text-sm">-</span>
                  ) : (
                    <span
                      className={cn(
                        'inline-block px-3 py-1 rounded-full text-sm font-bold',
                        r.score >= 85
                          ? 'bg-green-100 text-green-700'
                          : r.score >= 70
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-red-100 text-red-700'
                      )}
                    >
                      {r.score} 分
                    </span>
                  )}
                </td>
                <td className="table-cell text-center">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold',
                      r.status === '已通过' && 'bg-green-100 text-green-700',
                      r.status === '培训中' && 'bg-blue-100 text-oceanBlue',
                      r.status === '未通过' && 'bg-red-100 text-red-700'
                    )}
                  >
                    {r.status === '已通过' && <CheckCircle2 className="w-3 h-3" />}
                    {r.status === '培训中' && <Clock className="w-3 h-3" />}
                    {r.status === '未通过' && <XCircle className="w-3 h-3" />}
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DetailModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const StatusIcon = statusConfig[cert.status].icon;
  const daysLeft = calculateDaysUntilExpiry(cert.expiryDate);
  const progress = calculateProgress(cert.issueDate, cert.expiryDate);
  const progressColor = getProgressColor(progress, daysLeft);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deepBlue/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-deepBlue via-oceanBlue to-blue-500 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <img
              src={getMemberAvatar(cert.memberId, cert.memberName)}
              alt={cert.memberName}
              className="w-16 h-16 rounded-full border-4 border-white/30 shadow-xl object-cover bg-white"
            />
            <div>
              <h2 className="text-2xl font-bold">{cert.memberName}</h2>
              <p className="text-white/80 mt-1">
                {cert.type} 资质证书
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-6">
          <div className="flex items-center justify-between p-4 bg-lightBlue/60 rounded-xl">
            <span className={cn('inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold', statusConfig[cert.status].className)}>
              <StatusIcon className="w-5 h-5" />
              {statusConfig[cert.status].label}
            </span>
            <span className={cn('px-3 py-1.5 rounded-lg text-sm font-bold text-white', certTypeColors[cert.type] || 'bg-oceanBlue')}>
              {cert.type}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InfoCard icon={Hash} label="证书编号" value={cert.certNumber} mono />
            <InfoCard icon={Building2} label="发证机构" value={cert.trainingCenter} />
            <InfoCard icon={User} label="签发教练" value={cert.instructorName} />
            <InfoCard icon={Calendar} label="发证日期" value={formatDate(cert.issueDate)} />
            <InfoCard icon={CalendarClock} label="有效期至" value={formatDate(cert.expiryDate)} />
            <InfoCard icon={Calendar} label="提交日期" value={formatDate(cert.submitDate)} />
            {cert.reviewDate && (
              <InfoCard icon={Check} label="审核日期" value={formatDate(cert.reviewDate)} />
            )}
          </div>

          <div className="card bg-gradient-to-r from-lightBlue to-cyan-50">
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-deepBlue">有效期进度</span>
              <span
                className={cn(
                  'font-bold',
                  daysLeft <= 0
                    ? 'text-gray-500'
                    : daysLeft <= 30
                    ? 'text-coralOrange'
                    : 'text-oceanBlue'
                )}
              >
                {daysLeft > 0 ? `剩余 ${daysLeft} 天` : '已过期'}
              </span>
            </div>
            <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
              <div
                className={cn('h-full rounded-full transition-all', progressColor)}
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>{formatDate(cert.issueDate)}</span>
              <span>{progress}%</span>
              <span>{formatDate(cert.expiryDate)}</span>
            </div>
          </div>

          {cert.rejectReason && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <h4 className="font-bold text-red-700 flex items-center gap-2 mb-2">
                <XCircle className="w-5 h-5" />
                驳回原因
              </h4>
              <p className="text-red-600 text-sm leading-relaxed">{cert.rejectReason}</p>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button onClick={onClose} className="btn-outline">
              关闭
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Eye className="w-4 h-4" />
              下载证书
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Hash;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-1.5">
        <Icon className="w-3.5 h-3.5 text-oceanBlue" />
        {label}
      </div>
      <p className={cn('font-bold text-deepBlue', mono && 'font-mono text-sm')}>{value}</p>
    </div>
  );
}
