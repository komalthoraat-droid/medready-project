import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hospital } from '@/data/mockHospitals';
import ReadinessScore from './ReadinessScore';
import ResourceMeter from './ResourceMeter';
import {
  Bed, HeartPulse, Wind, Droplets, Phone, MapPin, ChevronDown, ChevronUp,
  ShieldCheck, Brain, ExternalLink, Siren
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface HospitalCardProps {
  hospital: Hospital;
  rank: number;
}

const verificationBadge = {
  'API': { label: 'API Verified', className: 'bg-success/20 text-success border-success/30' },
  'ML-Verified': { label: 'ML Verified', className: 'bg-info/20 text-info border-info/30' },
  'Hospital-Updated': { label: 'Hospital Updated', className: 'bg-warning/20 text-warning border-warning/30' },
};

const HospitalCard = ({ hospital, rank }: HospitalCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const badge = verificationBadge[hospital.verificationMethod];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1 }}
      className="glass-card rounded-lg overflow-hidden glow-border"
    >
      {/* Header */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0 relative">
              <ReadinessScore score={hospital.readinessScore} size="lg" />
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                #{rank}
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-heading font-semibold text-foreground truncate">{hospital.name}</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{hospital.address}</span>
                <span className="text-primary font-medium ml-1">({hospital.distance} km)</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
            {hospital.isAcceptingCritical ? (
              <Badge className="bg-success/20 text-success border-success/30 text-[10px] px-2">
                <Siren className="w-3 h-3 mr-1" /> Accepting Critical
              </Badge>
            ) : (
              <Badge className="bg-critical/20 text-critical border-critical/30 text-[10px] px-2">
                Not Accepting Critical
              </Badge>
            )}
            <Badge className={`${badge.className} text-[10px] px-2 border`}>
              <ShieldCheck className="w-3 h-3 mr-1" /> {badge.label}
            </Badge>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Beds', value: hospital.beds.available, total: hospital.beds.total, icon: <Bed className="w-3.5 h-3.5" /> },
            { label: 'ICU', value: hospital.icuBeds.available, total: hospital.icuBeds.total, icon: <HeartPulse className="w-3.5 h-3.5" /> },
            { label: 'Vent', value: hospital.ventilators.available, total: hospital.ventilators.total, icon: <Wind className="w-3.5 h-3.5" /> },
            { label: 'O₂', value: `${hospital.oxygenHours}h`, total: '', icon: <Droplets className="w-3.5 h-3.5" /> },
          ].map((stat) => {
            const pct = typeof stat.value === 'number' ? (stat.value / (stat.total as number)) * 100 : 100;
            const color = pct < 20 ? 'text-critical' : pct < 50 ? 'text-warning' : 'text-success';
            return (
              <div key={stat.label} className="bg-muted/50 rounded-md p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-0.5">
                  {stat.icon}
                  <span className="text-[10px]">{stat.label}</span>
                </div>
                <div className={`font-heading font-bold text-sm ${typeof stat.value === 'number' ? color : 'text-foreground'}`}>
                  {stat.value}
                  {stat.total && <span className="text-muted-foreground font-normal text-[10px]">/{stat.total}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {hospital.specializations.map((spec) => (
            <Badge key={spec} variant="outline" className="text-[10px] px-1.5 py-0 border-border text-muted-foreground">
              <Brain className="w-2.5 h-2.5 mr-0.5" /> {spec}
            </Badge>
          ))}
          <span className="text-[10px] text-muted-foreground ml-auto">Updated {hospital.verifiedAt}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button size="sm" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-8">
            <Phone className="w-3.5 h-3.5 mr-1" /> Call Emergency
          </Button>
          <Button size="sm" variant="outline" className="flex-1 border-border text-foreground hover:bg-muted text-xs h-8">
            <ExternalLink className="w-3.5 h-3.5 mr-1" /> Get Directions
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-muted-foreground hover:text-foreground h-8 w-8 p-0"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2 border-t border-border space-y-4">
              <h4 className="font-heading text-sm font-semibold text-foreground">Resource Details & AI Predictions</h4>

              <div className="space-y-3">
                <ResourceMeter label="General Beds" available={hospital.beds.available} total={hospital.beds.total} predicted6h={hospital.beds.predicted6h} icon={<Bed className="w-3.5 h-3.5" />} />
                <ResourceMeter label="ICU Beds" available={hospital.icuBeds.available} total={hospital.icuBeds.total} predicted6h={hospital.icuBeds.predicted6h} icon={<HeartPulse className="w-3.5 h-3.5" />} />
                <ResourceMeter label="Ventilators" available={hospital.ventilators.available} total={hospital.ventilators.total} predicted6h={hospital.ventilators.predicted6h} icon={<Wind className="w-3.5 h-3.5" />} />
              </div>

              {/* Blood units */}
              <div>
                <h5 className="text-xs font-medium text-muted-foreground mb-2">Blood Bank</h5>
                <div className="grid grid-cols-5 gap-1.5">
                  {hospital.bloodUnits.map((blood) => (
                    <div key={blood.type} className="bg-muted/50 rounded-md p-1.5 text-center">
                      <span className="text-[10px] text-muted-foreground">{blood.type}</span>
                      <div className={`font-heading font-bold text-sm ${blood.units < 10 ? 'text-critical' : blood.units < 20 ? 'text-warning' : 'text-foreground'}`}>
                        {blood.units}
                      </div>
                      <span className={`text-[9px] ${blood.predicted6h < blood.units ? 'text-critical' : 'text-success'}`}>
                        6h: {blood.predicted6h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="bg-muted/30 rounded-md p-3 space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <Phone className="w-3 h-3 text-primary" />
                  <span className="text-muted-foreground">General:</span>
                  <span className="text-foreground font-medium">{hospital.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Siren className="w-3 h-3 text-critical" />
                  <span className="text-muted-foreground">Emergency:</span>
                  <span className="text-critical font-medium">{hospital.emergencyPhone}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HospitalCard;
