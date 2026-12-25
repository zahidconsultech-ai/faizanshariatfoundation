import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Scale,
  Wallet,
  HeartHandshake,
  Scissors,
  Building2,
  Video,
  Settings,
  Users,
  LogOut,
  Globe,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { ROLE_LABELS } from '../config/constants';
import Logo from '../components/common/Logo';
import Toast from '../components/common/Toast';
import AdminOverview from '../components/admin/AdminOverview';
import AdminFatawa from '../components/admin/AdminFatawa';
import AdminDonations from '../components/admin/AdminDonations';
import AdminApplications from '../components/admin/AdminApplications';
import AdminCourses from '../components/admin/AdminCourses';
import AdminProjects from '../components/admin/AdminProjects';
import AdminMedia from '../components/admin/AdminMedia';
import AdminSettings from '../components/admin/AdminSettings';
import AdminUsers from '../components/admin/AdminUsers';

const ALL_TABS = [
  { key: 'overview', ur: 'ڈیش بورڈ خلاصہ', en: 'Overview', icon: LayoutDashboard, roles: ['super_admin', 'mufti_editor', 'media_manager', 'women_courses_coord'] },
  { key: 'fatawa', ur: 'دارالافتاء فتاویٰ', en: 'Fatawa Queue', icon: Scale, roles: ['super_admin', 'mufti_editor'] },
  { key: 'donations', ur: 'عطیات و تصدیق', en: 'Donations', icon: Wallet, roles: ['super_admin'] },
  { key: 'applications', ur: 'فلاحی و علاج درخواستیں', en: 'Welfare Apps', icon: HeartHandshake, roles: ['super_admin'] },
  { key: 'courses', ur: 'خواتین کورسز رجسٹریشن', en: 'Women Courses', icon: Scissors, roles: ['super_admin', 'women_courses_coord'] },
  { key: 'projects', ur: 'منصوبے و پیش رفت', en: 'Projects', icon: Building2, roles: ['super_admin', 'media_manager'] },
  { key: 'media', ur: 'میڈیا و اعلانات', en: 'Media Posts', icon: Video, roles: ['super_admin', 'media_manager'] },
  { key: 'settings', ur: 'کاؤنٹرز و بینک سیٹنگز', en: 'Site Settings', icon: Settings, roles: ['super_admin'] },
  { key: 'users', ur: 'یوزرز و رولز', en: 'Users & Roles', icon: Users, roles: ['super_admin'] },
];

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const { isUr, toggleLang, t } = useLang();
  const navigate = useNavigate();

  const allowedTabs = useMemo(
    () => ALL_TABS.filter((tab) => tab.roles.includes(user?.role)),
    [user?.role]
  );

  const [activeTab, setActiveTab] = useState(
    user?.role === 'women_courses_coord' ? 'courses' : 'overview'
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const currentTab = allowedTabs.find((x) => x.key === activeTab) || allowedTabs[0];

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 z-40 flex w-64 flex-col bg-primary text-white transition-transform lg:static lg:translate-x-0 ${
          isUr ? 'right-0' : 'left-0'
        } ${
          sidebarOpen
            ? 'translate-x-0'
            : isUr
            ? 'translate-x-full'
            : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <Logo light />
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-white/10 px-4 py-3">
          <div className="text-sm font-bold text-gold-light">{user?.name}</div>
          <div className="text-xs text-white/75">
            {ROLE_LABELS[user?.role]?.[isUr ? 'ur' : 'en'] || user?.role}
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {allowedTabs.map((tab) => {
            const Icon = tab.icon;
            const active = currentTab?.key === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active ? 'bg-gold text-primary' : 'text-white/85 hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{t(tab.ur, tab.en)}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-white/10 p-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs text-gold-light hover:bg-white/10"
          >
            <ExternalLink className="h-4 w-4" />
            {t('عوامی ویب سائٹ دیکھیں', 'View Public Site')}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
          >
            <LogOut className="h-4 w-4" />
            {t('لاگ آؤٹ', 'Logout')}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-borderline bg-surface px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-borderline p-2 lg:hidden"
            >
              <Menu className="h-5 w-5 text-primary" />
            </button>
            <h1 className="text-lg font-bold text-primary sm:text-xl">
              {currentTab ? t(currentTab.ur, currentTab.en) : 'Admin'}
            </h1>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="btn-outline px-3 py-1.5 text-xs font-en"
          >
            <Globe className="h-3.5 w-3.5" />
            {isUr ? 'English' : 'اردو'}
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {currentTab?.key === 'overview' && (
            <AdminOverview role={user.role} onNavigate={setActiveTab} />
          )}
          {currentTab?.key === 'fatawa' && <AdminFatawa onNotify={notify} />}
          {currentTab?.key === 'donations' && <AdminDonations onNotify={notify} />}
          {currentTab?.key === 'applications' && <AdminApplications onNotify={notify} />}
          {currentTab?.key === 'courses' && <AdminCourses onNotify={notify} />}
          {currentTab?.key === 'projects' && (
            <AdminProjects onNotify={notify} canDelete={user.role === 'super_admin'} />
          )}
          {currentTab?.key === 'media' && <AdminMedia onNotify={notify} />}
          {currentTab?.key === 'settings' && <AdminSettings onNotify={notify} />}
          {currentTab?.key === 'users' && <AdminUsers onNotify={notify} />}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
