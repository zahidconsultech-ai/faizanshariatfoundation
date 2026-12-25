import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Send, Compass, BookOpen, MessageCircle, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { useSettings } from '../context/SettingsContext';
import { FATWA_CATEGORIES, formatWhatsappHref } from '../config/constants';
import FatwaCard from '../components/fatwa/FatwaCard';
import FatwaModal from '../components/fatwa/FatwaModal';
import StatusBadge from '../components/common/StatusBadge';
import Toast from '../components/common/Toast';
import { CardSkeleton } from '../components/common/Skeleton';

export default function DarulIftaPage() {
  const { isUr, t } = useLang();
  const { settings } = useSettings();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('tab') || 'browse';
  const [tab, setTab] = useState(['browse', 'ask', 'track'].includes(initialTab) ? initialTab : 'browse');
  const [category, setCategory] = useState('all');
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [fatawa, setFatawa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFatwa, setActiveFatwa] = useState(null);
  const [toast, setToast] = useState(null);

  // Ask question state
  const [askForm, setAskForm] = useState({
    questionTitle: '',
    category: 'عبادات',
    questionBody: '',
    askerName: '',
    askerContact: '',
  });
  const [askSubmitting, setAskSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState('');

  // Track state
  const [trackCode, setTrackCode] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackedFatwa, setTrackedFatwa] = useState(null);
  const [trackError, setTrackError] = useState('');

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchFatawa = async (cat = category, query = q) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '24' });
      if (cat && cat !== 'all') params.set('category', cat);
      if (query.trim()) params.set('q', query.trim());
      const data = await apiRequest(`/fatawa?${params.toString()}`);
      setFatawa(data.fatawa || []);
    } catch {
      notify(t('فتاویٰ لوڈ کرنے میں مسئلہ پیش آیا', 'Failed to load Fatawa'), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const tParam = searchParams.get('tab');
    if (tParam && ['browse', 'ask', 'track'].includes(tParam)) setTab(tParam);
  }, [searchParams]);

  useEffect(() => {
    if (tab === 'browse') fetchFatawa(category, q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, category]);

  const switchTab = (next) => {
    setTab(next);
    setSearchParams(next === 'browse' ? {} : { tab: next });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchFatawa(category, q);
  };

  const openFatwaDetail = async (item) => {
    setActiveFatwa(item);
    try {
      const data = await apiRequest(`/fatawa/${item.trackingCode || item._id}`);
      if (data.fatwa) setActiveFatwa(data.fatwa);
    } catch {
      // show already-fetched preview
    }
  };

  const handleAskSubmit = async (e) => {
    e.preventDefault();
    setAskSubmitting(true);
    try {
      const data = await apiRequest('/fatawa/ask', {
        method: 'POST',
        body: askForm,
      });
      setSubmittedCode(data.trackingCode);
      setAskForm({
        questionTitle: '',
        category: 'عبادات',
        questionBody: '',
        askerName: '',
        askerContact: '',
      });
      notify(data.message);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setAskSubmitting(false);
    }
  };

  const handleTrackSubmit = async (e) => {
    e.preventDefault();
    if (!trackCode.trim()) return;
    setTrackLoading(true);
    setTrackError('');
    setTrackedFatwa(null);
    try {
      const data = await apiRequest(`/fatawa/track/${encodeURIComponent(trackCode.trim().toUpperCase())}`);
      setTrackedFatwa(data.fatwa);
    } catch (err) {
      setTrackError(err.message || t('کوئی فتویٰ نہیں ملا۔', 'Fatwa not found.'));
    } finally {
      setTrackLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold sm:text-4xl">
              {t('دارالافتاء فیضانِ شریعت فاؤنڈیشن', 'Dar-ul-Ifta Portal')}
            </h1>
            <p className="mt-2 max-w-2xl text-white/85">
              {t(
                'مفتی محمد اظہر مدنی کی زیرِ سرپرستی شرعی سوالات کے مستند جوابات۔ اپنا سوال بھیجیں اور ٹریکنگ کوڈ سے حالت معلوم کریں۔',
                'Browse authentic published Fatawa, submit a confidential question, or track your Fatwa status.'
              )}
            </p>
          </div>
          <a
            href={formatWhatsappHref(settings.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1F8A4C] px-5 py-3 text-sm font-bold text-white hover:bg-[#19733F]"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="font-latin">{settings.whatsappNumber}</span>
          </a>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => switchTab('browse')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
              tab === 'browse' ? 'bg-gold text-primary' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            {t('شائع شدہ فتاویٰ', 'Browse Fatawa')}
          </button>
          <button
            type="button"
            onClick={() => switchTab('ask')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
              tab === 'ask' ? 'bg-gold text-primary' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Send className="h-4 w-4" />
            {t('نیا سوال پوچھیں', 'Ask a Question')}
          </button>
          <button
            type="button"
            onClick={() => switchTab('track')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
              tab === 'track' ? 'bg-gold text-primary' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Compass className="h-4 w-4" />
            {t('فتویٰ ٹریک کریں', 'Track My Fatwa')}
          </button>
        </div>
      </div>

      {/* BROWSE TAB */}
      {tab === 'browse' && (
        <div className="space-y-6">
          <form onSubmit={handleSearch} className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t('سوال یا کوڈ تلاش کریں...', 'Search by keyword or tracking code...')}
                className="field-input pr-11"
              />
            </div>
            <button type="submit" className="btn-primary px-6">
              {t('تلاش', 'Search')}
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                category === 'all'
                  ? 'border-primary bg-primary text-white'
                  : 'border-borderline bg-surface text-ink hover:border-gold'
              }`}
            >
              {t('تمام شعبے', 'All Categories')}
            </button>
            {FATWA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                  category === cat
                    ? 'border-primary bg-primary text-white'
                    : 'border-borderline bg-surface text-ink hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              <CardSkeleton count={6} className="h-44" />
            ) : fatawa.length ? (
              fatawa.map((fatwa) => (
                <FatwaCard key={fatwa._id} fatwa={fatwa} onOpen={openFatwaDetail} />
              ))
            ) : (
              <div className="card-surface col-span-full p-10 text-center text-muted">
                {t('اس تلاش کے مطابق کوئی فتویٰ نہیں ملا۔', 'No published Fatawa match your search.')}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ASK TAB */}
      {tab === 'ask' && (
        <div className="mx-auto max-w-2xl">
          {submittedCode ? (
            <div className="card-surface space-y-4 border-gold p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-brand" />
              <h2 className="text-2xl font-bold text-primary">
                {t('آپ کا سوال کامیابی سے موصول ہو گیا!', 'Your Question Has Been Submitted!')}
              </h2>
              <p className="text-sm text-muted">
                {t(
                  'اپنے سوال کا جواب چیک کرنے کے لیے نیچے دیا گیا ٹریکنگ کوڈ محفوظ رکھیں:',
                  'Please save this tracking code to check your answer status:'
                )}
              </p>
              <div className="mx-auto inline-block rounded-2xl border-2 border-dashed border-gold bg-gold-soft px-8 py-3 font-latin text-2xl font-extrabold text-primary">
                {submittedCode}
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setTrackCode(submittedCode);
                    setSubmittedCode('');
                    switchTab('track');
                  }}
                  className="btn-primary"
                >
                  {t('ابھی ٹریک کریں', 'Track Now')}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedCode('')}
                  className="btn-outline"
                >
                  {t('مزید سوال پوچھیں', 'Ask Another')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAskSubmit} className="card-surface space-y-4 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary">
                {t('دارالافتاء سے شرعی مسئلہ پوچھیں', 'Submit a Question to Dar-ul-Ifta')}
              </h2>
              <p className="text-xs text-muted">
                {t(
                  'آپ کا نام اور رابطہ نمبر مکمل طور پر خفیہ رکھا جائے گا اور کبھی عوامی ویب سائٹ پر ظاہر نہیں ہوگا۔',
                  'Your name and contact details remain strictly private and are never shown publicly.'
                )}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">{t('زمرہ (Category)', 'Category')}</label>
                  <select
                    className="field-input"
                    value={askForm.category}
                    onChange={(e) => setAskForm({ ...askForm, category: e.target.value })}
                  >
                    {FATWA_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">{t('آپ کا نام (اختیاری)', 'Your Name (Optional)')}</label>
                  <input
                    type="text"
                    className="field-input"
                    value={askForm.askerName}
                    onChange={(e) => setAskForm({ ...askForm, askerName: e.target.value })}
                    placeholder={t('رازداری برقرار رہے گی', 'Kept private')}
                  />
                </div>
              </div>

              <div>
                <label className="field-label">{t('سوال کا عنوان *', 'Question Title *')}</label>
                <input
                  type="text"
                  required
                  className="field-input"
                  value={askForm.questionTitle}
                  onChange={(e) => setAskForm({ ...askForm, questionTitle: e.target.value })}
                  placeholder={t('مختصر عنوان تحریر کریں', 'Brief subject line')}
                />
              </div>

              <div>
                <label className="field-label">{t('مکمل سوال / صورتِ حال *', 'Question Details *')}</label>
                <textarea
                  required
                  rows={6}
                  className="field-input"
                  value={askForm.questionBody}
                  onChange={(e) => setAskForm({ ...askForm, questionBody: e.target.value })}
                  placeholder={t('اپنا مسئلہ مکمل وضاحت سے لکھیں...', 'Describe your question clearly...')}
                />
              </div>

              <div>
                <label className="field-label">
                  {t('واٹس ایپ / ای میل (اختیاری — مکمل رازداری)', 'WhatsApp / Email (Optional — Strictly Private)')}
                </label>
                <input
                  type="text"
                  className="field-input font-latin"
                  value={askForm.askerContact}
                  onChange={(e) => setAskForm({ ...askForm, askerContact: e.target.value })}
                  placeholder="03XX-XXXXXXX or email@example.com"
                />
              </div>

              <button type="submit" disabled={askSubmitting} className="btn-primary w-full py-3">
                <Send className="h-4 w-4" />
                {askSubmitting ? t('بھیجا جا رہا ہے...', 'Submitting...') : t('سوال ارسال کریں', 'Submit Question')}
              </button>
            </form>
          )}
        </div>
      )}

      {/* TRACK TAB */}
      {tab === 'track' && (
        <div className="mx-auto max-w-2xl space-y-5">
          <form onSubmit={handleTrackSubmit} className="card-surface p-6">
            <label className="field-label">
              {t('فتویٰ ٹریکنگ کوڈ درج کریں', 'Enter Your Tracking Code')}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                className="field-input font-latin uppercase"
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value)}
                placeholder="FSF-1001"
                required
              />
              <button type="submit" disabled={trackLoading} className="btn-primary shrink-0 px-6">
                {trackLoading ? t('تلاش...', 'Checking...') : t('چیک کریں', 'Track')}
              </button>
            </div>
            {trackError && <p className="mt-3 text-sm font-semibold text-rose-700">{trackError}</p>}
          </form>

          {trackedFatwa && (
            <div className="card-surface space-y-4 border-gold/60 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-latin text-sm font-bold text-primary">
                  {trackedFatwa.trackingCode}
                </span>
                <StatusBadge status={trackedFatwa.status} lang={isUr ? 'ur' : 'en'} />
              </div>
              <h3 className="text-xl font-bold text-primary">{trackedFatwa.questionTitle}</h3>
              <p className="text-xs text-muted">
                {t('زمرہ:', 'Category:')} {trackedFatwa.category}
              </p>

              {trackedFatwa.answerBody ? (
                <div className="rounded-2xl border border-gold/40 bg-gold-soft/50 p-4">
                  <div className="mb-1 text-sm font-bold text-primary">{t('جواب:', 'Answer:')}</div>
                  <p className="whitespace-pre-line text-sm text-ink">{trackedFatwa.answerBody}</p>
                  <div className="mt-3 text-xs font-semibold text-emerald-brand">
                    {trackedFatwa.answeredBy}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-canvas p-4 text-sm text-muted">
                  {t(
                    'آپ کا سوال اس وقت دارالافتاء میں زیرِ جائزہ ہے، جواب تیار ہونے پر یہاں ظاہر ہوگا۔',
                    'Your question is currently under review by Dar-ul-Ifta.'
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <FatwaModal fatwa={activeFatwa} onClose={() => setActiveFatwa(null)} onNotify={notify} />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
