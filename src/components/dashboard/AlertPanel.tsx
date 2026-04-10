import { motion } from 'framer-motion';
import { Alert } from '@/data/mockHospitals';
import { AlertTriangle, Info, Siren, X } from 'lucide-react';
import { useState } from 'react';

interface AlertPanelProps {
  alerts: Alert[];
}

const iconMap = {
  critical: <Siren className="w-4 h-4" />,
  warning: <AlertTriangle className="w-4 h-4" />,
  info: <Info className="w-4 h-4" />,
};

const styleMap = {
  critical: 'border-critical/40 bg-critical/10 text-critical',
  warning: 'border-warning/40 bg-warning/10 text-warning',
  info: 'border-info/40 bg-info/10 text-info',
};

const AlertPanel = ({ alerts: initialAlerts }: AlertPanelProps) => {
  const [alerts, setAlerts] = useState(initialAlerts);

  const dismiss = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-2">
      <h3 className="font-heading font-semibold text-foreground flex items-center gap-2">
        <Siren className="w-4 h-4 text-critical" />
        Emergency Alerts
        {alerts.filter(a => a.type === 'critical').length > 0 && (
          <span className="w-5 h-5 rounded-full bg-critical text-critical-foreground text-[10px] font-bold flex items-center justify-center animate-pulse">
            {alerts.filter(a => a.type === 'critical').length}
          </span>
        )}
      </h3>
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
        {alerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: i * 0.1 }}
            className={`p-3 rounded-lg border ${styleMap[alert.type]} relative`}
          >
            <button onClick={() => dismiss(alert.id)} className="absolute top-2 right-2 opacity-50 hover:opacity-100">
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-start gap-2">
              <span className="mt-0.5">{iconMap[alert.type]}</span>
              <div className="space-y-0.5 pr-4">
                <p className="text-xs font-semibold">{alert.title}</p>
                <p className="text-[11px] opacity-80">{alert.message}</p>
                <p className="text-[10px] opacity-50">{alert.timestamp}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AlertPanel;
