const STATUS_STYLES = {
  pending: { bg: 'bg-amber-50 text-amber-800 border-amber-200', ur: 'زیرِ التواء', en: 'Pending' },
  in_review: { bg: 'bg-sky-50 text-sky-800 border-sky-200', ur: 'زیرِ غور', en: 'In Review' },
  answered: { bg: 'bg-indigo-50 text-indigo-800 border-indigo-200', ur: 'جواب تیار', en: 'Answered' },
  published: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', ur: 'شائع شدہ', en: 'Published' },
  new: { bg: 'bg-amber-50 text-amber-800 border-amber-200', ur: 'نئی درخواست', en: 'New' },
  under_review: { bg: 'bg-sky-50 text-sky-800 border-sky-200', ur: 'زیرِ جائزہ', en: 'Under Review' },
  approved: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', ur: 'منظور', en: 'Approved' },
  rejected: { bg: 'bg-rose-50 text-rose-800 border-rose-200', ur: 'مسترد', en: 'Rejected' },
  pending_verification: { bg: 'bg-amber-50 text-amber-800 border-amber-200', ur: 'تصدیق طلب', en: 'Pending Verification' },
  verified: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', ur: 'تصدیق شدہ', en: 'Verified' },
  enrolled: { bg: 'bg-sky-50 text-sky-800 border-sky-200', ur: 'داخلہ مکمل', en: 'Enrolled' },
  completed: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', ur: 'مکمل', en: 'Completed' },
  active: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', ur: 'جاری', en: 'Active' },
  planned: { bg: 'bg-gold-soft text-amber-900 border-gold/40', ur: 'منصوبہ بندی', en: 'Planned' },
};

export default function StatusBadge({ status, lang = 'ur' }) {
  const meta = STATUS_STYLES[status] || {
    bg: 'bg-slate-100 text-slate-700 border-slate-200',
    ur: status,
    en: status,
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.bg}`}
    >
      {lang === 'en' ? meta.en : meta.ur}
    </span>
  );
}
