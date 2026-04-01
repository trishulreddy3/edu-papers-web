export interface QuestionPaper {
  id: string;
  title: string;
  subject: string;
  year: string;
  examType: 'Mid-1 Papers' | 'Mid-2 Papers' | 'Sem Papers';
  branch: string;
  university: string;
  imageUrl: string;
  viewCount: number;
  uploadedBy?: string;
  uploadDate?: string;
}

// Universities list
const universities = ['VJIT', 'JBIT', 'JBREC', 'JNTU', 'MGIT', 'VNRVJIT', 'Vardhaman'];

// CSE 1st Year Question Papers
export const cse1stYearPapers: QuestionPaper[] = [
  // Mid-1 Papers
  {
    id: 'cse-1st-mid1-1',
    title: 'Programming Fundamentals - Mid-1',
    subject: 'Programming Fundamentals',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: 'VJIT',
    imageUrl: '/images/papers/cse-1st-programming-mid1.jpg',
    viewCount: 245
  },
  {
    id: 'cse-1st-mid1-2',
    title: 'Mathematics-I - Mid-1',
    subject: 'Mathematics-I',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: 'JBIT',
    imageUrl: '/images/papers/cse-1st-math1-mid1.jpg',
    viewCount: 189
  },
  {
    id: 'cse-1st-mid1-3',
    title: 'Physics - Mid-1',
    subject: 'Physics',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: 'JBREC',
    imageUrl: '/images/papers/cse-1st-physics-mid1.jpg',
    viewCount: 167
  },
  {
    id: 'cse-1st-mid1-4',
    title: 'Chemistry - Mid-1',
    subject: 'Chemistry',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: 'JNTU',
    imageUrl: '/images/papers/cse-1st-chemistry-mid1.jpg',
    viewCount: 134
  },
  {
    id: 'cse-1st-mid1-5',
    title: 'English Communication - Mid-1',
    subject: 'English Communication',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: 'MGIT',
    imageUrl: '/images/papers/cse-1st-english-mid1.jpg',
    viewCount: 198
  },
  {
    id: 'cse-1st-mid1-6',
    title: 'Engineering Drawing - Mid-1',
    subject: 'Engineering Drawing',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: 'VNRVJIT',
    imageUrl: '/images/papers/cse-1st-drawing-mid1.jpg',
    viewCount: 156
  },

  // Mid-2 Papers
  {
    id: 'cse-1st-mid2-1',
    title: 'Programming Fundamentals - Mid-2',
    subject: 'Programming Fundamentals',
    year: '1st Year',
    examType: 'Mid-2 Papers',
    branch: 'CSE',
    university: 'Vardhaman',
    imageUrl: '/images/papers/cse-1st-programming-mid2.jpg',
    viewCount: 223
  },
  {
    id: 'cse-1st-mid2-2',
    title: 'Mathematics-I - Mid-2',
    subject: 'Mathematics-I',
    year: '1st Year',
    examType: 'Mid-2 Papers',
    branch: 'CSE',
    university: 'VJIT',
    imageUrl: '/images/papers/cse-1st-math1-mid2.jpg',
    viewCount: 201
  },
  {
    id: 'cse-1st-mid2-3',
    title: 'Physics - Mid-2',
    subject: 'Physics',
    year: '1st Year',
    examType: 'Mid-2 Papers',
    branch: 'CSE',
    university: 'JBIT',
    imageUrl: '/images/papers/cse-1st-physics-mid2.jpg',
    viewCount: 178
  },
  {
    id: 'cse-1st-mid2-4',
    title: 'Chemistry - Mid-2',
    subject: 'Chemistry',
    year: '1st Year',
    examType: 'Mid-2 Papers',
    branch: 'CSE',
    university: 'JBREC',
    imageUrl: '/images/papers/cse-1st-chemistry-mid2.jpg',
    viewCount: 145
  },
  {
    id: 'cse-1st-mid2-5',
    title: 'English Communication - Mid-2',
    subject: 'English Communication',
    year: '1st Year',
    examType: 'Mid-2 Papers',
    branch: 'CSE',
    university: 'JNTU',
    imageUrl: '/images/papers/cse-1st-english-mid2.jpg',
    viewCount: 187
  },
  {
    id: 'cse-1st-mid2-6',
    title: 'Engineering Drawing - Mid-2',
    subject: 'Engineering Drawing',
    year: '1st Year',
    examType: 'Mid-2 Papers',
    branch: 'CSE',
    university: 'MGIT',
    imageUrl: '/images/papers/cse-1st-drawing-mid2.jpg',
    viewCount: 164
  },

  // Sem Papers
  {
    id: 'cse-1st-sem-1',
    title: 'Programming Fundamentals - Semester',
    subject: 'Programming Fundamentals',
    year: '1st Year',
    examType: 'Sem Papers',
    branch: 'CSE',
    university: 'VNRVJIT',
    imageUrl: '/images/papers/cse-1st-programming-sem.jpg',
    viewCount: 312
  },
  {
    id: 'cse-1st-sem-2',
    title: 'Mathematics-I - Semester',
    subject: 'Mathematics-I',
    year: '1st Year',
    examType: 'Sem Papers',
    branch: 'CSE',
    university: 'Vardhaman',
    imageUrl: '/images/papers/cse-1st-math1-sem.jpg',
    viewCount: 289
  },
  {
    id: 'cse-1st-sem-3',
    title: 'Physics - Semester',
    subject: 'Physics',
    year: '1st Year',
    examType: 'Sem Papers',
    branch: 'CSE',
    university: 'VJIT',
    imageUrl: '/images/papers/cse-1st-physics-sem.jpg',
    viewCount: 267
  },
  {
    id: 'cse-1st-sem-4',
    title: 'Chemistry - Semester',
    subject: 'Chemistry',
    year: '1st Year',
    examType: 'Sem Papers',
    branch: 'CSE',
    university: 'JBIT',
    imageUrl: '/images/papers/cse-1st-chemistry-sem.jpg',
    viewCount: 234
  },
  {
    id: 'cse-1st-sem-5',
    title: 'English Communication - Semester',
    subject: 'English Communication',
    year: '1st Year',
    examType: 'Sem Papers',
    branch: 'CSE',
    university: 'JBREC',
    imageUrl: '/images/papers/cse-1st-english-sem.jpg',
    viewCount: 298
  },
  {
    id: 'cse-1st-sem-6',
    title: 'Engineering Drawing - Semester',
    subject: 'Engineering Drawing',
    year: '1st Year',
    examType: 'Sem Papers',
    branch: 'CSE',
    university: 'JNTU',
    imageUrl: '/images/papers/cse-1st-drawing-sem.jpg',
    viewCount: 245
  }
];