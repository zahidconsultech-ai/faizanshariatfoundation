export default function Logo({ compact = false, light = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
          light
            ? 'border-gold/70 bg-emerald-brand/70 text-gold'
            : 'border-gold/60 bg-primary text-gold'
        }`}
      >
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M32 6L54 19V45L32 58L10 45V19L32 6Z"
            stroke="#C59D43"
            strokeWidth="3"
          />
          <path
            d="M37 21C32 20 26.8 22.3 24.3 26.7C21.1 32.3 23 39.4 28.6 42.6C32.7 45 37.8 44.4 41.2 41.5C37 42 32.7 39.7 30.8 35.6C28.6 30.8 30.6 25.1 35.5 22.8C36.1 22.5 36.6 21.7 37 21Z"
            fill="#C59D43"
          />
          <circle cx="38.5" cy="26.5" r="2.6" fill="#E3C982" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div
            className={`text-base font-bold sm:text-lg ${
              light ? 'text-white' : 'text-primary'
            }`}
          >
            فیضانِ شریعت فاؤنڈیشن
          </div>
          <div
            className={`font-en text-[11px] tracking-wide ${
              light ? 'text-gold-light' : 'text-muted'
            }`}
          >
            Faizane Shariat Foundation
          </div>
        </div>
      )}
    </div>
  );
}
