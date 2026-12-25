import { useEffect, useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { apiRequest, downloadAuthorizedFile } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { VOCATIONAL_COURSES } from '../../config/constants';
import StatusBadge from '../common/StatusBadge';

export default function AdminCourses({ onNotify }) {
  const { isUr, t } = useLang();
  const [rows, setRows] = useState([]);
  const [courseFilter, setCourseFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const q = courseFilter !== 'all' ? `?courseName=${encodeURIComponent(courseFilter)}` : '';
      const data = await apiRequest(`/courses${q}`, { auth: true });
      setRows(data.registrations || []);
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseFilter]);

  const updateStatus = async (id, status) => {
    try {
      await apiRequest(`/courses/${id}`, { method: 'PUT', body: { status }, auth: true });
      onNotify(t('طالبہ کی حالت اپڈیٹ ہو گئی', 'Registration updated'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const remove = async (id) => {
    if (!window.confirm(t('ریکارڈ حذف کریں؟', 'Delete registration?'))) return;
    try {
      await apiRequest(`/courses/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('حذف کر دیا گیا', 'Deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const handleExport = async () => {
    try {
      const q = courseFilter !== 'all' ? `?courseName=${encodeURIComponent(courseFilter)}` : '';
      await downloadAuthorizedFile(`/courses/export${q}`, 'women-courses-registrations.csv');
      onNotify(t('CSV فائل ڈاؤن لوڈ ہو گئی', 'CSV exported'));
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          className="field-input w-auto py-2 text-xs"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="all">{t('تمام کورسز', 'All Courses')}</option>
          {VOCATIONAL_COURSES.map((c) => (
            <option key={c.name} value={c.name}>{isUr ? c.name : c.enName}</option>
          ))}
        </select>

        <button type="button" onClick={handleExport} className="btn-primary text-xs">
          <Download className="h-4 w-4" />
          {t('CSV ایکسپورٹ کریں', 'Export CSV')}
        </button>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-emerald-brand text-white">
            <tr>
              <th className="p-3 text-right">{t('طالبہ', 'Student')}</th>
              <th className="p-3 text-right">{t('کورس', 'Course')}</th>
              <th className="p-3 text-right">{t('بیچ', 'Batch')}</th>
              <th className="p-3 text-right">{t('شہر / تعلیم', 'City / Ed')}</th>
              <th className="p-3 text-right">{t('حالت', 'Status')}</th>
              <th className="p-3 text-right">{t('اقدامات', 'Actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderline">
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-muted">لوڈ ہو رہا ہے...</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={6} className="p-6 text-center text-muted">{t('کوئی رجسٹریشن نہیں', 'No registrations')}</td></tr>
            ) : (
              rows.map((r) => (
                <tr key={r._id} className="hover:bg-canvas/70">
                  <td className="p-3">
                    <div className="font-semibold">{r.studentName}</div>
                    <div className="font-latin text-xs text-muted">{r.phone}</div>
                  </td>
                  <td className="p-3 text-xs font-bold text-primary">{r.courseName}</td>
                  <td className="p-3 text-xs">{r.batchName}</td>
                  <td className="p-3 text-xs">
                    {r.city} {r.education ? `• ${r.education}` : ''}
                  </td>
                  <td className="p-3"><StatusBadge status={r.status} lang={isUr ? 'ur' : 'en'} /></td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5">
                      <select
                        className="rounded-lg border border-borderline px-2 py-1 text-xs"
                        value={r.status}
                        onChange={(e) => updateStatus(r._id, e.target.value)}
                      >
                        <option value="pending">{t('زیرِ التواء', 'Pending')}</option>
                        <option value="enrolled">{t('داخلہ مکمل', 'Enrolled')}</option>
                        <option value="completed">{t('مکمل', 'Completed')}</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => remove(r._id)}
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
