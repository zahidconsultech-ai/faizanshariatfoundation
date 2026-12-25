import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit3, X } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';

const EMPTY = { titleUr: '', type: 'video', mediaUrl: '', descriptionUr: '', tags: '', isPublished: true };

export default function AdminMedia({ onNotify }) {
  const { t } = useLang();
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = async () => {
    try {
      const data = await apiRequest('/media/admin/all', { auth: true });
      setPosts(data.posts || []);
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
      if (editing === 'new') {
        await apiRequest('/media', { method: 'POST', body: form, auth: true });
        onNotify(t('میڈیا پوسٹ شامل ہو گئی', 'Post created'));
      } else {
        await apiRequest(`/media/${editing._id}`, { method: 'PUT', body: form, auth: true });
        onNotify(t('پوسٹ اپڈیٹ ہو گئی', 'Post updated'));
      }
      setEditing(null);
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const remove = async (id) => {
    if (!window.confirm(t('پوسٹ حذف کریں؟', 'Delete post?'))) return;
    try {
      await apiRequest(`/media/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('حذف کر دی گئی', 'Deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button type="button" onClick={() => { setForm(EMPTY); setEditing('new'); }} className="btn-primary text-xs">
          <Plus className="h-4 w-4" />
          {t('نئی میڈیا پوسٹ', 'Add Media Post')}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <div key={p._id} className="card-surface p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-brand">
              <span className="uppercase font-en">{p.type}</span>
              <span>{p.isPublished ? t('شائع', 'Published') : t('ڈرافٹ', 'Draft')}</span>
            </div>
            <h3 className="font-bold text-primary">{p.titleUr}</h3>
            <p className="line-clamp-2 text-xs text-muted">{p.descriptionUr}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setForm({
                    titleUr: p.titleUr,
                    type: p.type,
                    mediaUrl: p.mediaUrl || '',
                    descriptionUr: p.descriptionUr || '',
                    tags: (p.tags || []).join(', '),
                    isPublished: Boolean(p.isPublished),
                  });
                  setEditing(p);
                }}
                className="btn-outline px-3 py-1 text-xs"
              >
                <Edit3 className="h-3.5 w-3.5" />
                {t('ترمیم', 'Edit')}
              </button>
              <button
                type="button"
                onClick={() => remove(p._id)}
                className="rounded-lg border border-rose-200 p-1.5 text-rose-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3">
          <form onSubmit={handleSave} className="w-full max-w-lg rounded-2xl bg-white p-6 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-borderline pb-2">
              <h3 className="font-bold text-primary">{editing === 'new' ? t('نئی پوسٹ', 'New Post') : t('پوسٹ ترمیم', 'Edit Post')}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <input required className="field-input" placeholder={t('عنوان *', 'Title *')} value={form.titleUr} onChange={(e) => setForm({ ...form, titleUr: e.target.value })} />
            <select className="field-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="video">video</option>
              <option value="article">article</option>
              <option value="announcement">announcement</option>
            </select>
            <input className="field-input font-latin" dir="ltr" placeholder="YouTube / Facebook / Image URL" value={form.mediaUrl} onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })} />
            <textarea rows={3} className="field-input" placeholder={t('تفصیل', 'Description')} value={form.descriptionUr} onChange={(e) => setForm({ ...form, descriptionUr: e.target.value })} />
            <input className="field-input" placeholder={t('ٹیگز (کوما سے الگ کریں)', 'Tags (comma separated)')} value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
              {t('شائع کریں', 'Published')}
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
