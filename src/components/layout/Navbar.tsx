/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FileText } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="h-16 border-b bg-white flex items-center justify-between px-8 shrink-0 z-10 sticky top-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight">AI Resume <span className="text-blue-600">Analyzer</span></span>
      </div>

      <div className="hidden md:flex items-center gap-4 text-sm font-medium">
        <span className="text-slate-500 uppercase text-[10px] tracking-widest font-bold bg-slate-100 px-2 py-1 rounded">Free Tier</span>
        <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400" />
        </div>
      </div>
    </nav>
  );
}
