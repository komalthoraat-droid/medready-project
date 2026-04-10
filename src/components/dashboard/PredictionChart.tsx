import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const predictionData = [
  { time: 'Now', beds: 181, icu: 34, ventilators: 46 },
  { time: '+2h', beds: 175, icu: 32, ventilators: 44 },
  { time: '+4h', beds: 190, icu: 36, ventilators: 48 },
  { time: '+6h', beds: 203, icu: 44, ventilators: 54 },
  { time: '+8h', beds: 195, icu: 40, ventilators: 50 },
  { time: '+12h', beds: 178, icu: 31, ventilators: 42 },
  { time: '+18h', beds: 165, icu: 27, ventilators: 38 },
  { time: '+24h', beds: 154, icu: 25, ventilators: 34 },
];

const PredictionChart = () => {
  return (
    <div className="glass-card rounded-lg p-4 glow-border">
      <h3 className="font-heading font-semibold text-foreground mb-1">AI Resource Forecast</h3>
      <p className="text-xs text-muted-foreground mb-4">Predicted total availability across all hospitals (next 24h)</p>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={predictionData}>
          <defs>
            <linearGradient id="bedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(187 92% 42%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(187 92% 42%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="icuGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ventGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(152 69% 40%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(152 69% 40%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 30% 18%)" />
          <XAxis dataKey="time" tick={{ fill: 'hsl(215 20% 55%)', fontSize: 11 }} axisLine={{ stroke: 'hsl(220 30% 18%)' }} />
          <YAxis tick={{ fill: 'hsl(215 20% 55%)', fontSize: 11 }} axisLine={{ stroke: 'hsl(220 30% 18%)' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(220 40% 10%)',
              border: '1px solid hsl(220 30% 18%)',
              borderRadius: '8px',
              fontSize: 12,
              color: 'hsl(195 100% 95%)',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11 }}
            iconType="circle"
          />
          <Area type="monotone" dataKey="beds" name="General Beds" stroke="hsl(187 92% 42%)" fillOpacity={1} fill="url(#bedGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="icu" name="ICU Beds" stroke="hsl(38 92% 50%)" fillOpacity={1} fill="url(#icuGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="ventilators" name="Ventilators" stroke="hsl(152 69% 40%)" fillOpacity={1} fill="url(#ventGrad)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictionChart;
