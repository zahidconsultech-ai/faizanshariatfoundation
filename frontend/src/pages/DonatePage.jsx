import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Copy, CheckCircle2, Upload, Building, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { useSettings } from '../context/SettingsContext';
import { DONATION_PURPOSES, PAYMENT_METHODS } from '../config/constants';
import Toast from '../components/common/Toast';

export default function DonatePage() {
  const { t } = useLang();
  const { settings } = useSettings();
  const [searchParams] = useSearchParams();
  const queryPurpose = searchParams.get('purpose');

  const [form, setForm] = useState({
    donorName: '',
    phone: '',
    amount: '',
    purpose: DONATION_PURPOSES.includes(queryPurpose) ? queryPurpose : 'عام فنڈ',
    paymentMethod: 'Bank',
  });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [receiptCode, setReceiptCode] = useState('');
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      notify(t(`${label} کاپی ہو گیا`, `${label} copied`));
    } catch {
      notify(t('کاپی نہ ہو سکا', 'Failed to copy'), 'error');
    }
  };

  const bankAccounts = settings.bankAccounts?.length
    ? settings.bankAccounts
    : [
        {
          title: 'فیضانِ شریعت فاؤنڈیشن (EasyPaisa / JazzCash)',
          bankName: 'EasyPaisa / JazzCash',
          accountNo: settings.whatsappNumber || '0321-4061265',
          iban: '',
          purpose: 'عام فنڈ / زکوٰۃ / صدقات / لاہور مرکز',
        },
      ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('file', file);

      const data = await apiRequest('/donations', {
        method: 'POST',
        body: fd,
        isForm: true,
      });
      setReceiptCode(data.receiptCode);
      notify(data.message);
      setForm({ donorName: '', phone: '', amount: '', purpose: 'عام فنڈ', paymentMethod: 'Bank' });
      setFile(null);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-semibold text-gold-light">
          <ShieldCheck className="h-4 w-4 text-gold" />
          {t('زکوٰۃ، صدقات اور عطیات کی الگ الگ شفاف مدات', 'Transparent Separate Accounts for Zakat & Sadaqah')}
        </div>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          {t('تعاون کریں — صدقہ جاریہ میں حصہ لیں', 'Donate / Support Our Mission')}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'آپ کی عطیات خدمتِ سادات، علماء کے گھروں کی تعمیر، مفت علاج، بچیوں کی شادی اور لاہور مرکزی کمپلیکس پر خرچ کی جاتی ہیں۔',
            'Your contributions fund Sadaat care, scholar housing, free healthcare, marriages, and the Lahore Central Complex.'
          )}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Bank Accounts Column */}
        <div className="space-y-4 lg:col-span-5">
          <h2 className="text-xl font-bold text-primary">
            {t('بینک اور موبائل اکاؤنٹس', 'Bank & Mobile Accounts')}
          </h2>

          {bankAccounts.map((acc, idx) => (
            <div key={acc._id || idx} className="card-surface border-r-4 border-r-gold p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Building className="h-5 w-5 text-gold" />
                <span>{acc.bankName}</span>
              </div>
              <div className="text-sm text-ink">
                <span className="text-muted">{t('عنوان:', 'Title:')} </span>
                <span className="font-semibold">{acc.title}</span>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-canvas px-3 py-2">
                <span className="font-latin text-sm font-bold text-primary">{acc.accountNo}</span>
                <button
                  type="button"
                  onClick={() => copyValue(acc.accountNo, t('اکاؤنٹ نمبر', 'Account No'))}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-emerald-brand border border-borderline hover:border-gold"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {t('کاپی', 'Copy')}
                </button>
              </div>

              {acc.iban && (
                <div className="flex items-center justify-between gap-2 rounded-xl bg-canvas px-3 py-2">
                  <span className="truncate font-latin text-xs font-semibold text-primary">{acc.iban}</span>
                  <button
                    type="button"
                    onClick={() => copyValue(acc.iban, 'IBAN')}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-emerald-brand border border-borderline hover:border-gold"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {t('کاپی', 'Copy')}
                  </button>
                </div>
              )}

              {acc.purpose && <div className="text-xs text-muted">{t('مد:', 'Purpose:')} {acc.purpose}</div>}
            </div>
          ))}
        </div>

        {/* Receipt Submission Form */}
        <div className="lg:col-span-7">
          {receiptCode ? (
            <div className="card-surface space-y-4 border-gold p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-brand" />
              <h2 className="text-2xl font-bold text-primary">
                {t('جزاک اللہ خیر! آپ کی رسید موصول ہو گئی۔', 'JazakAllah Khair! Receipt Received.')}
              </h2>
              <p className="text-sm text-muted">
                {t('اپنا رسید کوڈ محفوظ رکھیں:', 'Please keep your receipt code for reference:')}
              </p>
              <div className="mx-auto inline-block rounded-2xl border-2 border-dashed border-gold bg-gold-soft px-8 py-3 font-latin text-2xl font-extrabold text-primary">
                {receiptCode}
              </div>
              <div>
                <button type="button" onClick={() => setReceiptCode('')} className="btn-primary mt-2">
                  {t('ایک اور رسید جمع کروائیں', 'Submit Another Receipt')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary">
                {t('ادائیگی کے بعد رسید جمع کروائیں', 'Submit Donation Receipt')}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">{t('عطیہ دہندہ کا نام *', 'Donor Name *')}</label>
                  <input
                    type="text"
                    required
                    className="field-input"
                    value={form.donorName}
                    onChange={(e) => setForm({ ...form, donorName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">{t('فون / واٹس ایپ *', 'Phone / WhatsApp *')}</label>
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

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="field-label">{t('رقم (PKR) *', 'Amount (PKR) *')}</label>
                  <input
                    type="number"
                    min="1"
                    required
                    className="field-input font-latin"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">{t('مد / مقصد *', 'Purpose *')}</label>
                  <select
                    className="field-input"
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                  >
                    {DONATION_PURPOSES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">{t('ادائیگی کا طریقہ', 'Payment Method')}</label>
                  <select
                    className="field-input font-latin"
                    value={form.paymentMethod}
                    onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label">
                  {t('رسید کا اسکرین شاٹ (اختیاری — JPG/PNG/PDF)', 'Receipt Screenshot (Optional)')}
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-borderline bg-canvas px-4 py-4 text-sm text-muted hover:border-gold">
                  <Upload className="h-5 w-5 text-gold" />
                  <span>{file ? file.name : t('اسکرین شاٹ منتخب کریں', 'Upload Screenshot')}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <button type="submit" disabled={submitting} className="btn-gold w-full py-3 text-base">
                {submitting
                  ? t('رسید محفوظ ہو رہی ہے...', 'Submitting...')
                  : t('رسید جمع کروائیں اور کوڈ حاصل کریں', 'Submit Receipt & Get Code')}
              </button>
            </form>
          )}
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
