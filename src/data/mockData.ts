import { AcademicData } from '../types';

export const MOCK_ACADEMIC_DATA: AcademicData = {
  studentName: "Alex Johnson",
  term: "Spring 2024",
  subjects: [
    {
      id: '1',
      name: 'Advanced Mathematics',
      category: 'STEM',
      targetScore: 90,
      scores: [
        { date: '2024-01-15', score: 82 },
        { date: '2024-02-10', score: 85 },
        { date: '2024-03-05', score: 88 },
        { date: '2024-04-01', score: 84 },
        { date: '2024-04-25', score: 91 },
      ]
    },
    {
      id: '2',
      name: 'Quantum Physics',
      category: 'STEM',
      targetScore: 85,
      scores: [
        { date: '2024-01-15', score: 75 },
        { date: '2024-02-10', score: 72 },
        { date: '2024-03-05', score: 78 },
        { date: '2024-04-01', score: 80 },
        { date: '2024-04-25', score: 82 },
      ]
    },
    {
      id: '3',
      name: 'World History',
      category: 'Humanities',
      targetScore: 95,
      scores: [
        { date: '2024-01-15', score: 92 },
        { date: '2024-02-10', score: 94 },
        { date: '2024-03-05', score: 91 },
        { date: '2024-04-01', score: 89 },
        { date: '2024-04-25', score: 87 },
      ]
    },
    {
      id: '4',
      name: 'English Literature',
      category: 'Languages',
      targetScore: 90,
      scores: [
        { date: '2024-01-15', score: 88 },
        { date: '2024-02-10', score: 89 },
        { date: '2024-03-05', score: 92 },
        { date: '2024-04-01', score: 93 },
        { date: '2024-04-25', score: 95 },
      ]
    },
    {
      id: '5',
      name: 'Computer Science',
      category: 'STEM',
      targetScore: 95,
      scores: [
        { date: '2024-01-15', score: 95 },
        { date: '2024-02-10', score: 96 },
        { date: '2024-03-05', score: 94 },
        { date: '2024-04-01', score: 97 },
        { date: '2024-04-25', score: 98 },
      ]
    }
  ]
};
