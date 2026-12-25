import { MessageCircle } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { formatWhatsappHref } from '../../config/constants';

export default function WhatsAppFloat() {
  const { settings } = useSettings();
  return (
    <a
      href={formatWhatsappHref(settings.whatsappNumber)}
      target="_blank"
      rel="noreferrer"
      className="no-print fixed bottom-5 left-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#1F8A4C] px-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#19733F] sm:h-14 sm:px-5"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden font-latin sm:inline">{settings.whatsappNumber}</span>
    </a>
  );
}
