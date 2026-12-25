import {
  Scale,
  HeartHandshake,
  Building2,
  GraduationCap,
  HandHeart,
  Landmark,
  BookOpen,
  Stethoscope,
  Scissors,
  Video,
} from 'lucide-react';

const ICON_MAP = {
  Scale,
  HeartHandshake,
  Building2,
  GraduationCap,
  HandHeart,
  Landmark,
  BookOpen,
  Stethoscope,
  Scissors,
  Video,
};

export default function DeptIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || BookOpen;
  return <Icon className={className} />;
}
