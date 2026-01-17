
export interface Slide {
  title: string;
  bullets: string[];
}

export interface ResumeProcessingResult {
  slides: Slide[];
  metadata: {
    name: string;
    jobTitle: string;
    experienceYears: string;
    skillsCount: number;
  };
  maskedContent: {
    summary: string;
    experience: {
      role: string;
      companyType: string;
      highlights: string[];
    }[];
  };
}

export enum ProcessStep {
  IDLE = 'IDLE',
  EXTRACTING = 'EXTRACTING',
  ENHANCING = 'ENHANCING',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface ProcessState {
  step: ProcessStep;
  message: string;
  progress: number;
}
