import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, ChevronDown, ChevronUp, Building2 } from 'lucide-react';
import { hospitals } from '@/data/mockHospitals';

const BloodAvailability = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="glass-card rounded-lg p-4 glow-border">
      <div className="flex items-center gap-2 mb-3">
        <Droplets className="w-4 h-4 text-critical" />
        <h3 className="font-heading font-semibold text-foreground">Blood Bank — Hospital Wise</h3>
      </div>
      <div className="space-y-2">
        {hospitals.map((hospital) => {
          const isOpen = expandedId === hospital.id;
          const totalUnits = hospital.bloodUnits.reduce((s, b) => s + b.units, 0);
          const hasLow = hospital.bloodUnits.some((b) => b.units < 5);

          return (
            <div key={hospital.id} className="rounded-lg border border-border/50 overflow-hidden bg-muted/20">
              <button
                onClick={() => setExpandedId(isOpen ? null : hospital.id)}
                className="w-full flex items-center justify-between p-2.5 text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Building2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="text-xs font-medium text-foreground truncate">{hospital.name}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {hasLow && (
                    <span className="w-2 h-2 rounded-full bg-critical animate-pulse" />
                  )}
                  <span className="text-[10px] text-muted-foreground">{totalUnits} units</span>
                  {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
                </div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-4 gap-1.5 px-2.5 pb-2.5">
                      {hospital.bloodUnits.map((blood, i) => {
                        const isLow = blood.units < 5;
                        const isMed = blood.units >= 5 && blood.units < 15;
                        const color = isLow ? 'text-critical' : isMed ? 'text-warning' : 'text-success';
                        const bg = isLow ? 'bg-critical/10 border-critical/20' : isMed ? 'bg-warning/10 border-warning/20' : 'bg-muted/50 border-border/50';
                        const trend = blood.predicted6h < blood.units ? '↓' : blood.predicted6h > blood.units ? '↑' : '→';
                        const trendColor = blood.predicted6h < blood.units ? 'text-critical' : 'text-success';

                        return (
                          <motion.div
                            key={blood.type}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.03 }}
                            className={`rounded-md border p-1.5 text-center ${bg}`}
                          >
                            <div className="text-[10px] font-bold text-foreground">{blood.type}</div>
                            <div className={`font-heading font-bold text-sm ${color}`}>{blood.units}</div>
                            <div className={`text-[9px] font-medium ${trendColor}`}>
                              {trend} 6h: {blood.predicted6h}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BloodAvailability;
