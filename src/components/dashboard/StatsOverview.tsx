import { motion } from 'framer-motion';
import { Bed, HeartPulse, Wind, Droplets, Building2, Siren } from 'lucide-react';
import { hospitals } from '@/data/mockHospitals';

const stats = [
  {
    label: 'Hospitals Tracked',
    value: hospitals.length,
    icon: <Building2 className="w-5 h-5" />,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    label: 'Accepting Critical',
    value: hospitals.filter(h => h.isAcceptingCritical).length,
    icon: <Siren className="w-5 h-5" />,
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    label: 'Total Beds Available',
    value: hospitals.reduce((s, h) => s + h.beds.available, 0),
    icon: <Bed className="w-5 h-5" />,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    label: 'ICU Beds Available',
    value: hospitals.reduce((s, h) => s + h.icuBeds.available, 0),
    icon: <HeartPulse className="w-5 h-5" />,
    color: 'text-warning',
    bgColor: 'bg-warning/10',
  },
  {
    label: 'Ventilators Available',
    value: hospitals.reduce((s, h) => s + h.ventilators.available, 0),
    icon: <Wind className="w-5 h-5" />,
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    label: 'Avg O₂ Supply (hrs)',
    value: Math.round(hospitals.reduce((s, h) => s + h.oxygenHours, 0) / hospitals.length),
    icon: <Droplets className="w-5 h-5" />,
    color: 'text-info',
    bgColor: 'bg-info/10',
  },
];

const StatsOverview = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass-card rounded-lg p-3 text-center space-y-1"
        >
          <div className={`w-9 h-9 rounded-lg ${stat.bgColor} flex items-center justify-center mx-auto ${stat.color}`}>
            {stat.icon}
          </div>
          <div className="font-heading font-bold text-xl text-foreground">{stat.value}</div>
          <div className="text-[10px] text-muted-foreground leading-tight">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsOverview;
