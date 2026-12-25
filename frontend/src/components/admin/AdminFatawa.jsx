import { useEffect, useState } from 'react';
import { Plus, Copy, Trash2, Edit3, Search, X } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { useSettings } from '../../context/SettingsContext';
import { FATWA_CATEGORIES } from '../../config/constants';
import { buildFatwaWhatsappText } from '../fatwa/FatwaModal';
import StatusBadge from '../common/StatusBadge';

const EMPTY_FORM = {
  questionTitle: '',
  questionBody: '',
  answerBody: '',
  category: 'عبادات',
  answeredBy: 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
  pdfUrl: '',
  status: 'published',
  isPublic: true,
};

export default function AdminFatawa({ onNotify }) {
  const { isUr, t } = useLang();
  const { settings } = useSettings();
  const [fatawa, setFatawa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null); // null | 'new' | fatwa object
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '50' });
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (q.trim()) params.set('q', q.trim());
      const data = await apiRequest(`/fatawa/admin/all?${params.toString()}`, { auth: true });
      setFatawa(data.fatawa || []);
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditing('new');
  };

  const openEdit = (item) => {
    setForm({
      questionTitle: item.questionTitle || '',
      questionBody: item.questionBody || '',
      answerBody: item.answerBody || '',
      category: item.category || 'متفرقات',
      answeredBy: item.answeredBy || 'دارالافتاء فیضانِ شریعت فاؤنڈیشن',
      pdfUrl: item.pdfUrl || '',
      status: item.status || 'pending',
      isPublic: Boolean(item.isPublic),
    });
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing === 'new') {
        await apiRequest('/fatawa/admin', { method: 'POST', body: form, auth: true });
        onNotify(t('نیا فتویٰ محفوظ ہو گیا', 'Fatwa created'));
      } else {
        await apiRequest(`/fatawa/admin/${editing._id}`, {
          method: 'PUT',
          body: form,
          auth: true,
        });
        onNotify(t('فتویٰ اپڈیٹ ہو گیا', 'Fatwa updated'));
      }
      setEditing(null);
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('کیا آپ واقعی یہ فتویٰ حذف کرنا چاہتے ہیں؟', 'Delete this Fatwa?'))) return;
    try {
      await apiRequest(`/fatawa/admin/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('فتویٰ حذف کر دیا گیا', 'Fatwa deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const copyWhatsapp = async (fatwa) => {
    try {
      await navigator.clipboard.writeText(buildFatwaWhatsappText(fatwa, settings.whatsappNumber));
      onNotify(t('واٹس ایپ براڈکاسٹ فارمیٹ کاپی ہو گیا!', 'WhatsApp share text copied!'));
    } catch {
      onNotify(t('کاپی نہ ہو سکا', 'Failed to copy'), 'error');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            className="field-input w-auto py-2 text-xs"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">{t('تمام حالتیں', 'All Status')}</option>
            <option value="pending">{t('زیرِ التواء', 'Pending')}</option>
            <option value="in_review">{t('زیرِ غور', 'In Review')}</option>
            <option value="answered">{t('جواب تیار', 'Answered')}</option>
            <option value="published">{t('شائع شدہ', 'Published')}</option>
          </select>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              load();
            }}
            className="flex gap-1.5"
          >
            <input
              type="text"
              className="field-input py-2 text-xs"
              placeholder={t('کوڈ یا عنوان...', 'Code or title...')}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit" className="btn-outline px-3 py-2">
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        <button type="button" onClick={openCreate} className="btn-primary text-xs">
          <Plus className="h-4 w-4" />
          {t('نیا فتویٰ شامل کریں', 'Add Fatwa')}
        </button>
      </div>

      {/* Table */}
      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-emerald-brand text-white">
            <tr>
              <th className="p-3 text-right font-semibold">{t('کوڈ', 'Code')}</th>
              <th className="p-3 text-right font-semibold">{t('سوال', 'Question')}</th>
              <th className="p-3 text-right font-semibold">{t('زمرہ', 'Category')}</th>
              <th className="p-3 text-right font-semibold">{t('حالت', 'Status')}</th>
              <th className="p-3 text-right font-semibold">{t('عوامی', 'Public')}</th>
              <th className="p-3 text-right font-semibold">{t('اقدامات', 'Actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderline">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-muted">لوڈ ہو رہا ہے...</td>
              </tr>
            ) : fatawa.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-muted">{t('کوئی ریکارڈ نہیں', 'No records')}</td>
              </tr>
            ) : (
              fatawa.map((f) => (
                <tr key={f._id} className="hover:bg-canvas/70">
                  <td className="p-3 font-latin text-xs font-bold text-primary">{f.trackingCode}</td>
                  <td className="p-3 font-semibold text-ink max-w-xs truncate">{f.questionTitle}</td>
                  <td className="p-3 text-xs">{f.category}</td>
                  <td className="p-3"><StatusBadge status={f.status} lang={isUr ? 'ur' : 'en'} /></td>
                  <td className="p-3 text-xs">{f.isPublic ? t('ہاں', 'Yes') : t('نجی', 'Private')}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(f)}
                        className="rounded-lg border border-borderline p-1.5 text-primary hover:border-gold"
                        title={t('ترمیم / جواب لکھیں', 'Edit / Answer')}
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => copyWhatsapp(f)}
                        className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-800 hover:bg-emerald-100"
                        title={t('واٹس ایپ فارمیٹ کاپی کریں', 'Copy WhatsApp Format')}
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(f._id)}
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-700 hover:bg-rose-50"
                        title={t('حذف کریں', 'Delete')}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gold/40 bg-white p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-borderline pb-3">
              <h3 className="text-lg font-bold text-primary">
                {editing === 'new'
                  ? t('نیا فتویٰ تحریر کریں', 'Add New Fatwa')
                  : `${t('فتویٰ ترمیم:', 'Edit Fatwa:')} ${editing.trackingCode}`}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-muted hover:text-primary">
                <X className="h-5 w-5" />
              </button>
            </div>

            {editing !== 'new' && editing.askerContact && (
              <div className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900 font-latin">
                Private Asker Contact: {editing.askerContact} {editing.askerName ? `(${editing.askerName})` : ''}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="field-label">{t('زمرہ', 'Category')}</label>
                <select className="field-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {FATWA_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">{t('حالت', 'Status')}</label>
                <select className="field-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="pending">{t('زیرِ التواء', 'Pending')}</option>
                  <option value="in_review">{t('زیرِ غور', 'In Review')}</option>
                  <option value="answered">{t('جواب تیار', 'Answered')}</option>
                  <option value="published">{t('شائع شدہ', 'Published')}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="field-label">{t('سوال کا عنوان *', 'Question Title *')}</label>
              <input required className="field-input" value={form.questionTitle} onChange={(e) => setForm({ ...form, questionTitle: e.target.value })} />
            </div>

            <div>
              <label className="field-label">{t('مکمل سوال *', 'Question Body *')}</label>
              <textarea required rows={3} className="field-input" value={form.questionBody} onChange={(e) => setForm({ ...form, questionBody: e.target.value })} />
            </div>

            <div>
              <label className="field-label">{t('شرعی جواب', 'Answer Body')}</label>
              <textarea rows={6} className="field-input" value={form.answerBody} onChange={(e) => setForm({ ...form, answerBody: e.target.value })} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="field-label">{t('جواب دہندہ', 'Answered By')}</label>
                <input className="field-input" value={form.answeredBy} onChange={(e) => setForm({ ...form, answeredBy: e.target.value })} />
              </div>
              <div>
                <label className="field-label">{t('PDF لنک (اختیاری)', 'PDF URL (Optional)')}</label>
                <input className="field-input font-latin" dir="ltr" value={form.pdfUrl} onChange={(e) => setForm({ ...form, pdfUrl: e.target.value })} />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm font-semibold text-primary">
              <input
                type="checkbox"
                checked={form.isPublic}
                onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              {t('ویب سائٹ پر عوامی طور پر شائع کریں (Published ہونا ضروری ہے)', 'Publish publicly on website')}
            </label>

            <div className="flex justify-end gap-2 border-t border-borderline pt-3">
              <button type="button" onClick={() => setEditing(null)} className="btn-outline">
                {t('منسوخ', 'Cancel')}
              </button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? t('محفوظ ہو رہا ہے...', 'Saving...') : t('محفوظ کریں', 'Save Fatwa')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
