import React, { useState, useEffect } from 'react';
import { AcademicData } from '../types';
import { generateAcademicInsights } from '../services/geminiService';
import { Sparkles, AlertCircle, Lightbulb, CheckCircle2, Loader2 } from 'lucide-react';

interface AIInsightsProps {
  data: AcademicData;
}

export const AIInsights: React.FC<AIInsightsProps> = ({ data }) => {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      const result = await generateAcademicInsights(data);
      setInsights(result);
      setLoading(false);
    };
    fetchInsights();
  }, [data]);

  if (loading) {
    return (
      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center min-h-[300px]">
        <Loader2 className="animate-spin text-accent mb-4" size={32} />
        <p className="text-sm text-gray-500 font-medium">Analyzing performance data...</p>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className="space-y-6">
      <div className="bg-accent/5 p-6 rounded-2xl border border-accent/10">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-accent" size={20} />
          <h3 className="font-serif italic text-xl text-accent">Academic Summary</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">{insights.summary}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="text-rose-500" size={18} />
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-900">Improvement Areas</h4>
          </div>
          <div className="space-y-4">
            {insights.improvementAreas.map((area: any, i: number) => (
              <div key={i} className="border-l-2 border-rose-100 pl-4 py-1">
                <p className="font-bold text-gray-900 text-sm">{area.subject}</p>
                <p className="text-xs text-gray-500 mb-2">{area.reason}</p>
                <div className="flex items-start gap-2 bg-rose-50/50 p-2 rounded-lg">
                  <Lightbulb size={12} className="text-rose-500 mt-0.5 shrink-0" />
                  <p className="text-[11px] text-rose-700 italic">{area.advice}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="text-emerald-500" size={18} />
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-900">Strategic Advice</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            {insights.overallAdvice}
          </p>
          <div className="pt-4 border-t border-gray-100">
            <p className="font-serif italic text-gray-500 text-center">
              "{insights.closing}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
