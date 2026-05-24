/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Lightbulb, 
  Target, 
  Trophy, 
  TrendingUp,
  BrainCircuit,
  FileSearch,
  AlertCircle
} from 'lucide-react';
import { AnalysisResult } from '../types/analysis';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';

interface AnalysisDashboardProps {
  data: AnalysisResult;
}

export default function AnalysisDashboard({ data }: AnalysisDashboardProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-4 py-6 scroll-mt-16" id="results">
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-6"
      >
        {/* Top Summaries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Score Circle Card */}
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center justify-center relative shadow-sm h-64">
             <svg className="w-32 h-32">
                <circle cx="64" cy="64" r="58" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                <motion.circle 
                  className="score-ring" 
                  style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                  cx="64" cy="64" r="58" fill="none" stroke="#2563eb" strokeWidth="10" 
                  strokeDasharray="364.4" 
                  initial={{ strokeDashoffset: 364.4 }}
                  animate={{ strokeDashoffset: 364.4 - (364.4 * data.score) / 100 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  strokeLinecap="round" 
                />
             </svg>
             <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-slate-900">{data.score}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score</span>
             </div>
          </motion.div>

          {/* ATS Card */}
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm h-64">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ATS Compatibility</span>
            <div className="mt-4">
              <div className="text-3xl font-bold text-emerald-600">High</div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Your resume is likely to pass major ATS filters for Fortune 500 companies. Formatting is optimized for scanning.
              </p>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-4">
              <div className="bg-emerald-500 h-full w-[92%] rounded-full"></div>
            </div>
          </motion.div>

          {/* Top Skill Match Card */}
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm h-64">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top Skill Match</span>
            <div className="mt-4">
              <div className="flex gap-1 items-end">
                <span className="text-3xl font-bold">{data.atsCompatibility}</span>
                <span className="text-lg font-medium text-slate-400 mb-1">%</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {data.skillsMatch.found.slice(0, 3).map(skill => (
                  <span key={skill} className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                    {skill}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-3 font-semibold uppercase tracking-wider italic">
                + {data.skillsMatch.found.length - 3} other matches detected
              </p>
            </div>
          </motion.div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-0">
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col min-h-[400px] shadow-sm">
            <h3 className="text-sm font-bold text-emerald-600 mb-6 flex items-center gap-2 uppercase tracking-wide">
              <CheckCircle2 className="w-4 h-4" /> Key Strengths
            </h3>
            <ul className="space-y-6 overflow-y-auto pr-2 no-scrollbar">
              {data.strengths.map((str, i) => (
                <li key={i} className="flex flex-col gap-1 border-l-2 border-emerald-100 pl-4 py-1">
                  <span className="text-xs font-bold text-slate-700">{str.split(' ')[0]} {str.split(' ')[1]}</span>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{str}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col min-h-[400px] shadow-sm">
            <h3 className="text-sm font-bold text-amber-600 mb-6 flex items-center gap-2 uppercase tracking-wide">
              <Lightbulb className="w-4 h-4" /> Suggestions
            </h3>
            <ul className="space-y-6 overflow-y-auto pr-2 no-scrollbar">
              {data.suggestions.map((sug, i) => (
                <li key={i} className="flex flex-col gap-1 border-l-2 border-amber-100 pl-4 py-1">
                  <span className="text-xs font-bold text-slate-700">Improvement {i + 1}</span>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{sug}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
