import { useEffect, useState } from 'react';
import {
  Scale,
  Wallet,
  HeartHandshake,
  Scissors,
  Video,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { formatPKR } from '../../config/constants';
import { CardSkeleton } from '../common/Skeleton';

export default function AdminOverview({ role, onNavigate }) {
  const { t } = useLang();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/dashboard/overview', { auth: true })
      .then((data) => setStats(data.stats || {}))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CardSkeleton count={4} className="h-28" />
      </div>
    );
  }

  // Strictly isolated overview for Women's Courses Coordinator
  if (role === 'women_courses_coord') {
    const courseCards = [
      { label: t('زیرِ التواء رجسٹریشنز', 'Pending Registrations'), val: stats.pendingCourses || 0, icon: Scissors, tab: 'courses' },
      { label: t('داخل شدہ طالبات', 'Enrolled Students'), val: stats.enrolledCourses || 0, icon: CheckCircle2, tab: 'courses' },
      { label: t('مکمل شدہ', 'Completed'), val: stats.completedCourses || 0, icon: CheckCircle2, tab: 'courses' },
      { label: t('کل رجسٹریشنز', 'Total Registrations'), val: stats.totalCourses || 0, icon: Scissors, tab: 'courses' },
    ];
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-gold/50 bg-gold-soft/60 p-5 text-sm text-primary">
          {t(
            'آپ کو خواتین ووکیشنل کورسز کے مخصوص اور محفوظ ڈیش بورڈ تک رسائی حاصل ہے۔',
            'You are viewing the strictly isolated Women’s Vocational Courses dashboard.'
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courseCards.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => onNavigate(c.tab)}
                className="card-surface p-5 text-right transition hover:border-gold"
              >
                <Icon className="mb-2 h-6 w-6 text-gold" />
                <div className="font-latin text-3xl font-extrabold text-primary">{c.val}</div>
                <div className="text-sm font-semibold text-muted">{c.label}</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const cards = [
    { label: t('زیرِ التواء فتاویٰ', 'Pending Fatawa'), val: stats.pendingFatawa || 0, icon: Scale, tab: 'fatawa', show: ['super_admin', 'mufti_editor'].includes(role) },
    { label: t('شائع شدہ فتاویٰ', 'Published Fatawa'), val: stats.publishedFatawa || 0, icon: CheckCircle2, tab: 'fatawa', show: ['super_admin', 'mufti_editor'].includes(role) },
    { label: t('تصدیق طلب عطیات', 'Unverified Donations'), val: stats.pendingDonations || 0, icon: Wallet, tab: 'donations', show: role === 'super_admin' },
    { label: t('نئی فلاحی درخواستیں', 'New Welfare Apps'), val: stats.newApplications || 0, icon: HeartHandshake, tab: 'applications', show: role === 'super_admin' },
    { label: t('کورس رجسٹریشنز (نئی)', 'Pending Course Regs'), val: stats.pendingCourses || 0, icon: Scissors, tab: 'courses', show: role === 'super_admin' },
    { label: t('شائع شدہ میڈیا پوسٹس', 'Published Media'), val: stats.publishedMedia || 0, icon: Video, tab: 'media', show: ['super_admin', 'media_manager'].includes(role) },
    { label: t('فعال منصوبے', 'Active Projects'), val: stats.activeProjects || 0, icon: Building2, tab: 'projects', show: ['super_admin', 'media_manager'].includes(role) },
    { label: t('تصدیق شدہ کل عطیات (PKR)', 'Verified Donations (PKR)'), val: formatPKR(stats.verifiedDonationsTotal || 0), icon: Wallet, tab: 'donations', show: role === 'super_admin' },
  ].filter((c) => c.show);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <button
            key={c.label}
            type="button"
            onClick={() => onNavigate(c.tab)}
            className="card-surface p-5 text-right transition hover:border-gold hover:shadow-soft"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gold-soft text-gold">
              <Icon className="h-5 w-5" />
            </div>
            <div className="font-latin text-2xl font-extrabold text-primary">{c.val}</div>
            <div className="mt-1 text-xs font-semibold text-muted">{c.label}</div>
          </button>
        );
      })}
    </div>
  );
}
