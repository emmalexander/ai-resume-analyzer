/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import Navbar from './components/layout/Navbar';
import ResumeUpload from './components/ResumeUpload';
import AnalysisDashboard from './components/AnalysisDashboard';
import { AnalysisResult, AnalysisState } from './types/analysis';
import { MOCK_ANALYSIS_RESULT } from './lib/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { Button } from './components/ui/button';

export default function App() {
  const [state, setState] = useState<AnalysisState>('idle');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleUpload = (file: File) => {
    setState('analyzing');
    
    // Simulate AI analysis delay
    setTimeout(() => {
      setAnalysisResult(MOCK_ANALYSIS_RESULT);
      setState('completed');
      toast.success('Analysis complete! Check your results below.', {
        description: `Successfully analyzed ${file.name}`,
        duration: 5000,
      });

      // Smooth scroll to results
      setTimeout(() => {
        const resultsEl = document.getElementById('results');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }, 3500);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <Navbar />
      
      <main className="flex flex-1 overflow-hidden p-6 gap-6">
        {/* Sidebar / Upload Column */}
        <aside className="w-80 flex flex-col gap-6 shrink-0 h-full overflow-y-auto no-scrollbar">
          <ResumeUpload 
            onUpload={handleUpload} 
            isAnalyzing={state === 'analyzing'} 
          />
          
          {state === 'completed' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
            >
               <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Actions</h3>
               <Button 
                variant="outline" 
                className="w-full mb-2 rounded-xl text-xs font-bold h-10"
                onClick={() => {
                  setState('idle');
                  setAnalysisResult(null);
                }}
              >
                Reset Analysis
              </Button>
               <Button className="w-full rounded-xl text-xs font-bold h-10">
                Download Report
              </Button>
            </motion.div>
          )}
        </aside>

        {/* Content Area */}
        <section className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 no-scrollbar scroll-smooth">
          <AnimatePresence mode="wait">
            {state === 'idle' || state === 'analyzing' ? (
              <motion.div
                key="landing"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-full flex items-center justify-center bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative"
              >
                <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/5 via-transparent to-transparent blur-3xl opacity-50" />
                <div className="max-w-md text-center p-8">
                  <h1 className="text-4xl font-bold tracking-tight mb-4">Ready for your <span className="text-blue-600 italic">next level?</span></h1>
                  <p className="text-slate-500 text-sm mb-8">Upload your resume in the sidebar to get a detailed AI-powered analysis of your technical profile.</p>
                  <Button size="lg" className="rounded-full px-8 h-12 shadow-lg shadow-blue-600/10">
                    Learn more &rarr;
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1"
              >
                <AnalysisDashboard data={analysisResult!} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <Toaster position="top-right" richColors />
    </div>
  );
}
