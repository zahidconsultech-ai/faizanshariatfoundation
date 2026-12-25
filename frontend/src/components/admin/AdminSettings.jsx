import { useEffect, useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { useSettings } from '../../context/SettingsContext';

export default function AdminSettings({ onNotify }) {
  const { t } = useLang();
  const { refreshSettings } = useSettings();
  const [form, setForm] = useState({
    fatwaSubscribers: 30000,
    housesBuilt: 8,
    lahoreCenterProgress: 22,
    activeDepartmentsCount: 10,
    yearEstablished: 2015,
    whatsappNumber: '0321-4061265',
    emailsText: '',
    facebookUrl: '',
    bankAccounts: [],
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiRequest('/settings').then((data) => {
      const s = data.settings || {};
      setForm({
        fatwaSubscribers: s.fatwaSubscribers ?? 30000,
        housesBuilt: s.housesBuilt ?? 8,
        lahoreCenterProgress: s.lahoreCenterProgress ?? 22,
        activeDepartmentsCount: s.activeDepartmentsCount ?? 10,
        yearEstablished: s.yearEstablished ?? 2015,
        whatsappNumber: s.whatsappNumber || '0321-4061265',
        emailsText: (s.emails || []).join(', '),
        facebookUrl: s.facebookUrl || '',
        bankAccounts: s.bankAccounts || [],
      });
    });
  }, []);

  const updateAccount = (idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      bankAccounts: prev.bankAccounts.map((acc, i) => (i === idx ? { ...acc, [field]: value } : acc)),
    }));
  };

  const addAccount = () => {
    setForm((prev) => ({
      ...prev,
      bankAccounts: [
        ...prev.bankAccounts,
        { title: 'فیضانِ شریعت فاؤنڈیشن', bankName: '', accountNo: '', iban: '', purpose: 'عام فنڈ' },
      ],
    }));
  };

  const removeAccount = (idx) => {
    setForm((prev) => ({
      ...prev,
      bankAccounts: prev.bankAccounts.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        fatwaSubscribers: Number(form.fatwaSubscribers),
        housesBuilt: Number(form.housesBuilt),
        lahoreCenterProgress: Number(form.lahoreCenterProgress),
        activeDepartmentsCount: Number(form.activeDepartmentsCount),
        yearEstablished: Number(form.yearEstablished),
        whatsappNumber: form.whatsappNumber.trim(),
        emails: form.emailsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        facebookUrl: form.facebookUrl.trim(),
        bankAccounts: form.bankAccounts.filter((a) => a.title && a.bankName && a.accountNo),
      };
      await apiRequest('/settings', { method: 'PUT', body: payload, auth: true });
      await refreshSettings();
      onNotify(t('سیٹنگز محفوظ ہو گئیں', 'Settings saved'));
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="card-surface p-6 space-y-4">
        <h3 className="text-lg font-bold text-primary">
          {t('ڈائنامک کاؤنٹرز اور رابطہ معلومات', 'Impact Counters & Contact Info')}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="field-label">{t('فتویٰ سبسکرائبرز', 'Fatwa Subscribers')}</label>
            <input type="number" className="field-input font-latin" value={form.fatwaSubscribers} onChange={(e) => setForm({ ...form, fatwaSubscribers: e.target.value })} />
          </div>
          <div>
            <label className="field-label">{t('علماء کے گھر', 'Houses Built')}</label>
            <input type="number" className="field-input font-latin" value={form.housesBuilt} onChange={(e) => setForm({ ...form, housesBuilt: e.target.value })} />
          </div>
          <div>
            <label className="field-label">{t('لاہور مرکز پیش رفت %', 'Lahore Center %')}</label>
            <input type="number" min="0" max="100" className="field-input font-latin" value={form.lahoreCenterProgress} onChange={(e) => setForm({ ...form, lahoreCenterProgress: e.target.value })} />
          </div>
          <div>
            <label className="field-label">{t('فعال شعبے', 'Active Departments')}</label>
            <input type="number" className="field-input font-latin" value={form.activeDepartmentsCount} onChange={(e) => setForm({ ...form, activeDepartmentsCount: e.target.value })} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">{t('واٹس ایپ نمبر', 'WhatsApp Number')}</label>
            <input className="field-input font-latin" dir="ltr" value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} />
          </div>
          <div>
            <label className="field-label">{t('فیس بک لنک', 'Facebook URL')}</label>
            <input className="field-input font-latin" dir="ltr" value={form.facebookUrl} onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="field-label">{t('ای میلز (کوما سے الگ کریں)', 'Emails (comma separated)')}</label>
          <input className="field-input font-latin" dir="ltr" value={form.emailsText} onChange={(e) => setForm({ ...form, emailsText: e.target.value })} />
        </div>
      </div>

      {/* Bank Accounts */}
      <div className="card-surface p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-primary">
            {t('بینک / ایزی پیسہ / جاز کیش اکاؤنٹس', 'Bank & Mobile Accounts')}
          </h3>
          <button type="button" onClick={addAccount} className="btn-outline text-xs">
            <Plus className="h-4 w-4" />
            {t('اکاؤنٹ شامل کریں', 'Add Account')}
          </button>
        </div>

        {form.bankAccounts.map((acc, idx) => (
          <div key={idx} className="rounded-xl border border-borderline bg-canvas p-4 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="field-input" placeholder={t('اکاؤنٹ ٹائٹل', 'Account Title')} value={acc.title} onChange={(e) => updateAccount(idx, 'title', e.target.value)} />
              <input className="field-input" placeholder={t('بینک / والٹ نام', 'Bank / Wallet Name')} value={acc.bankName} onChange={(e) => updateAccount(idx, 'bankName', e.target.value)} />
              <input className="field-input font-latin" dir="ltr" placeholder="Account No" value={acc.accountNo} onChange={(e) => updateAccount(idx, 'accountNo', e.target.value)} />
              <input className="field-input font-latin" dir="ltr" placeholder="IBAN (optional)" value={acc.iban || ''} onChange={(e) => updateAccount(idx, 'iban', e.target.value)} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <input className="field-input" placeholder={t('مد / مقصد', 'Purpose')} value={acc.purpose || ''} onChange={(e) => updateAccount(idx, 'purpose', e.target.value)} />
              <button type="button" onClick={() => removeAccount(idx)} className="rounded-lg border border-rose-200 p-2 text-rose-700 hover:bg-rose-50">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button type="submit" disabled={saving} className="btn-primary">
        <Save className="h-4 w-4" />
        {saving ? t('محفوظ ہو رہا ہے...', 'Saving...') : t('تمام سیٹنگز محفوظ کریں', 'Save Settings')}
      </button>
    </form>
  );
}
