import React, { useState } from 'react';
import { MOCK_ACADEMIC_DATA } from '../data/mockData';
import { TrendChart } from './TrendChart';
import { SubjectCard } from './SubjectCard';
import { AIInsights } from './AIInsights';
import { Download, GraduationCap, LayoutDashboard, FileText, Settings, LogOut, TrendingUp, Sparkles } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [data] = useState(MOCK_ACADEMIC_DATA);

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `academic_report_${data.studentName.replace(' ', '_')}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="flex min-h-screen bg-bg">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-border hidden lg:flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white">
            <GraduationCap size={24} />
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">Academia</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-accent/10 text-accent rounded-xl font-semibold text-sm transition-colors">
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-medium text-sm transition-colors">
            <FileText size={18} />
            Reports
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-medium text-sm transition-colors">
            <Settings size={18} />
            Settings
          </button>
        </nav>

        <div className="pt-6 border-t border-gray-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl font-medium text-sm transition-colors">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
              Welcome back, {data.studentName}
            </h2>
            <p className="text-gray-500 font-medium">
              Academic Performance Overview • <span className="text-accent">{data.term}</span>
            </p>
          </div>
          <button 
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-all shadow-lg shadow-ink/10 active:scale-95"
          >
            <Download size={18} />
            Export Report
          </button>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <TrendChart subjects={data.subjects} />
          </div>
          <div className="space-y-4">
            <div className="bg-ink text-white p-6 rounded-2xl shadow-xl">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">Overall Average</p>
              <h3 className="text-4xl font-mono font-bold mb-4">
                {(data.subjects.reduce((acc, s) => acc + s.scores[s.scores.length - 1].score, 0) / data.subjects.length).toFixed(1)}%
              </h3>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <TrendingUp size={14} />
                <span>+2.4% from last month</span>
              </div>
            </div>
            <div className="bg-white border border-border p-6 rounded-2xl">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Target Completion</p>
              <h3 className="text-2xl font-mono font-bold text-gray-900 mb-4">
                {data.subjects.filter(s => s.scores[s.scores.length - 1].score >= s.targetScore).length} / {data.subjects.length}
              </h3>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full" 
                  style={{ width: `${(data.subjects.filter(s => s.scores[s.scores.length - 1].score >= s.targetScore).length / data.subjects.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Subject Breakdown</h3>
            <button className="text-accent text-sm font-bold hover:underline">View All Subjects</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {data.subjects.map(subject => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
              <Sparkles size={18} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-tight">AI Insights & Recommendations</h3>
          </div>
          <AIInsights data={data} />
        </section>

        <footer className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2024 Academia Insight Systems</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
            <a href="#" className="hover:text-accent">Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
};
