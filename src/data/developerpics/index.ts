// Import all branch data
import { cse1stYearPapers } from './CSE/1st-year';
import { cse2ndYearPapers } from './CSE/2nd-year';
import { cse3rdYearPapers } from './CSE/3rd-year';
import { cse4thYearPapers } from './CSE/4th-year';
import { ece1stYearPapers } from './ECE/1st-year';
import { ece2ndYearPapers } from './ECE/2nd-year';
import { ece3rdYearPapers } from './ECE/3rd-year';
import { ece4thYearPapers } from './ECE/4th-year';
import { QuestionPaper } from './CSE/1st-year';

// Universities list
const universities = ['VJIT', 'JBIT', 'JBREC', 'JNTU', 'MGIT', 'VNRVJIT', 'Vardhaman'];

// Combine all CSE papers
export const csePapers = [
  ...cse1stYearPapers,
  ...cse2ndYearPapers,
  ...cse3rdYearPapers,
  ...cse4thYearPapers
];

// Combine all ECE papers
export const ecePapers = [
  ...ece1stYearPapers,
  ...ece2ndYearPapers,
  ...ece3rdYearPapers,
  ...ece4thYearPapers
];

// Generate papers for other branches with distributed universities
const generateBranchPapers = (branchCode: string, branchName: string): QuestionPaper[] => {
  const subjects = {
    'AI': ['Machine Learning', 'Neural Networks', 'Computer Vision', 'NLP', 'Robotics', 'Expert Systems'],
    'AIML': ['Deep Learning', 'Pattern Recognition', 'Data Mining', 'Statistical Learning', 'Reinforcement Learning', 'AI Ethics'],
    'AIDS': ['Big Data Analytics', 'Data Visualization', 'Statistical Methods', 'Data Warehousing', 'Business Intelligence', 'Predictive Analytics'],
    'EEE': ['Power Systems', 'Control Systems', 'Electrical Machines', 'Power Electronics', 'Renewable Energy', 'Circuit Analysis'],
    'MECH': ['Thermodynamics', 'Fluid Mechanics', 'Manufacturing', 'Heat Transfer', 'Machine Design', 'Automotive Engineering'],
    'CIVIL': ['Structural Engineering', 'Geotechnical Engineering', 'Transportation', 'Environmental Engineering', 'Construction Management', 'Surveying']
  };

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const examTypes: ('Mid-1 Papers' | 'Mid-2 Papers' | 'Sem Papers')[] = ['Mid-1 Papers', 'Mid-2 Papers', 'Sem Papers'];
  const papers: QuestionPaper[] = [];

  let universityIndex = 0;

  years.forEach(year => {
    examTypes.forEach(examType => {
      subjects[branchCode as keyof typeof subjects]?.forEach((subject, index) => {
        papers.push({
          id: `${branchCode.toLowerCase()}-${year.replace(' ', '').toLowerCase()}-${examType.replace(' Papers', '').replace('-', '').toLowerCase()}-${index + 1}`,
          title: `${subject} - ${examType.replace(' Papers', '')}`,
          subject: subject,
          year: year,
          examType: examType,
          branch: branchCode,
          university: universities[universityIndex % universities.length],
          imageUrl: `/images/papers/${branchCode.toLowerCase()}-${year.replace(' ', '').toLowerCase()}-${subject.toLowerCase().replace(/\s+/g, '-')}-${examType.replace(' Papers', '').replace('-', '').toLowerCase()}.jpg`,
          viewCount: Math.floor(Math.random() * 500) + 100
        });
        universityIndex++;
      });
    });
  });

  return papers;
};

// Generate papers for remaining branches
export const aiPapers = generateBranchPapers('AI', 'Artificial Intelligence');
export const aimlPapers = generateBranchPapers('AIML', 'AI & Machine Learning');
export const aidsPapers = generateBranchPapers('AIDS', 'AI & Data Science');
export const eeePapers = generateBranchPapers('EEE', 'Electrical & Electronics');
export const mechPapers = generateBranchPapers('MECH', 'Mechanical Engineering');
export const civilPapers = generateBranchPapers('CIVIL', 'Civil Engineering');

// All papers combined
export const allPapers = [
  ...csePapers,
  ...ecePapers,
  ...aiPapers,
  ...aimlPapers,
  ...aidsPapers,
  ...eeePapers,
  ...mechPapers,
  ...civilPapers
];

// Function to get papers by branch, year, exam type, and college
export const getPapersByFilter = (branch: string, year: string, examType: string, college?: string): QuestionPaper[] => {
  return allPapers.filter(paper => 
    paper.branch === branch && 
    paper.year === year && 
    paper.examType === examType &&
    (!college || paper.university === college)
  );
};

// Function to get papers by branch and year
export const getPapersByBranchAndYear = (branch: string, year: string): QuestionPaper[] => {
  return allPapers.filter(paper => 
    paper.branch === branch && 
    paper.year === year
  );
};

// Function to get all papers by branch
export const getPapersByBranch = (branch: string): QuestionPaper[] => {
  return allPapers.filter(paper => paper.branch === branch);
};

// Function to get all unique colleges
export const getAllColleges = (): string[] => {
  const colleges = new Set(allPapers.map(paper => paper.university));
  return Array.from(colleges).sort();
};

export type { QuestionPaper };