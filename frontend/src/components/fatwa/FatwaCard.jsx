import { Eye, ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { useLang } from '../../context/LangContext';

export default function FatwaCard({ fatwa, onOpen }) {
  const { isUr, t } = useLang();
  const ArrowIcon = isUr ? ArrowLeft : ArrowRight;

  return (
    <article
      onClick={() => onOpen?.(fatwa)}
      className="card-surface group flex cursor-pointer flex-col justify-between p-5 transition hover:border-gold hover:shadow-soft"
    >
      <div>
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
            <FileText className="h-3.5 w-3.5 text-gold" />
            {fatwa.category}
          </span>
          <span className="font-latin text-xs font-medium text-muted">
            {fatwa.trackingCode}
          </span>
        </div>
        <h3 className="text-lg font-bold text-primary transition group-hover:text-emerald-brand">
          {fatwa.questionTitle}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">
          {fatwa.answerBody || fatwa.questionBody}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-borderline/70 pt-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1 font-latin">
          <Eye className="h-3.5 w-3.5" />
          {fatwa.views || 0}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:text-emerald-brand">
          {t('مکمل فتویٰ پڑھیں', 'Read Full Fatwa')}
          <ArrowIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
