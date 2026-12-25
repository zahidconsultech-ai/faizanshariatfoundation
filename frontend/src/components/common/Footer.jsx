import { Link } from 'react-router-dom';
import { Phone, Mail, Facebook, MapPin, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { useLang } from '../../context/LangContext';
import { useSettings } from '../../context/SettingsContext';
import { FOUNDATION, formatWhatsappHref } from '../../config/constants';

export default function Footer() {
  const { t } = useLang();
  const { settings } = useSettings();
  const emails = settings.emails?.length ? settings.emails : FOUNDATION.defaultEmails;

  return (
    <footer className="no-print mt-16 border-t-4 border-gold bg-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-white/80">
            {t(
              'دینی، علمی، اصلاحی اور فلاحی خدمات کا مستند ادارہ — تاسیس 9 جولائی 2015ء (21 رمضان 1436ھ) زیرِ سرپرستی مفتی محمد اظہر مدنی۔',
              'A trusted religious, educational, and humanitarian non-profit founded on 9 July 2015 under the patronage of Mufti Muhammad Azhar Madani.'
            )}
          </p>
          <a
            href={settings.facebookUrl || FOUNDATION.defaultFacebook}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3 py-1.5 font-en text-xs text-gold-light hover:border-gold hover:bg-white/10"
          >
            <Facebook className="h-4 w-4" />
            <span>{FOUNDATION.facebookHandle}</span>
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-3 text-base font-bold text-gold-light">
            {t('اہم لنکس', 'Quick Links')}
          </h3>
          <ul className="space-y-2 text-sm text-white/85">
            <li><Link to="/darul-ifta" className="hover:text-gold-light">{t('دارالافتاء فیضانِ شریعت', 'Dar-ul-Ifta Portal')}</Link></li>
            <li><Link to="/departments" className="hover:text-gold-light">{t('ہمارے 10 شعبہ جات', '10 Departments')}</Link></li>
            <li><Link to="/projects" className="hover:text-gold-light">{t('اہم منصوبے (کاغان و لاہور)', 'Featured Projects')}</Link></li>
            <li><Link to="/welfare" className="hover:text-gold-light">{t('مفت علاج و فلاحی درخواست', 'Free Medical & Welfare')}</Link></li>
            <li><Link to="/courses" className="hover:text-gold-light">{t('خواتین ووکیشنل کورسز', "Women's Vocational Courses")}</Link></li>
          </ul>
        </div>

        {/* Action Links */}
        <div>
          <h3 className="mb-3 text-base font-bold text-gold-light">
            {t('تعاون و رہنمائی', 'Support & Guidance')}
          </h3>
          <ul className="space-y-2 text-sm text-white/85">
            <li><Link to="/darul-ifta?tab=ask" className="hover:text-gold-light">{t('آن لائن فتویٰ پوچھیں', 'Ask a Fatwa')}</Link></li>
            <li><Link to="/darul-ifta?tab=track" className="hover:text-gold-light">{t('فتویٰ ٹریک کریں', 'Track My Fatwa')}</Link></li>
            <li><Link to="/donate" className="hover:text-gold-light">{t('زکوٰۃ / صدقات / عطیات', 'Donate / Support')}</Link></li>
            <li><Link to="/media" className="hover:text-gold-light">{t('میڈیا و اعلانات', 'Media & Announcements')}</Link></li>
            <li>
              <Link to="/admin" className="inline-flex items-center gap-1.5 text-gold-light hover:text-white">
                <ShieldCheck className="h-4 w-4" />
                <span>{t('ایڈمن پینل', 'Admin Portal')}</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-3 text-base font-bold text-gold-light">
            {t('رابطہ کی معلومات', 'Contact Info')}
          </h3>
          <ul className="space-y-3 text-sm text-white/85">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <a
                href={formatWhatsappHref(settings.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="font-latin hover:text-gold-light"
              >
                {settings.whatsappNumber} (WhatsApp)
              </a>
            </li>
            {emails.map((email) => (
              <li key={email} className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${email}`} className="break-all font-latin text-xs hover:text-gold-light sm:text-sm">
                  {email}
                </a>
              </li>
            ))}
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <span>{t('لاہور، پنجاب اور پارس کاغان، پاکستان', 'Lahore, Punjab & Paras Kaghan, Pakistan')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-emerald-deep">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/70 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {t('فیضانِ شریعت فاؤنڈیشن پاکستان۔ جملہ حقوق محفوظ ہیں۔', 'Faizane Shariat Foundation Pakistan. All rights reserved.')}
          </span>
          <span className="font-en">Est. {settings.yearEstablished || 2015} • Service to Islam & Humanity</span>
        </div>
      </div>
    </footer>
  );
}
