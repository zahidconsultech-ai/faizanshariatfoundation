import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle, Globe, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { useLang } from '../../context/LangContext';
import { useSettings } from '../../context/SettingsContext';
import { formatWhatsappHref } from '../../config/constants';

const NAV_LINKS = [
  { to: '/', ur: 'سرورق', en: 'Home', end: true },
  { to: '/about', ur: 'ہمارے بارے میں', en: 'About' },
  { to: '/darul-ifta', ur: 'دارالافتاء', en: 'Dar-ul-Ifta' },
  { to: '/departments', ur: 'شعبہ جات', en: 'Departments' },
  { to: '/projects', ur: 'منصوبے', en: 'Projects' },
  { to: '/welfare', ur: 'فلاح و علاج', en: 'Welfare' },
  { to: '/courses', ur: 'خواتین کورسز', en: 'Courses' },
  { to: '/media', ur: 'میڈیا', en: 'Media' },
  { to: '/contact', ur: 'رابطہ', en: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isUr, toggleLang, t } = useLang();
  const { settings } = useSettings();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-borderline bg-surface/95 backdrop-blur-md">
      {/* Slim Trust Top Bar */}
      <div className="bg-primary text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs">
          <div className="flex items-center gap-3 truncate">
            <span className="truncate text-gold-light">
              {t('تاسیس: 9 جولائی 2015ء (21 رمضان 1436ھ)', 'Founded: 9 July 2015 (21 Ramadan 1436 AH)')}
            </span>
            <span className="hidden text-white/40 md:inline">|</span>
            <span className="hidden truncate md:inline">
              {t('زیرِ سرپرستی: مفتی محمد اظہر مدنی', 'Patron: Mufti Muhammad Azhar Madani')}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={formatWhatsappHref(settings.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-latin text-gold-light hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{settings.whatsappNumber}</span>
            </a>
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2 py-0.5 font-en text-[11px] font-medium hover:border-gold hover:text-gold-light"
            >
              <Globe className="h-3 w-3" />
              {isUr ? 'EN' : 'اردو'}
            </button>
            <Link
              to="/admin"
              className="hidden items-center gap-1 text-white/80 hover:text-gold-light sm:inline-flex"
              title="Admin Panel"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span className="font-en text-[11px]">Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-ink/85 hover:bg-canvas hover:text-primary'
                }`
              }
            >
              {t(item.ur, item.en)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/darul-ifta?tab=ask" className="btn-outline hidden px-3.5 py-2 text-xs sm:inline-flex">
            {t('فتویٰ پوچھیں', 'Ask Fatwa')}
          </Link>
          <Link to="/donate" className="btn-gold hidden px-3.5 py-2 text-xs sm:inline-flex">
            {t('تعاون کریں', 'Donate')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-borderline text-primary hover:bg-canvas xl:hidden"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-borderline bg-surface px-4 pb-5 pt-3 shadow-lg xl:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive ? 'bg-primary text-white' : 'bg-canvas text-ink hover:text-primary'
                  }`
                }
              >
                {t(item.ur, item.en)}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link to="/darul-ifta?tab=ask" onClick={() => setOpen(false)} className="btn-outline text-xs">
              {t('فتویٰ پوچھیں', 'Ask Fatwa')}
            </Link>
            <Link to="/donate" onClick={() => setOpen(false)} className="btn-gold text-xs">
              {t('تعاون کریں', 'Donate')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
