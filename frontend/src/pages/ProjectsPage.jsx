import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building2, Video, Home, HeartHandshake } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { formatPKR } from '../config/constants';
import StatusBadge from '../components/common/StatusBadge';
import { CardSkeleton } from '../components/common/Skeleton';

const CAT_LABELS = {
  all: { ur: 'تمام منصوبے', en: 'All Projects' },
  jamia: { ur: 'جامعہ کاغان', en: 'Jamia Kaghan' },
  lahore_center: { ur: 'لاہور مرکز', en: 'Lahore Center' },
  studio: { ur: 'میڈیا اسٹوڈیو', en: 'Media Studio' },
  scholar_house: { ur: 'علماء گھر', en: 'Scholar Houses' },
  relief: { ur: 'فلاحی امداد', en: 'Relief' },
};

export default function ProjectsPage() {
  const { isUr, t } = useLang();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    setLoading(true);
    const q = category !== 'all' ? `?category=${category}` : '';
    apiRequest(`/projects${q}`)
      .then((data) => setProjects(data.projects || []))
      .finally(() => setLoading(false));
  }, [category]);

  const catIcon = (cat) => {
    if (cat === 'studio') return Video;
    if (cat === 'scholar_house') return Home;
    if (cat === 'relief') return HeartHandshake;
    return Building2;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <h1 className="text-3xl font-bold sm:text-4xl">
          {t('ہمارے تعمیراتی و فلاحی منصوبے', 'Projects & Campaigns')}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'جامعہ فیضانِ شریعت للبنات (پارس کاغان)، لاہور مرکزی کمپلیکس، اسلامی میڈیا اسٹوڈیو اور مستحق علماء کے لیے گھروں کی تعمیر۔',
            'Explore Jamia Faizane Shariat (Kaghan), Lahore Central Complex, Media Studio, and Scholar Housing.'
          )}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {Object.entries(CAT_LABELS).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                category === key
                  ? 'bg-gold text-primary'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {t(label.ur, label.en)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {loading ? (
          <CardSkeleton count={4} className="h-64" />
        ) : projects.length ? (
          projects.map((proj) => {
            const Icon = catIcon(proj.category);
            return (
              <div key={proj._id} className="card-surface flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="flex items-start justify-between gap-3 bg-gradient-to-l from-primary to-emerald-brand p-6 text-white">
                    <div className="space-y-1.5">
                      <StatusBadge status={proj.status} lang={isUr ? 'ur' : 'en'} />
                      <h2 className="text-xl font-bold">
                        {isUr ? proj.titleUr : proj.titleEn || proj.titleUr}
                      </h2>
                      <div className="inline-flex items-center gap-1 text-xs text-gold-light">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{proj.location}</span>
                      </div>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-gold-light">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <p className="text-sm leading-relaxed text-ink">{proj.descriptionUr}</p>

                    <div className="space-y-2 rounded-2xl border border-borderline bg-canvas p-4">
                      <div className="flex items-center justify-between text-xs font-bold text-primary">
                        <span>{t('تکمیل / فنڈ پیش رفت', 'Progress')}</span>
                        <span className="font-latin">{proj.progressPercent || 0}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-white">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-gold to-emerald-brand"
                          style={{ width: `${Math.min(100, proj.progressPercent || 0)}%` }}
                        />
                      </div>
                      {proj.targetAmount > 0 && (
                        <div className="flex items-center justify-between font-latin text-xs text-muted">
                          <span>Collected: PKR {formatPKR(proj.collectedAmount)}</span>
                          <span>Target: PKR {formatPKR(proj.targetAmount)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="border-t border-borderline px-6 py-4">
                  <Link to="/donate" className="btn-gold w-full">
                    {t('اس صدقہ جاریہ میں تعاون کریں', 'Contribute Now')}
                  </Link>
                </div>
              </div>
            );
          })
        ) : (
          <div className="card-surface col-span-full p-10 text-center text-muted">
            {t('اس زمرے میں فی الحال کوئی منصوبہ موجود نہیں۔', 'No projects found in this category.')}
          </div>
        )}
      </div>
    </div>
  );
}
