/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalysisResult } from '../types/analysis';

export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  score: 85,
  atsCompatibility: 92,
  skillsMatch: {
    found: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Project Management', 'Agile'],
    missing: ['GraphQL', 'Docker', 'AWS Lambda', 'Redis']
  },
  strengths: [
    'Strong technical background in modern frontend frameworks.',
    'Clear and concise project descriptions with quantifiable results.',
    'Excellent education credentials from a top-tier university.',
    'Consistent career progression with increasing responsibilities.'
  ],
  weaknesses: [
    'Portfolio link is missing or not prominently displayed.',
    'Some bullet points are too wordy and could be more punchy.',
    'Certification section is a bit sparse for a senior-level role.'
  ],
  suggestions: [
    'Add a "Projects" or "Portfolio" section with links to your live work.',
    'Use more action-oriented verbs like "Spearheaded," "Architected," or "Optimized."',
    'Consider adding a professional summary at the top to highlight your unique value proposition.',
    'Include more keywords related to cloud infrastructure if targeting DevOps-heavy roles.'
  ],
  summary: 'Your resume is in great shape! You have the core technical skills requested for most modern engineering roles. Focusing on quantifiable impact and cloud experience will likely push you into the top 5% of candidates.'
};
