import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  Droplet,
  Flame,
  Heart,
  HeartPulse,
  LayoutDashboard,
  Lightbulb,
  List,
  Minus,
  Moon,
  Phone,
  Pill,
  Radio,
  Scale,
  ScrollText,
  Settings,
  Smartphone,
  Siren,
  Smile,
  Stethoscope,
  Syringe,
  Thermometer,
  TrendingDown,
  TrendingUp,
  User,
  Watch,
  Wind,
  XCircle,
  Zap
} from 'lucide-react';

export function Icon({ icon: IconComponent, size = 18, className = '', strokeWidth = 2, ...props }) {
  if (!IconComponent) return null;
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={`icon ${className}`.trim()}
      aria-hidden
      {...props}
    />
  );
}

export function WithIcon({ icon: IconComponent, as: Tag = 'span', className = '', iconSize = 18, children }) {
  return (
    <Tag className={`with-icon ${className}`.trim()}>
      {IconComponent && <Icon icon={IconComponent} size={iconSize} className="with-icon__graphic" />}
      <span>{children}</span>
    </Tag>
  );
}

export function RiskLevelIcon({ level, size = 10 }) {
  const normalized = (level || '').toLowerCase();
  let className = 'severity-dot neutral';
  if (normalized === 'high') className = 'severity-dot high';
  else if (normalized === 'moderate' || normalized === 'medium') className = 'severity-dot moderate';
  else if (normalized === 'low') className = 'severity-dot low';
  return <Circle size={size} className={className} fill="currentColor" strokeWidth={0} aria-hidden />;
}

export function SeverityIcon({ severity, size = 16 }) {
  const normalized = (severity || '').toLowerCase();
  if (normalized === 'high') return <Icon icon={AlertTriangle} size={size} className="severity-icon high" />;
  if (normalized === 'medium') return <Icon icon={AlertTriangle} size={size} className="severity-icon medium" />;
  return <Icon icon={CheckCircle2} size={size} className="severity-icon low" />;
}

export function TrendIcon({ trend, size = 14 }) {
  if (trend === 'up') return <Icon icon={TrendingUp} size={size} className="trend-up" />;
  if (trend === 'down') return <Icon icon={TrendingDown} size={size} className="trend-down" />;
  return <Icon icon={Minus} size={size} className="trend-stable" />;
}

export const vitalIconMap = {
  bp: HeartPulse,
  glucose: Droplet,
  heart: Heart,
  oxygen: Wind,
  weight: Scale,
  sleep: Moon,
  temp: Thermometer
};

export const deviceTypeIcons = {
  'Blood Pressure Monitor': HeartPulse,
  'Glucose Monitor': Droplet,
  'Sleep & Activity Tracker': Watch,
  Smartwatch: Watch,
  'Smart Scale': Scale,
  'Smart Thermometer': Thermometer
};

export const protocolIconMap = {
  bloodPressure: HeartPulse,
  bloodGlucose: Droplet,
  weight: Scale,
  sleep: Moon,
  temperature: Thermometer
};

export const chartTitleIcons = {
  bloodPressure: HeartPulse,
  bloodGlucose: Droplet,
  sleep: Moon,
  heartRate: Heart
};

export {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flame,
  Heart,
  HeartPulse,
  LayoutDashboard,
  Lightbulb,
  List,
  Moon,
  Phone,
  Pill,
  Radio,
  Scale,
  ScrollText,
  Settings,
  Smartphone,
  Siren,
  Smile,
  Stethoscope,
  Syringe,
  Thermometer,
  User,
  Watch,
  Wind,
  XCircle,
  Zap
};
