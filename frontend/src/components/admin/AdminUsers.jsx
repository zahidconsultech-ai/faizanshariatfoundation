import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { ROLE_LABELS } from '../../config/constants';

export default function AdminUsers({ onNotify }) {
  const { isUr, t } = useLang();
  const [users, setUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'mufti_editor' });

  const load = async () => {
    try {
      const data = await apiRequest('/auth/users', { auth: true });
      setUsers(data.users || []);
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createUser = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/auth/users', { method: 'POST', body: form, auth: true });
      onNotify(t('نیا یوزر شامل ہو گیا', 'User created'));
      setModalOpen(false);
      setForm({ name: '', email: '', password: '', role: 'mufti_editor' });
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const toggleActive = async (u) => {
    try {
      await apiRequest(`/auth/users/${u._id}`, {
        method: 'PUT',
        body: { isActive: !u.isActive },
        auth: true,
      });
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm(t('یوزر حذف کریں؟', 'Delete user?'))) return;
    try {
      await apiRequest(`/auth/users/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('یوزر حذف ہو گیا', 'Deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button type="button" onClick={() => setModalOpen(true)} className="btn-primary text-xs">
          <Plus className="h-4 w-4" />
          {t('نیا ایڈمن / کوآرڈینیٹر بنائیں', 'Add Staff User')}
        </button>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="bg-emerald-brand text-white">
            <tr>
              <th className="p-3 text-right">{t('نام', 'Name')}</th>
              <th className="p-3 text-right">{t('ای میل', 'Email')}</th>
              <th className="p-3 text-right">{t('کردار (Role)', 'Role')}</th>
              <th className="p-3 text-right">{t('حالت', 'Status')}</th>
              <th className="p-3 text-right">{t('اقدامات', 'Actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderline">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-canvas/70">
                <td className="p-3 font-semibold">{u.name}</td>
                <td className="p-3 font-latin text-xs">{u.email}</td>
                <td className="p-3 text-xs font-bold text-primary">
                  {ROLE_LABELS[u.role]?.[isUr ? 'ur' : 'en'] || u.role}
                </td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleActive(u)}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      u.isActive ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                    }`}
                  >
                    {u.isActive ? t('فعال', 'Active') : t('معطل', 'Inactive')}
                  </button>
                </td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => deleteUser(u._id)}
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3">
          <form onSubmit={createUser} className="w-full max-w-md rounded-2xl bg-white p-6 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-borderline pb-2">
              <h3 className="font-bold text-primary">{t('نیا اسٹاف اکاؤنٹ', 'New Staff Account')}</h3>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <input required className="field-input" placeholder={t('نام *', 'Name *')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required type="email" dir="ltr" className="field-input font-latin" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input required minLength={6} type="password" dir="ltr" className="field-input font-latin" placeholder="Password (min 6 chars) *" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <select className="field-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {Object.entries(ROLE_LABELS).map(([k, lbl]) => (
                <option key={k} value={k}>{lbl[isUr ? 'ur' : 'en']}</option>
              ))}
            </select>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="btn-outline">{t('منسوخ', 'Cancel')}</button>
              <button type="submit" className="btn-primary">{t('بنائیں', 'Create')}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
