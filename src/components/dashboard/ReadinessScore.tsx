import { motion } from 'framer-motion';

interface ReadinessScoreProps {
  score: number;
  size?: 'sm' | 'lg';
}

const ReadinessScore = ({ score, size = 'sm' }: ReadinessScoreProps) => {
  const radius = size === 'lg' ? 40 : 24;
  const stroke = size === 'lg' ? 6 : 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const svgSize = (radius + stroke) * 2;

  const color = score >= 80
    ? 'text-success'
    : score >= 50
    ? 'text-warning'
    : 'text-critical';

  const strokeColor = score >= 80
    ? 'hsl(152 69% 40%)'
    : score >= 50
    ? 'hsl(38 92% 50%)'
    : 'hsl(0 72% 51%)';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={svgSize} height={svgSize} className="-rotate-90">
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke="hsl(220 30% 18%)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <span className={`absolute font-heading font-bold ${color} ${size === 'lg' ? 'text-xl' : 'text-xs'}`}>
        {score}
      </span>
    </div>
  );
};

export default ReadinessScore;
