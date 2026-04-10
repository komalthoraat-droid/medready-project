import { motion } from 'framer-motion';

interface ResourceMeterProps {
  label: string;
  available: number;
  total: number;
  predicted6h: number;
  icon: React.ReactNode;
  unit?: string;
}

const ResourceMeter = ({ label, available, total, predicted6h, icon, unit = '' }: ResourceMeterProps) => {
  const percentage = (available / total) * 100;
  const predictedPercentage = (predicted6h / total) * 100;
  const isLow = percentage < 20;
  const isMedium = percentage >= 20 && percentage < 50;

  const barColor = isLow
    ? 'bg-critical'
    : isMedium
    ? 'bg-warning'
    : 'bg-success';

  const predictedColor = isLow
    ? 'bg-critical/40'
    : isMedium
    ? 'bg-warning/40'
    : 'bg-success/40';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">{icon}</span>
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        <div className="text-right">
          <span className={`text-sm font-bold ${isLow ? 'text-critical' : isMedium ? 'text-warning' : 'text-success'}`}>
            {available}{unit}
          </span>
          <span className="text-xs text-muted-foreground">/{total}{unit}</span>
        </div>
      </div>
      <div className="relative h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>6h forecast: {predicted6h}{unit}</span>
        <span className={`${predictedPercentage < percentage ? 'text-critical' : 'text-success'}`}>
          {predicted6h > available ? '↑' : predicted6h < available ? '↓' : '→'} {Math.abs(predicted6h - available)}{unit}
        </span>
      </div>
    </div>
  );
};

export default ResourceMeter;
