import { useState } from 'react';
import { MessageCircle, Mail, Facebook, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { useSettings } from '../context/SettingsContext';
import { FOUNDATION, formatWhatsappHref } from '../config/constants';
import Toast from '../components/common/Toast';

export default function ContactPage() {
  const { t } = useLang();
  const { settings } = useSettings();
  const emails = settings.emails?.length ? settings.emails : FOUNDATION.defaultEmails;

  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await apiRequest('/contact', { method: 'POST', body: form });
      setRefId(data.referenceId);
      notify(data.message);
      setForm({ name: '', phone: '', message: '' });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <h1 className="text-3xl font-bold sm:text-4xl">
          {t('ہم سے رابطہ کریں', 'Contact Us')}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'شرعی رہنمائی، فلاحی تعاون، یا کسی بھی معلومات کے لیے براہِ راست واٹس ایپ، ای میل یا پیغام کے ذریعے رابطہ فرمائیں۔',
            'Reach us directly via WhatsApp, official email, Facebook, or the inquiry form below.'
          )}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <a
            href={formatWhatsappHref(settings.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="card-surface flex items-center gap-4 border-emerald-200 p-5 transition hover:border-[#1F8A4C]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F8A4C] text-white">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-semibold text-muted">{t('واٹس ایپ / فون', 'WhatsApp / Phone')}</div>
              <div className="font-latin text-lg font-bold text-primary">{settings.whatsappNumber}</div>
            </div>
          </a>

          <div className="card-surface space-y-3 p-5">
            <div className="flex items-center gap-2 font-bold text-primary">
              <Mail className="h-5 w-5 text-gold" />
              <span>{t('آفیشل ای میلز', 'Official Emails')}</span>
            </div>
            {emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="block break-all rounded-xl bg-canvas px-3 py-2 font-latin text-sm font-medium text-emerald-brand hover:underline"
              >
                {email}
              </a>
            ))}
          </div>

          <a
            href={settings.facebookUrl || FOUNDATION.defaultFacebook}
            target="_blank"
            rel="noreferrer"
            className="card-surface flex items-center gap-4 p-5 transition hover:border-gold"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-gold-light">
              <Facebook className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-semibold text-muted">{t('فیس بک پیج', 'Facebook Page')}</div>
              <div className="font-en text-sm font-bold text-primary">{FOUNDATION.facebookHandle}</div>
            </div>
          </a>

          <div className="card-surface flex items-start gap-3 p-5">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div className="text-sm text-muted">
              {t(
                'لاہور، پنجاب (مرکزی کمپلیکس منصوبہ) اور جامعہ فیضانِ شریعت للبنات، پارس، وادیٔ کاغان، پاکستان۔',
                'Lahore, Punjab (Central Complex) & Jamia Faizane Shariat Lil-Banat, Paras, Kaghan, Pakistan.'
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {refId ? (
            <div className="card-surface space-y-4 border-gold p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-brand" />
              <h2 className="text-2xl font-bold text-primary">
                {t('آپ کا پیغام موصول ہو گیا!', 'Message Received!')}
              </h2>
              <p className="font-latin text-sm font-semibold text-muted">Ref: {refId}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={formatWhatsappHref(settings.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1F8A4C] px-5 py-2.5 text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('واٹس ایپ پر فوری بات کریں', 'Chat on WhatsApp')}
                </a>
                <button type="button" onClick={() => setRefId('')} className="btn-outline">
                  {t('نیا پیغام لکھیں', 'Send Another')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary">
                {t('پیغام ارسال کریں', 'Send an Inquiry')}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">{t('نام *', 'Name *')}</label>
                  <input
                    type="text"
                    required
                    className="field-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">{t('فون / واٹس ایپ *', 'Phone / WhatsApp *')}</label>
                  <input
                    type="tel"
                    required
                    className="field-input font-latin"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="field-label">{t('پیغام *', 'Message *')}</label>
                <textarea
                  required
                  rows={5}
                  className="field-input"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
                <Send className="h-4 w-4" />
                {submitting ? t('بھیجا جا رہا ہے...', 'Sending...') : t('پیغام بھیجیں', 'Send Message')}
              </button>
            </form>
          )}
        </div>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
