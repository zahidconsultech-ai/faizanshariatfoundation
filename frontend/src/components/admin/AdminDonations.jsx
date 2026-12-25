import { useEffect, useState } from 'react';
import { Check, X, Trash2, ExternalLink } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useLang } from '../../context/LangContext';
import { formatPKR } from '../../config/constants';
import StatusBadge from '../common/StatusBadge';

export default function AdminDonations({ onNotify }) {
  const { isUr, t } = useLang();
  const [donations, setDonations] = useState([]);
  const [totalVerified, setTotalVerified] = useState(0);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const q = statusFilter !== 'all' ? `?status=${statusFilter}` : '';
      const data = await apiRequest(`/donations${q}`, { auth: true });
      setDonations(data.donations || []);
      setTotalVerified(data.totalVerifiedAmount || 0);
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

  const setStatus = async (id, status) => {
    try {
      await apiRequest(`/donations/${id}/status`, { method: 'PUT', body: { status }, auth: true });
      onNotify(t('عطیہ کی حالت اپڈیٹ ہو گئی', 'Donation status updated'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  const remove = async (id) => {
    if (!window.confirm(t('یہ ریکارڈ حذف کریں؟', 'Delete record?'))) return;
    try {
      await apiRequest(`/donations/${id}`, { method: 'DELETE', auth: true });
      onNotify(t('ریکارڈ حذف ہو گیا', 'Deleted'));
      load();
    } catch (err) {
      onNotify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          className="field-input w-auto py-2 text-xs"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">{t('تمام عطیات', 'All Donations')}</option>
          <option value="pending_verification">{t('تصدیق طلب', 'Pending Verification')}</option>
          <option value="verified">{t('تصدیق شدہ', 'Verified')}</option>
          <option value="rejected">{t('مسترد', 'Rejected')}</option>
        </select>

        <div className="rounded-xl border border-gold/50 bg-gold-soft px-4 py-2 text-sm font-bold text-primary">
          {t('تصدیق شدہ کل:', 'Verified Total:')}{' '}
          <span className="font-latin">PKR {formatPKR(totalVerified)}</span>
        </div>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-emerald-brand text-white">
            <tr>
              <th className="p-3 text-right">{t('رسید کوڈ', 'Receipt')}</th>
              <th className="p-3 text-right">{t('نام / فون', 'Donor')}</th>
              <th className="p-3 text-right">{t('رقم', 'Amount')}</th>
              <th className="p-3 text-right">{t('مقصد', 'Purpose')}</th>
              <th className="p-3 text-right">{t('طریقہ', 'Method')}</th>
              <th className="p-3 text-right">{t('حالت', 'Status')}</th>
              <th className="p-3 text-right">{t('اقدامات', 'Actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderline">
            {loading ? (
              <tr><td colSpan={7} className="p-6 text-center text-muted">لوڈ ہو رہا ہے...</td></tr>
            ) : donations.length === 0 ? (
              <tr><td colSpan={7} className="p-6 text-center text-muted">{t('کوئی ریکارڈ نہیں', 'No donations')}</td></tr>
            ) : (
              donations.map((d) => (
                <tr key={d._id} className="hover:bg-canvas/70">
                  <td className="p-3 font-latin text-xs font-bold text-primary">{d.receiptCode}</td>
                  <td className="p-3">
                    <div className="font-semibold">{d.donorName}</div>
                    <div className="font-latin text-xs text-muted">{d.phone}</div>
                  </td>
                  <td className="p-3 font-latin font-bold">PKR {formatPKR(d.amount)}</td>
                  <td className="p-3 text-xs">{d.purpose}</td>
                  <td className="p-3 font-latin text-xs">{d.paymentMethod}</td>
                  <td className="p-3"><StatusBadge status={d.status} lang={isUr ? 'ur' : 'en'} /></td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5">
                      {d.receiptImageUrl && (
                        <a
                          href={d.receiptImageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-borderline p-1.5 text-primary hover:border-gold"
                          title={t('رسید دیکھیں', 'View Receipt')}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setStatus(d._id, 'verified')}
                        className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-800"
                        title={t('تصدیق کریں', 'Verify')}
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus(d._id, 'rejected')}
                        className="rounded-lg border border-amber-200 bg-amber-50 p-1.5 text-amber-800"
                        title={t('مسترد کریں', 'Reject')}
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(d._id)}
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-700"
                        title={t('حذف', 'Delete')}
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
