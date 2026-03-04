import React from 'react';
import { Subject } from '../types';
import { TrendingUp, TrendingDown, Target, Award } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SubjectCardProps {
  subject: Subject;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ subject }) => {
  const latestScore = subject.scores[subject.scores.length - 1].score;
  const previousScore = subject.scores[subject.scores.length - 2]?.score || latestScore;
  const trend = latestScore - previousScore;
  const isImproving = trend >= 0;
  const isAboveTarget = latestScore >= subject.targetScore;

  return (
    <div className="bg-card p-5 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent/60 mb-1 block">
            {subject.category}
          </span>
          <h4 className="font-semibold text-gray-900 group-hover:text-accent transition-colors">
            {subject.name}
          </h4>
        </div>
        <div className={cn(
          "p-2 rounded-xl",
          isImproving ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        )}>
          {isImproving ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Current Score</p>
          <p className="text-2xl font-mono font-bold text-gray-900">{latestScore}%</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Target</p>
          <p className="text-2xl font-mono font-bold text-gray-400">{subject.targetScore}%</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-1000",
              isAboveTarget ? "bg-emerald-500" : "bg-accent"
            )}
            style={{ width: `${latestScore}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-tighter">
          <span className={isAboveTarget ? "text-emerald-600" : "text-gray-400"}>
            {isAboveTarget ? "Target Achieved" : `${subject.targetScore - latestScore}% to target`}
          </span>
          <span className={isImproving ? "text-emerald-600" : "text-rose-600"}>
            {trend > 0 ? `+${trend}%` : trend === 0 ? 'Stable' : `${trend}%`}
          </span>
        </div>
      </div>
    </div>
  );
};
