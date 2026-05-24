/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AnalysisResult {
  score: number;
  atsCompatibility: number;
  skillsMatch: {
    found: string[];
    missing: string[];
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  summary: string;
}

export type AnalysisState =
  | "idle"
  | "uploading"
  | "analyzing"
  | "completed"
  | "error";
