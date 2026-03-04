export interface ScoreEntry {
  date: string;
  score: number;
}

export interface Subject {
  id: string;
  name: string;
  category: 'STEM' | 'Humanities' | 'Arts' | 'Languages';
  scores: ScoreEntry[];
  targetScore: number;
}

export interface AcademicData {
  studentName: string;
  term: string;
  subjects: Subject[];
}
