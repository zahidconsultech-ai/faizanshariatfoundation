import { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import StatusBadge from '../common/StatusBadge';

const EMPTY = {
  titleUr: '',
  titleEn: '',
  location: '',
  category: 'lahore_center',
  status: 'active',
  targetAmount: 0,
  collectedAmount: 0,
  progressPercent: 0,
  descriptionUr: '',
  isFeatured: true,
};

export default function AdminProjects({ onNotify, canDelete }) {
  const { isUr, t } = useLang();
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = async () => {
    try {
      const data = await apiRequest('/projects');
      setProjects(data.projects || []);
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        targetAmount: Number(form.targetAmount) || 0,
        collectedAmount: Number(form.collectedAmount) || 0,
        progressPercent: Number(form.progressPercent) || 0,
      };
      if (editing === 'new') {
        await apiRequest('/projects', { method: 'POST', body: payload, auth: true });
        onNotify(t('نیا منصوبہ شامل ہو گیا', 'Project created'));
      } else {
        await apiRequest(`/projects/${editing._id}`, { method: 'PUT', body: payload, auth: true });
        onNotify(t('منصوبہ اپڈیٹ ہو گیا', 'Project updated'));
      }
      setEditing(null);
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const remove = async (id) => {
    if (!window.confirm(t('منصوبہ حذف کریں؟', 'Delete project?'))) return;
    try {
      await apiRequest(`/projects/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('حذف کر دیا گیا', 'Deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setEditing('new');
          }}
          className="btn-primary text-xs"
        >
          <Plus className="h-4 w-4" />
          {t('نیا منصوبہ', 'Add Project')}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p._id} className="card-surface p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-primary">{p.titleUr}</h3>
                <p className="text-xs text-muted">{p.location}</p>
              </div>
              <StatusBadge status={p.status} lang={isUr ? 'ur' : 'en'} />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between font-latin text-xs text-muted">
                <span>Progress</span>
                <span>{p.progressPercent}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-canvas">
                <div className="h-full rounded-full bg-gold" style={{ width: `${p.progressPercent || 0}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setForm({
                    titleUr: p.titleUr,
                    titleEn: p.titleEn || '',
                    location: p.location,
                    category: p.category,
                    status: p.status,
                    targetAmount: p.targetAmount || 0,
                    collectedAmount: p.collectedAmount || 0,
                    progressPercent: p.progressPercent || 0,
                    descriptionUr: p.descriptionUr,
                    isFeatured: Boolean(p.isFeatured),
                  });
                  setEditing(p);
                }}
                className="btn-outline px-3 py-1.5 text-xs"
              >
                <Edit3 className="h-3.5 w-3.5" />
                {t('ترمیم', 'Edit')}
              </button>
              {canDelete && (
                <button
                  type="button"
                  onClick={() => remove(p._id)}
                  className="rounded-lg border border-rose-200 p-1.5 text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3">
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-borderline pb-2">
              <h3 className="font-bold text-primary">{editing === 'new' ? t('نیا منصوبہ', 'New Project') : t('ترمیم منصوبہ', 'Edit Project')}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <input required className="field-input" placeholder={t('اردو عنوان *', 'Urdu Title *')} value={form.titleUr} onChange={(e) => setForm({ ...form, titleUr: e.target.value })} />
            <input className="field-input font-en" dir="ltr" placeholder="English Title" value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} />
            <input required className="field-input" placeholder={t('مقام *', 'Location *')} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <select className="field-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="jamia">jamia</option>
                <option value="lahore_center">lahore_center</option>
                <option value="studio">studio</option>
                <option value="scholar_house">scholar_house</option>
                <option value="relief">relief</option>
              </select>
              <select className="field-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="active">active</option>
                <option value="planned">planned</option>
                <option value="completed">completed</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-xs text-muted">Target PKR</label>
                <input type="number" className="field-input font-latin" value={form.targetAmount} onChange={(e) => setForm({ ...form, targetAmount: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-muted">Collected PKR</label>
                <input type="number" className="field-input font-latin" value={form.collectedAmount} onChange={(e) => setForm({ ...form, collectedAmount: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-muted">Progress %</label>
                <input type="number" min="0" max="100" className="field-input font-latin" value={form.progressPercent} onChange={(e) => setForm({ ...form, progressPercent: e.target.value })} />
              </div>
            </div>
            <textarea required rows={3} className="field-input" placeholder={t('تفصیل *', 'Description *')} value={form.descriptionUr} onChange={(e) => setForm({ ...form, descriptionUr: e.target.value })} />
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              {t('سرورق پر نمایاں کریں', 'Feature on Home Page')}
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="btn-outline">{t('منسوخ', 'Cancel')}</button>
              <button type="submit" className="btn-primary">{t('محفوظ کریں', 'Save')}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
