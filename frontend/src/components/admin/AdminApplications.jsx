import { useEffect, useState } from 'react';
import { ExternalLink, Trash2 } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { APPLICATION_TYPES } from '../../config/constants';
import StatusBadge from '../common/StatusBadge';

export default function AdminApplications({ onNotify }) {
  const { isUr, t } = useLang();
  const [apps, setApps] = useState([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const q = typeFilter !== 'all' ? `?type=${typeFilter}` : '';
      const data = await apiRequest(`/applications${q}`, { auth: true });
      setApps(data.applications || []);
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeFilter]);

  const updateStatus = async (id, status) => {
    try {
      await apiRequest(`/applications/${id}`, { method: 'PUT', body: { status }, auth: true });
      onNotify(t('حالت اپڈیٹ ہو گئی', 'Status updated'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const remove = async (id) => {
    if (!window.confirm(t('درخواست حذف کریں؟', 'Delete application?'))) return;
    try {
      await apiRequest(`/applications/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('حذف ہو گئی', 'Deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const typeLabel = (val) => {
    const found = APPLICATION_TYPES.find((a) => a.value === val);
    return found ? (isUr ? found.labelUr : found.labelEn) : val;
  };

  return (
    <div className="space-y-4">
      <select
        className="field-input w-auto py-2 text-xs"
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
      >
        <option value="all">{t('تمام درخواستیں', 'All Types')}</option>
        {APPLICATION_TYPES.map((a) => (
          <option key={a.value} value={a.value}>{isUr ? a.labelUr : a.labelEn}</option>
        ))}
      </select>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[780px] text-sm">
          <thead className="bg-emerald-brand text-white">
            <tr>
              <th className="p-3 text-right">{t('قسم', 'Type')}</th>
              <th className="p-3 text-right">{t('درخواست گزار', 'Applicant')}</th>
              <th className="p-3 text-right">{t('شہر', 'City')}</th>
              <th className="p-3 text-right">{t('تفصیل', 'Details')}</th>
              <th className="p-3 text-right">{t('حالت', 'Status')}</th>
              <th className="p-3 text-right">{t('اقدامات', 'Actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderline">
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-muted">لوڈ ہو رہا ہے...</td></tr>
            ) : apps.length === 0 ? (
              <tr><td colSpan={6} className="p-6 text-center text-muted">{t('کوئی درخواست نہیں', 'No applications')}</td></tr>
            ) : (
              apps.map((app) => (
                <tr key={app._id} className="hover:bg-canvas/70 align-top">
                  <td className="p-3 text-xs font-bold text-primary">{typeLabel(app.type)}</td>
                  <td className="p-3">
                    <div className="font-semibold">{app.applicantName}</div>
                    <div className="font-latin text-xs text-muted">{app.phone}</div>
                  </td>
                  <td className="p-3 text-xs">{app.city}</td>
                  <td className="p-3 text-xs max-w-xs text-muted">{app.details}</td>
                  <td className="p-3"><StatusBadge status={app.status} lang={isUr ? 'ur' : 'en'} /></td>
                  <td className="p-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        className="rounded-lg border border-borderline px-2 py-1 text-xs"
                        value={app.status}
                        onChange={(e) => updateStatus(app._id, e.target.value)}
                      >
                        <option value="new">{t('نئی', 'New')}</option>
                        <option value="under_review">{t('جائزہ', 'Review')}</option>
                        <option value="approved">{t('منظور', 'Approved')}</option>
                        <option value="rejected">{t('مسترد', 'Rejected')}</option>
                      </select>
                      {app.attachmentUrl && (
                        <a
                          href={app.attachmentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-borderline p-1.5 text-primary hover:border-gold"
                          title={t('فائل دیکھیں', 'View Attachment')}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => remove(app._id)}
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-700"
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
    </div>
  );
}
