import {
  ShieldCheckIcon,
  UserGroupIcon,
  StarIcon,
  ClockIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  HeartIcon,
  ClipboardDocumentCheckIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PlayIcon,
  Bars3Icon,
  XMarkIcon,
  CheckCircleIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";

// Custom SVG Icons
const ToothIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2C9.5 2 7.5 3.5 7 5.5C6.5 7.5 5 8 4 9C3 10 2.5 12 3 14C3.5 16 4.5 20 6 22C7 22 8 19 9 17C9.5 16 10.5 15.5 12 15.5C13.5 15.5 14.5 16 15 17C16 19 17 22 18 22C19.5 20 20.5 16 21 14C21.5 12 21 10 20 9C19 8 17.5 7.5 17 5.5C16.5 3.5 14.5 2 12 2Z" />
  </svg>
);

const AnxietyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="28" fill="#FEF3C7" />
    <circle cx="22" cy="26" r="4" fill="#0F172A" />
    <circle cx="42" cy="26" r="4" fill="#0F172A" />
    <path
      d="M22 42C22 42 27 38 32 38C37 38 42 42 42 42"
      stroke="#0F172A"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M16 18L24 22M48 18L40 22"
      stroke="#0F172A"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const TimeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="28" fill="#DBEAFE" />
    <circle cx="32" cy="32" r="20" stroke="#0891B2" strokeWidth="3" />
    <path d="M32 18V32L40 38" stroke="#0891B2" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const MoneyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="28" fill="#D1FAE5" />
    <rect x="14" y="22" width="36" height="24" rx="4" stroke="#0891B2" strokeWidth="3" />
    <circle cx="32" cy="34" r="6" stroke="#0891B2" strokeWidth="2" />
    <path d="M20 28V28.01M44 40V40.01" stroke="#0891B2" strokeWidth="3" strokeLinecap="round" />
    <path d="M14 14L50 50" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const StethoscopeIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
    <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
    <circle cx="20" cy="10" r="2" />
  </svg>
);

// Icon mapping
const iconMap = {
  shield: ShieldCheckIcon,
  users: UserGroupIcon,
  star: StarIcon,
  starSolid: StarSolidIcon,
  clock: ClockIcon,
  calendar: CalendarIcon,
  building: BuildingOfficeIcon,
  heart: HeartIcon,
  clipboard: ClipboardDocumentCheckIcon,
  phone: PhoneIcon,
  envelope: EnvelopeIcon,
  mapPin: MapPinIcon,
  chevronDown: ChevronDownIcon,
  chevronUp: ChevronUpIcon,
  play: PlayIcon,
  menu: Bars3Icon,
  close: XMarkIcon,
  check: CheckCircleIcon,
  sparkles: SparklesIcon,
  tooth: ToothIcon,
  anxiety: AnxietyIcon,
  time: TimeIcon,
  money: MoneyIcon,
  whatsapp: WhatsAppIcon,
  stethoscope: StethoscopeIcon,
};

export const Icon = ({ name, className = "w-6 h-6" }) => {
  const IconComponent = iconMap[name];
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  return <IconComponent className={className} />;
};

export default Icon;
