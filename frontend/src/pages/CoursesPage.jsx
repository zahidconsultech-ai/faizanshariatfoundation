import { useState } from 'react';
import { Scissors, Sparkles, Clock, CheckCircle2, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { VOCATIONAL_COURSES } from '../config/constants';
import Toast from '../components/common/Toast';

export default function CoursesPage() {
  const { isUr, t } = useLang();
  const [form, setForm] = useState({
    courseName: VOCATIONAL_COURSES[0].name,
    batchName: 'نیا بیچ 2026',
    studentName: '',
    phone: '',
    city: '',
    education: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await apiRequest('/courses', {
        method: 'POST',
        body: form,
      });
      setSubmitted(true);
      notify(data.message);
      setForm({
        courseName: VOCATIONAL_COURSES[0].name,
        batchName: 'نیا بیچ 2026',
        studentName: '',
        phone: '',
        city: '',
        education: '',
      });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold-light">
          <ShieldCheck className="h-4 w-4 text-gold" />
          {t('باپردہ ماحول • خواتین کوآرڈینیٹر کی زیرِ نگرانی', 'Private Women-Only Wing')}
        </div>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          {t('خواتین کو خود کفیل بنانے کے مختصر کورسز', "Women's Vocational Empowerment Courses")}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'شرعی حدود کے اندر خواتین اور بچیوں کے لیے ہنرمندانہ تربیتی کورسز تاکہ وہ باعزت طریقے سے اپنے خاندان کی کفالت میں حصہ لے سکیں۔',
            'Short practical vocational courses designed to help women achieve dignified financial independence.'
          )}
        </p>
      </div>

      {/* Course Catalog */}
      <div className="grid gap-5 md:grid-cols-3">
        {VOCATIONAL_COURSES.map((course) => (
          <div
            key={course.name}
            onClick={() => {
              setSubmitted(false);
              setForm((prev) => ({ ...prev, courseName: course.name }));
            }}
            className={`card-surface flex cursor-pointer flex-col justify-between p-6 transition hover:border-gold ${
              form.courseName === course.name ? 'border-gold ring-2 ring-gold/40' : ''
            }`}
          >
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-gold">
                {course.name.includes('بیوٹیشن') ? (
                  <Sparkles className="h-6 w-6" />
                ) : (
                  <Scissors className="h-6 w-6" />
                )}
              </div>
              <h2 className="text-xl font-bold text-primary">
                {isUr ? course.name : course.enName}
              </h2>
              <p className="mt-2 text-sm text-muted">{course.summary}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-borderline pt-3 text-xs font-semibold text-emerald-brand">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {course.duration}
              </span>
              <span>{course.fee}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Online Registration Form */}
      <div className="mx-auto max-w-2xl">
        {submitted ? (
          <div className="card-surface space-y-4 border-gold p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-brand" />
            <h2 className="text-2xl font-bold text-primary">
              {t('رجسٹریشن کامیابی سے مکمل ہو گئی!', 'Registration Received!')}
            </h2>
            <p className="text-sm text-muted">
              {t(
                'ہماری خواتین کورسز کوآرڈینیٹر جلد کلاسز کے اوقات کار اور بیچ کی تفصیلات سے آگاہ کریں گی۔',
                'Our women’s course coordinator will contact you shortly with batch schedule details.'
              )}
            </p>
            <button type="button" onClick={() => setSubmitted(false)} className="btn-primary">
              {t('مزید رجسٹریشن کریں', 'Register Another Student')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-primary">
              {t('آن لائن کورس رجسٹریشن فارم', 'Online Course Registration')}
            </h2>
            <p className="text-xs text-muted">
              {t(
                'تمام طالبات کا ڈیٹا صرف خواتین کورسز کوآرڈینیٹر کے محفوظ پورٹل تک محدود رہتا ہے۔',
                'Student information is strictly isolated and accessible only to the Women Courses Coordinator.'
              )}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label">{t('کورس منتخب کریں *', 'Select Course *')}</label>
                <select
                  className="field-input"
                  value={form.courseName}
                  onChange={(e) => setForm({ ...form, courseName: e.target.value })}
                >
                  {VOCATIONAL_COURSES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {isUr ? c.name : c.enName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">{t('بیچ', 'Batch')}</label>
                <input
                  type="text"
                  className="field-input"
                  value={form.batchName}
                  onChange={(e) => setForm({ ...form, batchName: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label">{t('طالبہ کا نام *', 'Student Name *')}</label>
                <input
                  type="text"
                  required
                  className="field-input"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                />
              </div>
              <div>
                <label className="field-label">{t('فون / واٹس ایپ نمبر *', 'Phone / WhatsApp *')}</label>
                <input
                  type="tel"
                  required
                  className="field-input font-latin"
                  placeholder="03XX-XXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label">{t('شہر *', 'City *')}</label>
                <input
                  type="text"
                  required
                  className="field-input"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div>
                <label className="field-label">{t('تعلیم (اختیاری)', 'Education (Optional)')}</label>
                <input
                  type="text"
                  className="field-input"
                  placeholder={t('میٹرک / انٹر / وغیرہ', 'Matric / Inter / etc.')}
                  value={form.education}
                  onChange={(e) => setForm({ ...form, education: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
              {submitting
                ? t('رجسٹریشن ہو رہی ہے...', 'Submitting...')
                : t('رجسٹریشن مکمل کریں', 'Complete Registration')}
            </button>
          </form>
        )}
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
