import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Check, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ShareRequest {
  id: string;
  from: string;
  to: string;
  resource: string;
  quantity: number;
  status: 'pending' | 'approved' | 'fulfilled';
  timestamp: string;
}

const initialRequests: ShareRequest[] = [
  { id: 'sr1', from: 'Fortis Malar', to: 'Apollo', resource: 'O- Blood', quantity: 10, status: 'pending', timestamp: '28 min ago' },
  { id: 'sr2', from: 'Sri Ramachandra', to: 'MIOT', resource: 'Ventilators', quantity: 3, status: 'approved', timestamp: '1 hr ago' },
  { id: 'sr3', from: 'Kauvery', to: 'Apollo', resource: 'ICU Transfer', quantity: 2, status: 'fulfilled', timestamp: '3 hrs ago' },
];

const statusStyle = {
  pending: 'bg-warning/20 text-warning border-warning/30',
  approved: 'bg-info/20 text-info border-info/30',
  fulfilled: 'bg-success/20 text-success border-success/30',
};

const statusIcon = {
  pending: <Clock className="w-3 h-3" />,
  approved: <ArrowRightLeft className="w-3 h-3" />,
  fulfilled: <Check className="w-3 h-3" />,
};

const ResourceSharePanel = () => {
  const [requests] = useState(initialRequests);

  return (
    <div className="glass-card rounded-lg p-4 glow-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-heading font-semibold text-foreground flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 text-primary" />
          Resource Sharing
        </h3>
        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-7">
          + New Request
        </Button>
      </div>
      <div className="space-y-2">
        {requests.map((req, i) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-muted/30 rounded-md p-2.5 flex items-center justify-between"
          >
            <div className="space-y-0.5">
              <div className="text-xs text-foreground font-medium">
                {req.from} → {req.to}
              </div>
              <div className="text-[10px] text-muted-foreground">
                {req.quantity}x {req.resource} · {req.timestamp}
              </div>
            </div>
            <Badge className={`${statusStyle[req.status]} text-[10px] border`}>
              {statusIcon[req.status]}
              <span className="ml-1 capitalize">{req.status}</span>
            </Badge>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ResourceSharePanel;
