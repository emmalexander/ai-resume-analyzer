/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

interface ResumeUploadProps {
  onUpload: (file: File) => void;
  isAnalyzing: boolean;
}

export default function ResumeUpload({ onUpload, isAnalyzing }: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    multiple: false,
    disabled: isAnalyzing
  } as any);

  const handleUpload = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto p-4" id="upload">
      <Card className={cn(
        "bg-white rounded-2xl border border-slate-200 p-5 shadow-sm transition-all duration-300 flex flex-col gap-4",
        isAnalyzing && "opacity-50"
      )}>
        <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upload Resume</h2>
        <div
          {...getRootProps()}
          className={cn(
            "flex-1 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 p-8 transition-colors cursor-pointer outline-none min-h-[200px]",
            isDragActive ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-slate-50 hover:bg-slate-100"
          )}
        >
          <input {...getInputProps()} />
          
          <AnimatePresence mode="wait">
            {file ? (
              <motion.div
                key="file-selected"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center text-center w-full"
              >
                <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center mb-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                </div>
                <p className="text-xs font-semibold truncate max-w-[150px]">{file.name}</p>
                <button 
                  className="mt-4 text-[10px] font-bold uppercase text-slate-400 hover:text-slate-600"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                  disabled={isAnalyzing}
                >
                  Change File
                </button>
                {!isAnalyzing && (
                  <Button 
                    className="mt-4 w-full h-10 text-xs font-bold rounded-xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpload();
                    }}
                  >
                    Start Analysis
                  </Button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty-dropzone"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center mb-2">
                  <Upload className="h-5 w-5 text-slate-500" />
                </div>
                <p className="text-xs font-semibold">Click or drag file</p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tight">PDF, DOCX up to 10MB</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {isAnalyzing && (
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center border border-blue-200 shadow-sm text-blue-600 font-bold text-[10px]">PDF</div>
              <div className="flex-1 overflow-hidden text-left">
                <p className="text-xs font-semibold truncate">{file?.name}</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Analyzing...</p>
              </div>
            </div>
            <div className="w-full bg-blue-200 h-1.5 rounded-full overflow-hidden">
              <motion.div 
                className="bg-blue-600 h-full rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
