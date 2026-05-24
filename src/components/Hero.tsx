/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, FileUp, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary/10 via-background to-background blur-3xl opacity-50" />
      
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm mb-6">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Resume Optimization</span>
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl mb-6">
            Master Your Next <br />
            <span className="text-primary italic">Career Move</span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl mb-10 leading-relaxed">
            Upload your resume and get instant AI-powered feedback on ATS compatibility, 
            skill matching, and strategic improvements to land more interviews.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8 text-base rounded-full shadow-lg shadow-primary/25">
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full">
              View Sample Report
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-60">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span>ATS Friendly</span>
            </div>
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span>AI Analysis</span>
            </div>
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span>Free Forever</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
