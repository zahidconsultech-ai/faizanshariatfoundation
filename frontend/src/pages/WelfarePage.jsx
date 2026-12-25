import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Stethoscope, HeartHandshake, Upload, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { APPLICATION_TYPES } from '../config/constants';
import Toast from '../components/common/Toast';

export default function WelfarePage() {
  const { isUr, t } = useLang();
  const [searchParams] = useSearchParams();
  const defaultType = searchParams.get('type');

  const [form, setForm] = useState({
    type: APPLICATION_TYPES.some((a) => a.value === defaultType) ? defaultType : 'medical_aid',
    applicantName: '',
    phone: '',
    city: '',
    details: '',
  });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('file', file);

      const data = await apiRequest('/applications', {
        method: 'POST',
        body: fd,
        isForm: true,
      });
      setSuccess(true);
      notify(data.message);
      setForm({
        type: 'medical_aid',
        applicantName: '',
        phone: '',
        city: '',
        details: '',
      });
      setFile(null);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold-light">
          <Stethoscope className="h-4 w-4 text-gold" />
          {t('مکمل رازداری اور عزتِ نفس کے ساتھ', 'Handled with Dignity & Privacy')}
        </div>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          {t('مفت علاج و فلاحی امداد کی درخواست', 'Free Medical & Welfare Applications')}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'مفت طبی علاج، بچیوں کی شادی میں معاونت، خدمتِ سادات، روزگار کی مدد اور تربیتِ افتاء کے لیے آن لائن درخواست جمع کروائیں۔',
            'Apply online for free medical aid, marriage assistance, Sadaat family support, employment help, or Ifta training.'
          )}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Highlights */}
        <div className="space-y-4 lg:col-span-4">
          {APPLICATION_TYPES.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                setSuccess(false);
                setForm((prev) => ({ ...prev, type: item.value }));
              }}
              className={`card-surface flex w-full items-center gap-3 p-4 text-right transition ${
                form.type === item.value
                  ? 'border-gold bg-gold-soft/50 ring-1 ring-gold'
                  : 'hover:border-gold/60'
              }`}
            >
              <HeartHandshake className="h-5 w-5 shrink-0 text-gold" />
              <span className="text-sm font-bold text-primary">
                {isUr ? item.labelUr : item.labelEn}
              </span>
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-8">
          {success ? (
            <div className="card-surface space-y-4 border-gold p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-brand" />
              <h2 className="text-2xl font-bold text-primary">
                {t('درخواست کامیابی سے جمع ہو گئی!', 'Application Submitted!')}
              </h2>
              <p className="text-sm text-muted">
                {t(
                  'ہماری فلاحی کمیٹی آپ کی درخواست کا جائزہ لے کر جلد رابطہ کرے گی۔ تمام معلومات مکمل رازداری میں رکھی جائیں گی۔',
                  'Our welfare team will review your request confidentially and contact you soon.'
                )}
              </p>
              <button type="button" onClick={() => setSuccess(false)} className="btn-primary">
                {t('نئی درخواست جمع کروائیں', 'Submit Another Application')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary">
                {t('درخواست فارم پُر کریں', 'Complete Application Form')}
              </h2>

              <div>
                <label className="field-label">{t('امداد کی نوعیت *', 'Aid Type *')}</label>
                <select
                  className="field-input"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  {APPLICATION_TYPES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {isUr ? item.labelUr : item.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">{t('درخواست گزار کا نام *', 'Applicant Name *')}</label>
                  <input
                    type="text"
                    required
                    className="field-input"
                    value={form.applicantName}
                    onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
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

              <div>
                <label className="field-label">{t('شہر / علاقہ *', 'City / Region *')}</label>
                <input
                  type="text"
                  required
                  className="field-input"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>

              <div>
                <label className="field-label">{t('حالات کی مکمل تفصیل *', 'Application Details *')}</label>
                <textarea
                  required
                  rows={5}
                  className="field-input"
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder={t(
                    'مریض کی کیفیت، ضروریات یا درخواست کا سبب تحریر کریں...',
                    'Describe medical condition, family need, or request details...'
                  )}
                />
              </div>

              <div>
                <label className="field-label">
                  {t(
                    'متعلقہ دستاویز / میڈیکل رپورٹ (اختیاری — JPG/PNG/PDF)',
                    'Attachment / Medical Report (Optional — JPG/PNG/PDF)'
                  )}
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-borderline bg-canvas px-4 py-4 text-sm text-muted transition hover:border-gold">
                  <Upload className="h-5 w-5 text-gold" />
                  <span>{file ? file.name : t('فائل منتخب کریں (زیادہ سے زیادہ 5MB)', 'Choose file (Max 5MB)')}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
                {submitting
                  ? t('درخواست بھیجی جا رہی ہے...', 'Submitting...')
                  : t('درخواست جمع کروائیں', 'Submit Application')}
              </button>
            </form>
          )}
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
