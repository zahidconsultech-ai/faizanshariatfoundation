import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import DeptIcon from '../components/common/DeptIcon';
import { PageLoader } from '../components/common/Skeleton';

const SLUG_CTA = {
  'darul-ifta': { to: '/darul-ifta', ur: 'دارالافتاء پورٹل کھولیں', en: 'Open Dar-ul-Ifta' },
  'muft-ilaaj': { to: '/welfare?type=medical_aid', ur: 'مفت علاج کی درخواست دیں', en: 'Apply for Medical Aid' },
  'khidmat-e-sadaat': { to: '/welfare?type=sadaat_support', ur: 'خدمتِ سادات درخواست / معاونت', en: 'Sadaat Support' },
  'dukhi-insaniyat': { to: '/welfare', ur: 'فلاحی درخواست فارم', en: 'Welfare Application' },
  'khawateen-khud-kafeel': { to: '/courses', ur: 'کورس میں رجسٹریشن کریں', en: 'Register for Courses' },
  'social-media-studio': { to: '/media', ur: 'میڈیا و ویڈیوز دیکھیں', en: 'Explore Media' },
  'ilmi-marakiz': { to: '/projects', ur: 'علمی مراکز منصوبے', en: 'View Projects' },
};

export default function DepartmentDetailPage() {
  const { slug } = useParams();
  const { isUr, t } = useLang();
  const BackIcon = isUr ? ArrowRight : ArrowLeft;
  const [dept, setDept] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    apiRequest(`/departments/${slug}`)
      .then((data) => setDept(data.department))
      .catch(() => setError(t('یہ شعبہ دستیاب نہیں ہے۔', 'Department not found.')))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (loading) return <PageLoader />;
  if (error || !dept) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-primary">{error}</p>
        <Link to="/departments" className="btn-primary">{t('واپس شعبہ جات', 'Back to Departments')}</Link>
      </div>
    );
  }

  const cta = SLUG_CTA[dept.slug] || { to: '/donate', ur: 'اس شعبے میں تعاون کریں', en: 'Support This Department' };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
      <Link to="/departments" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-brand hover:underline">
        <BackIcon className="h-4 w-4" />
        {t('تمام شعبہ جات', 'All Departments')}
      </Link>

      <div className="card-surface overflow-hidden">
        <div className="bg-primary p-7 text-white islamic-pattern sm:p-9">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/50 bg-emerald-brand text-gold-light">
              <DeptIcon name={dept.iconName} className="h-7 w-7" />
            </div>
            <span className="rounded-full bg-gold px-3 py-1 font-latin text-xs font-bold text-primary">
              Department {dept.number} / 10
            </span>
          </div>
          <h1 className="text-3xl font-bold">{isUr ? dept.titleUr : dept.titleEn}</h1>
          <p className="mt-2 font-en text-sm text-gold-light">{dept.titleEn}</p>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="rounded-2xl border border-gold/40 bg-gold-soft/50 p-4 text-sm font-semibold text-primary">
            {dept.shortSummaryUr}
          </div>
          <p className="whitespace-pre-line text-base leading-loose text-ink">
            {dept.fullDescriptionUr}
          </p>
          <div className="flex flex-wrap gap-3 border-t border-borderline pt-5">
            <Link to={cta.to} className="btn-primary">
              {t(cta.ur, cta.en)}
            </Link>
            <Link to="/donate" className="btn-gold">
              {t('تعاون / صدقہ جاریہ', 'Donate Now')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
