
export type YesNo = 'Yes' | 'No' | '';

export interface LearnerProfileData {
  learnerName: string;
  birthDate: string;
  grade: string;
  date: string;
  concerns: {
    speech: YesNo;
    vision: YesNo;
    hearing: YesNo;
    medical: YesNo;
    largeMotor: YesNo;
    fineMotor: YesNo;
    executive: YesNo;
    behavior: YesNo;
  };
  details: string;
  strengths: string;
  preferences: string;
  interests: string;
  independentReadingLevel: string;
}

export interface TeacherInputData {
  questions: { [key: number]: YesNo };
}

export interface LearnerInputData {
  ratings: { [key: number]: number }; // 1-4
  strategies: string[];
  additionalComments: string;
}

export interface ParentInputData {
  concerns: {
    speech: YesNo;
    vision: YesNo;
    hearing: YesNo;
    medical: YesNo;
    largeMotor: YesNo;
    fineMotor: YesNo;
    behavior: YesNo;
  };
  questions: { [key: number]: YesNo };
  attitude: string;
  books: string;
}

export interface ObservationData {
  environment: string;
  numAdults: string;
  grouping: string;
  materials: string;
  equipment: string;
  barriers: string;
}

export interface ATFeature {
  id: string;
  name: string;
  description: string;
  category: 'Visual' | 'Auditory' | 'Vocabulary' | 'Structural' | 'Comprehension';
}

export interface ATTool {
  name: string;
  platform: string[];
  features: string[];
  pricing: string;
}

export interface ActionPlan {
  technologyToTrial: string;
  purpose: string;
  trainingNeeded: string;
  personResponsible: string;
  timeline: string;
}

export interface AppState {
  currentStep: number;
  triggerAnswered: boolean;
  learnerProfile: LearnerProfileData;
  teacherInput: TeacherInputData;
  learnerInput: LearnerInputData;
  parentInput: ParentInputData;
  observation: ObservationData;
  actionPlan: ActionPlan;
}
