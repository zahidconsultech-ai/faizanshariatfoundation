import { Calendar, Award, ShieldCheck, HeartHandshake, Scissors } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { FOUNDATION } from '../config/constants';

export default function AboutPage() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      {/* Header Banner */}
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold-light">
          <Calendar className="h-3.5 w-3.5 text-gold" />
          {t(FOUNDATION.foundedDateUr, FOUNDATION.foundedDateEn)}
        </span>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          {t('ہمارے بارے میں', 'About Faizane Shariat Foundation')}
        </h1>
        <p className="mt-3 max-w-3xl text-white/85">
          {t(
            'فیضانِ شریعت فاؤنڈیشن پاکستان ایک غیر منافع بخش دینی، علمی، اصلاحی اور فلاحی ادارہ ہے جس کا آغاز 9 جولائی 2015ء (21 رمضان المبارک 1436ھ) کو مفتی محمد اظہر مدنی کی سرپرستی میں ہوا۔',
            'Faizane Shariat Foundation Pakistan is a non-profit religious, educational, and charitable organization founded on 9 July 2015 (21 Ramadan 1436 AH) under the patronage of Mufti Muhammad Azhar Madani.'
          )}
        </p>
      </div>

      {/* Founder & Mission */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-surface p-6">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-gold">
            <Award className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-primary">
            {t('بانی و سرپرستِ اعلیٰ', 'Founder & Patron')}
          </h2>
          <p className="mt-2 font-bold text-emerald-brand">
            {t('مفتی محمد اظہر مدنی — رئیس دارالافتاء فیضانِ شریعت', 'Mufti Muhammad Azhar Madani — Head of Dar-ul-Ifta')}
          </p>
          <p className="mt-2 text-sm text-muted">
            {t(
              'آپ کی علمی و شرعی نگرانی میں دارالافتاء روزانہ سینکڑوں سائلین کی رہنمائی کر رہا ہے اور نوجوان علماء کی تربیتِ افتاء کا باقاعدہ اہتمام کیا جاتا ہے۔',
              'Under his scholarly supervision, Dar-ul-Ifta guides thousands of Muslims with authentic Fatawa and trains young scholars in Islamic jurisprudence.'
            )}
          </p>
        </div>

        <div className="card-surface p-6">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-gold">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-primary">
            {t('ہمارا مشن اور وژن', 'Our Mission & Vision')}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {t(
              'شریعتِ مطہرہ کی مستند تعلیمات کو عام کرنا، ساداتِ کرام اور علماء کرام کی باعزت خدمت، پسماندہ علاقوں میں تعلیمی و طبی سہولیات فراہم کرنا، اور لاہور میں ایک جامع مرکزی کمپلیکس قائم کرنا۔',
              'To spread authentic Islamic guidance, honor Sadaat and scholars, deliver free healthcare and education in underserved areas, and build the Lahore Central Complex.'
            )}
          </p>
        </div>
      </div>

      {/* Women's Wing & Transparency */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-surface border-r-4 border-r-gold p-6">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Scissors className="h-5 w-5 text-gold" />
            <h3 className="text-lg font-bold">
              {t('خواتین ووکیشنل ونگ کی نگرانی', "Women's Vocational Wing Supervision")}
            </h3>
          </div>
          <p className="text-sm text-muted">
            {t(
              'خواتین کو باپردہ اور شرعی حدود کے اندر خود کفیل بنانے کے لیے ایک علیحدہ و مخصوص شعبہ کام کر رہا ہے جس کی نگرانی مقررہ خواتین کوآرڈینیٹر کے زیرِ انتظام ہے۔ سلائی کڑھائی، بیوٹیشن اور ریڈی میڈ ڈریس ڈیزائننگ کورسز کی تمام معلومات رازداری کے ساتھ محفوظ رکھی جاتی ہیں۔',
              "A dedicated, privacy-focused women's coordinator oversees short vocational courses (Stitching, Beautician, Dress Designing) in a respectful environment."
            )}
          </p>
        </div>

        <div className="card-surface border-r-4 border-r-primary p-6">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <ShieldCheck className="h-5 w-5 text-emerald-brand" />
            <h3 className="text-lg font-bold">
              {t('مالی شفافیت کا عزم', 'Commitment to Transparency')}
            </h3>
          </div>
          <p className="text-sm text-muted">
            {t(
              'زکوٰۃ، صدقات، خدمتِ سادات اور تعمیراتی فنڈز کو الگ الگ مدات میں رکھا جاتا ہے۔ ہر آن لائن تعاون پر منفرد رسید کوڈ جاری کیا جاتا ہے اور تصدیق کے بعد باقاعدہ ریکارڈ محفوظ کیا جاتا ہے۔',
              'Zakat, Sadaqah, Sadaat support, and project funds are tracked separately. Every online donation receives a unique receipt code verified by our administration.'
            )}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link to="/departments" className="btn-primary">
          {t('ہمارے 10 شعبہ جات دیکھیں', 'Explore All 10 Departments')}
        </Link>
        <Link to="/donate" className="btn-gold">
          {t('اس کارِ خیر میں شامل ہوں', 'Support Our Mission')}
        </Link>
      </div>
    </div>
  );
}
