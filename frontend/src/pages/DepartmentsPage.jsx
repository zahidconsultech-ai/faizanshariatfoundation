import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import DeptIcon from '../components/common/DeptIcon';
import { CardSkeleton } from '../components/common/Skeleton';

export default function DepartmentsPage() {
  const { isUr, t } = useLang();
  const ArrowIcon = isUr ? ArrowLeft : ArrowRight;
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/departments')
      .then((data) => setDepartments(data.departments || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <h1 className="text-3xl font-bold sm:text-4xl">
          {t('ہمارے 10 فعال شعبہ جات', 'Our 10 Active Departments')}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'فیضانِ شریعت فاؤنڈیشن دینی رہنمائی، تعلیم، خدمتِ سادات، فلاحِ عامہ، مفت علاج اور خواتین کی خود کفالت کے 10 منظم شعبوں کے تحت خدمات انجام دے رہی ہے۔',
            'Faizane Shariat Foundation operates 10 structured departments serving education, Fatawa, Sadaat care, relief, healthcare, and women’s empowerment.'
          )}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {loading ? (
          <CardSkeleton count={6} className="h-44" />
        ) : (
          departments.map((dept) => (
            <Link
              key={dept._id}
              to={`/departments/${dept.slug}`}
              className="card-surface group flex items-start gap-4 p-6 transition hover:border-gold hover:shadow-soft"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-gold-light transition group-hover:bg-emerald-brand">
                <DeptIcon name={dept.iconName} className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-primary">
                    {isUr ? dept.titleUr : dept.titleEn}
                  </h2>
                  <span className="font-latin rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-primary">
                    #{dept.number}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{dept.shortSummaryUr}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-brand">
                  {t('تفصیل دیکھیں', 'View Details')}
                  <ArrowIcon className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
