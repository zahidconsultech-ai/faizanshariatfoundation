import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Users,
  Layers,
  Home,
  Calendar,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Award,
  Sparkles,
  PlayCircle,
  Newspaper,
  Megaphone,
  MapPin,
} from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { useSettings } from '../context/SettingsContext';
import { formatPKR, formatWhatsappHref } from '../config/constants';
import DeptIcon from '../components/common/DeptIcon';
import FatwaCard from '../components/fatwa/FatwaCard';
import FatwaModal from '../components/fatwa/FatwaModal';
import StatusBadge from '../components/common/StatusBadge';
import Toast from '../components/common/Toast';
import { CardSkeleton } from '../components/common/Skeleton';

export default function HomePage() {
  const { isUr, t } = useLang();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const ArrowIcon = isUr ? ArrowLeft : ArrowRight;

  const [departments, setDepartments] = useState([]);
  const [fatawa, setFatawa] = useState([]);
  const [projects, setProjects] = useState([]);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFatwa, setActiveFatwa] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let mounted = true;
    Promise.allSettled([
      apiRequest('/departments'),
      apiRequest('/fatawa?limit=6'),
      apiRequest('/projects?featured=true'),
      apiRequest('/media?limit=3'),
    ]).then(([deptRes, fatwaRes, projRes, mediaRes]) => {
      if (!mounted) return;
      if (deptRes.status === 'fulfilled') setDepartments(deptRes.value.departments || []);
      if (fatwaRes.status === 'fulfilled') setFatawa(fatwaRes.value.fatawa || []);
      if (projRes.status === 'fulfilled') setProjects(projRes.value.projects || []);
      if (mediaRes.status === 'fulfilled') setMedia(mediaRes.value.posts || []);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleFatwaSearch = (e) => {
    e.preventDefault();
    navigate(`/darul-ifta?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const impactStats = [
    {
      icon: Users,
      value: `${formatPKR(settings.fatwaSubscribers || 30000)}+`,
      label: t('فتویٰ سبسکرائبرز', 'Fatwa Subscribers'),
      sub: t('واٹس ایپ کے ذریعے رہنمائی', 'Via WhatsApp Broadcast'),
    },
    {
      icon: Layers,
      value: `${settings.activeDepartmentsCount || 10}`,
      label: t('فعال شعبہ جات', 'Active Departments'),
      sub: t('علمی، اصلاحی اور فلاحی', 'Religious & Humanitarian'),
    },
    {
      icon: Home,
      value: `${settings.housesBuilt || 8}+`,
      label: t('علماء کے لیے تعمیر شدہ گھر', 'Scholar Houses Built'),
      sub: t('ہدف: سالانہ کم از کم 1 گھر', 'Goal: 1+ house/year'),
    },
    {
      icon: Calendar,
      value: `${settings.yearEstablished || 2015}`,
      label: t('سالِ تاسیس', 'Year Established'),
      sub: t('9 جولائی 2015ء (21 رمضان)', '9 July 2015 (21 Ramadan)'),
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-primary text-white">
        <div className="islamic-pattern absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-emerald-brand/60 px-4 py-1.5 text-xs font-semibold text-gold-light">
              <Award className="h-4 w-4 text-gold" />
              <span>
                {t(
                  'زیرِ سرپرستی: مفتی محمد اظہر مدنی (رئیس دارالافتاء فیضانِ شریعت)',
                  'Patron: Mufti Muhammad Azhar Madani (Head of Dar-ul-Ifta)'
                )}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t('فیضانِ شریعت فاؤنڈیشن پاکستان', 'Faizane Shariat Foundation Pakistan')}
            </h1>

            <p className="max-w-2xl text-base text-white/85 sm:text-lg">
              {t(
                'مستند شرعی رہنمائی، خدمتِ سادات، علم و علماء کی خدمت، مفت علاج، خواتین کی خود کفالت اور فلاحی منصوبوں کا ایک قابلِ اعتماد اور شفاف پلیٹ فارم۔',
                'A trusted non-profit serving Islam and humanity through authentic Fatawa, Sadaat care, education, scholar housing, free healthcare, and women’s empowerment.'
              )}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/darul-ifta?tab=ask" className="btn-gold px-6 py-3 text-base">
                {t('فتویٰ پوچھیں', 'Ask a Fatwa')}
              </Link>
              <Link
                to="/donate"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/70 bg-white/10 px-6 py-3 text-base font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                {t('تعاون کریں', 'Donate / Support')}
              </Link>
              <a
                href={formatWhatsappHref(settings.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F8A4C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#19733F]"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="font-latin">{settings.whatsappNumber}</span>
              </a>
            </div>
          </div>

          {/* Right Trust Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-gold/40 bg-emerald-brand/55 p-6 shadow-2xl backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-sm font-bold text-gold-light">
                  {t('نمایاں جاری منصوبہ', 'Featured Active Campaign')}
                </span>
                <Sparkles className="h-5 w-5 text-gold" />
              </div>
              <h2 className="text-xl font-bold">
                {t('فیضانِ شریعت مرکزی کمپلیکس، لاہور', 'Lahore Central Complex')}
              </h2>
              <p className="mt-2 text-sm text-white/80">
                {t(
                  'دارالافتاء، لائبریری، میڈیا اسٹوڈیو اور فلاحی شعبوں کا ایک جامع مرکز — اس صدقہ جاریہ میں اپنا حصہ شامل کریں۔',
                  'A unified center for Dar-ul-Ifta, library, studio, and welfare services.'
                )}
              </p>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-gold-light">
                  <span>{t('تکمیل کی پیش رفت', 'Progress')}</span>
                  <span className="font-latin font-bold">{settings.lahoreCenterProgress || 22}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-gold to-gold-light transition-all duration-700"
                    style={{ width: `${Math.min(100, settings.lahoreCenterProgress || 22)}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <Link
                  to="/projects"
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-center font-semibold hover:bg-white/20"
                >
                  {t('تمام منصوبے دیکھیں', 'View Projects')}
                </Link>
                <Link
                  to="/donate?purpose=لاہور مرکز"
                  className="rounded-xl bg-gold px-3 py-2.5 text-center font-bold text-primary hover:bg-gold-light"
                >
                  {t('مرکز میں تعاون', 'Support Complex')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC IMPACT COUNTERS */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 relative z-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {impactStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="card-surface flex flex-col items-center p-5 text-center transition hover:border-gold"
              >
                <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-primary">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <div className="font-latin text-2xl font-extrabold text-primary sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-bold text-ink">{stat.label}</div>
                <div className="text-xs text-muted">{stat.sub}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. DAR-UL-IFTA HIGHLIGHT */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-gold">
              {t('دارالافتاء فیضانِ شریعت', 'Dar-ul-Ifta Highlight')}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
              {t('تازہ ترین شائع شدہ فتاویٰ', 'Latest Published Fatawa')}
            </h2>
          </div>
          <Link to="/darul-ifta" className="btn-outline w-fit text-xs">
            {t('تمام فتاویٰ دیکھیں', 'Browse All Fatawa')}
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleFatwaSearch} className="mt-6 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                'مسئلہ تلاش کریں (مثلاً: زکوٰۃ، قربانی، نکاح، میراث، آن لائن کاروبار...)',
                'Search Fatawa (e.g., Zakat, Qurbani, Nikah, Inheritance...)'
              )}
              className="field-input pr-11"
            />
          </div>
          <button type="submit" className="btn-primary px-6">
            {t('تلاش کریں', 'Search')}
          </button>
        </form>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <CardSkeleton count={6} className="h-44" />
          ) : fatawa.length ? (
            fatawa.map((fatwa) => (
              <FatwaCard key={fatwa._id} fatwa={fatwa} onOpen={setActiveFatwa} />
            ))
          ) : (
            <div className="card-surface col-span-full p-8 text-center text-muted">
              {t(
                'ابھی کوئی شائع شدہ فتویٰ موجود نہیں۔ seed.js چلا کر یا ایڈمن پینل سے فتاویٰ شامل کریں۔',
                'No published Fatawa yet. Run seed.js or publish from the Admin Panel.'
              )}
            </div>
          )}
        </div>

        {/* WhatsApp Broadcast Invite */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold/50 bg-gold-soft/70 px-6 py-5 sm:flex-row">
          <div>
            <h3 className="text-lg font-bold text-primary">
              {t('واٹس ایپ فتاویٰ براڈکاسٹ میں شامل ہوں', 'Join WhatsApp Fatwa Broadcast')}
            </h3>
            <p className="text-sm text-muted">
              {t(
                '30,000+ افراد کی طرح روزانہ مستند شرعی مسائل اور فتاویٰ اپنے واٹس ایپ پر حاصل کریں۔',
                'Receive daily authentic Islamic rulings directly on WhatsApp alongside 30,000+ subscribers.'
              )}
            </p>
          </div>
          <a
            href={`${formatWhatsappHref(settings.whatsappNumber)}?text=${encodeURIComponent(
              'السلام علیکم! برائے مہربانی مجھے فیضانِ شریعت فاؤنڈیشن کے فتاویٰ گروپ / براڈکاسٹ میں شامل کر لیں۔'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1F8A4C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#19733F]"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="font-latin">{settings.whatsappNumber}</span>
          </a>
        </div>
      </section>

      {/* 4. ALL 10 DEPARTMENTS GRID */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-gold">
              {t('ہماری خدمات کا دائرہ کار', 'Our Scope of Service')}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
              {t('فیضانِ شریعت فاؤنڈیشن کے 10 شعبہ جات', 'All 10 Active Departments')}
            </h2>
          </div>
          <Link to="/departments" className="btn-outline w-fit text-xs">
            {t('تفصیل سے دیکھیں', 'Explore All')}
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {loading ? (
            <CardSkeleton count={10} className="h-40" />
          ) : (
            departments.map((dept) => (
              <Link
                key={dept._id}
                to={`/departments/${dept.slug}`}
                className="card-surface group flex flex-col justify-between p-4 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-soft"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/5 text-primary transition group-hover:bg-primary group-hover:text-gold-light">
                      <DeptIcon name={dept.iconName} className="h-5 w-5" />
                    </div>
                    <span className="font-latin rounded-full bg-canvas px-2 py-0.5 text-xs font-bold text-muted">
                      {String(dept.number).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-primary">
                    {isUr ? dept.titleUr : dept.titleEn}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-muted">{dept.shortSummaryUr}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* 5. FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold text-gold">
              {t('جاری و آئندہ منصوبے', 'Active & Planned Initiatives')}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
              {t('نمایاں فلاحی و تعلیمی پراجیکٹس', 'Featured Projects')}
            </h2>
          </div>
          <Link to="/projects" className="btn-outline w-fit text-xs">
            {t('تمام منصوبے', 'All Projects')}
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <CardSkeleton count={3} className="h-60" />
          ) : (
            projects.slice(0, 3).map((proj) => (
              <div key={proj._id} className="card-surface flex flex-col justify-between overflow-hidden">
                <div className="bg-gradient-to-l from-primary to-emerald-brand p-5 text-white">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <StatusBadge status={proj.status} lang={isUr ? 'ur' : 'en'} />
                    <span className="inline-flex items-center gap-1 text-xs text-gold-light">
                      <MapPin className="h-3.5 w-3.5" />
                      {proj.location}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">{isUr ? proj.titleUr : proj.titleEn || proj.titleUr}</h3>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm text-muted">{proj.descriptionUr}</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-primary">
                      <span>{t('پیش رفت', 'Progress')}</span>
                      <span className="font-latin">{proj.progressPercent || 0}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-canvas">
                      <div
                        className="h-full rounded-full bg-gold transition-all"
                        style={{ width: `${Math.min(100, proj.progressPercent || 0)}%` }}
                      />
                    </div>
                    <div className="pt-2">
                      <Link to="/donate" className="btn-outline w-full text-xs">
                        {t('اس منصوبے میں تعاون کریں', 'Support This Project')}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 6. LATEST MEDIA STRIP */}
      {media.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-gold">
                {t('میڈیا و اعلانات', 'Media & Updates')}
              </span>
              <h2 className="mt-1 text-2xl font-bold text-primary">
                {t('تازہ ترین ویڈیوز اور خبریں', 'Latest Media & Announcements')}
              </h2>
            </div>
            <Link to="/media" className="btn-outline text-xs">
              {t('مزید دیکھیں', 'View All')}
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {media.map((post) => {
              const Icon =
                post.type === 'video' ? PlayCircle : post.type === 'announcement' ? Megaphone : Newspaper;
              return (
                <Link
                  key={post._id}
                  to="/media"
                  className="card-surface p-5 transition hover:border-gold hover:shadow-soft"
                >
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-emerald-brand">
                    <Icon className="h-4 w-4 text-gold" />
                    <span>
                      {post.type === 'video'
                        ? t('ویڈیو', 'Video')
                        : post.type === 'announcement'
                        ? t('اعلان', 'Announcement')
                        : t('مضمون', 'Article')}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-primary">{post.titleUr}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-muted">{post.descriptionUr}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <FatwaModal fatwa={activeFatwa} onClose={() => setActiveFatwa(null)} onNotify={notify} />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
