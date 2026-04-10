import { useState } from 'react';
import { motion } from 'framer-motion';
import { hospitals, alerts } from '@/data/mockHospitals';
import HospitalCard from '@/components/dashboard/HospitalCard';
import StatsOverview from '@/components/dashboard/StatsOverview';
import PredictionChart from '@/components/dashboard/PredictionChart';
import AlertPanel from '@/components/dashboard/AlertPanel';
import ResourceSharePanel from '@/components/dashboard/ResourceSharePanel';
import BloodAvailability from '@/components/dashboard/BloodAvailability';
import { Activity, Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'readiness' | 'distance'>('readiness');

  const filtered = hospitals
    .filter((h) =>
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.specializations.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) =>
      sortBy === 'readiness'
        ? b.readinessScore - a.readinessScore
        : a.distance - b.distance
    );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-lg text-foreground leading-none">MedReady</h1>
              <p className="text-[10px] text-muted-foreground">AI-Powered Hospital Resource Intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="pulse-dot">
              <Badge className="bg-success/20 text-success border-success/30 text-[10px]">
                LIVE
              </Badge>
            </div>
            <span className="text-[10px] text-muted-foreground hidden sm:inline">Last sync: 30s ago</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <StatsOverview />
          <BloodAvailability />
        </motion.div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search hospitals, specializations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Sort:</span>
            {(['readiness', 'distance'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option)}
                className={`text-xs px-3 py-1 rounded-full transition-colors ${
                  sortBy === option
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {option === 'readiness' ? 'Readiness Score' : 'Distance'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hospital List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-heading font-semibold text-foreground">
              Hospital Rankings
              <span className="text-xs text-muted-foreground font-normal ml-2">
                ({filtered.length} hospitals · sorted by {sortBy})
              </span>
            </h2>
            <div className="space-y-3">
              {filtered.map((hospital, i) => (
                <HospitalCard key={hospital.id} hospital={hospital} rank={i + 1} />
              ))}
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            <AlertPanel alerts={alerts} />
            <PredictionChart />
            <ResourceSharePanel />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
