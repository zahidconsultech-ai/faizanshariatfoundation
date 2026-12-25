import { X, Printer, MessageCircle, Copy, ExternalLink } from 'lucide-react';
import { useLang } from '../../context/LangContext';
import { useSettings } from '../../context/SettingsContext';
import { formatWhatsappHref } from '../../config/constants';

export function buildFatwaWhatsappText(fatwa, whatsappNumber = '0321-4061265') {
  return [
    '📚 *دارالافتاء فیضانِ شریعت فاؤنڈیشن*',
    `🔖 *کوڈ:* ${fatwa.trackingCode} | *شعبہ:* ${fatwa.category}`,
    '',
    `❓ *سوال:* ${fatwa.questionTitle}`,
    fatwa.questionBody ? `${fatwa.questionBody}` : '',
    '',
    '✅ *جواب:*',
    fatwa.answerBody || 'جواب زیرِ تیاری ہے۔',
    '',
    `✍️ ${fatwa.answeredBy || 'دارالافتاء فیضانِ شریعت فاؤنڈیشن'}`,
    `📲 واٹس ایپ فتاویٰ سروس: ${whatsappNumber}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export default function FatwaModal({ fatwa, onClose, onNotify }) {
  const { t } = useLang();
  const { settings } = useSettings();
  if (!fatwa) return null;

  const shareText = buildFatwaWhatsappText(fatwa, settings.whatsappNumber);
  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      onNotify?.(t('فتویٰ واٹس ایپ فارمیٹ میں کاپی ہو گیا', 'Fatwa copied in WhatsApp format'));
    } catch {
      onNotify?.(t('کاپی کرنے میں مسئلہ پیش آیا', 'Could not copy text'), 'error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gold/40 bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-borderline bg-primary px-5 py-4 text-white">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-gold px-2.5 py-0.5 font-bold text-primary">
                {fatwa.category}
              </span>
              <span className="font-latin text-gold-light">{fatwa.trackingCode}</span>
            </div>
            <h2 className="text-lg font-bold sm:text-xl">{fatwa.questionTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="no-print rounded-xl p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-5 sm:p-7">
          <div className="rounded-2xl border border-borderline bg-canvas p-4">
            <h3 className="mb-1.5 text-sm font-bold text-primary">
              {t('سوال:', 'Question:')}
            </h3>
            <p className="whitespace-pre-line text-ink">{fatwa.questionBody}</p>
          </div>

          <div className="rounded-2xl border border-gold/40 bg-gold-soft/45 p-5">
            <h3 className="mb-2 text-sm font-bold text-primary">
              {t('شرعی جواب:', 'Answer:')}
            </h3>
            <p className="whitespace-pre-line text-ink">
              {fatwa.answerBody || t('جواب زیرِ تیاری ہے۔', 'Answer is in progress.')}
            </p>
            <div className="mt-4 border-t border-gold/30 pt-3 text-xs font-semibold text-emerald-brand">
              {fatwa.answeredBy || 'دارالافتاء فیضانِ شریعت فاؤنڈیشن'}
            </div>
          </div>

          {fatwa.pdfUrl && (
            <a
              href={fatwa.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline no-print text-xs"
            >
              <ExternalLink className="h-4 w-4" />
              {t('پی ڈی ایف فتویٰ کھولیں', 'Open PDF Fatwa')}
            </a>
          )}

          {/* Action bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-borderline pt-4">
            <div className="flex flex-wrap gap-2">
              <a
                href={waShareUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1F8A4C] px-4 py-2 text-xs font-bold text-white hover:bg-[#19733F]"
              >
                <MessageCircle className="h-4 w-4" />
                {t('واٹس ایپ پر شیئر کریں', 'Share on WhatsApp')}
              </a>
              <button type="button" onClick={handleCopy} className="btn-outline px-3 py-2 text-xs">
                <Copy className="h-4 w-4" />
                {t('متن کاپی کریں', 'Copy Text')}
              </button>
              <button type="button" onClick={() => window.print()} className="btn-outline px-3 py-2 text-xs">
                <Printer className="h-4 w-4" />
                {t('پرنٹ کریں', 'Print')}
              </button>
            </div>
            <a
              href={formatWhatsappHref(settings.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="font-latin text-xs font-semibold text-emerald-brand hover:underline"
            >
              {settings.whatsappNumber}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
