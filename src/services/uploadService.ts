import { collection, addDoc, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';

// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = 'dv7x30gew';
const CLOUDINARY_API_KEY = '676557235325941';
const CLOUDINARY_UPLOAD_PRESET = 'unsigned_upload'; // You'll need to create this in Cloudinary dashboard

export interface UploadData {
  title: string;
  subject: string;
  year: string;
  examType: string;
  branch: string;
  university: string;
  description?: string;
  uploaderEmail?: string;
}

export interface UploadedPaper {
  id: string;
  title: string;
  subject: string;
  year: string;
  examType: 'Mid-1 Papers' | 'Mid-2 Papers' | 'Sem Papers';
  branch: string;
  university: string;
  imageUrl: string;
  cloudinaryPublicId?: string;
  viewCount: number;
  uploadedBy: string;
  uploaderEmail?: string;
  uploadDate: string;
  description?: string;
}

// Store uploaded papers in localStorage for demo purposes (backup)
const STORAGE_KEY = 'uploaded_papers';

// Helper function to check if error is a Firebase permission error
const isFirebasePermissionError = (error: any): boolean => {
  return error?.code === 'permission-denied' || 
         error?.message?.includes('Missing or insufficient permissions') ||
         error?.message?.includes('permission-denied');
};

export const getUploadedPapers = async (): Promise<UploadedPaper[]> => {
  try {
    // Try to get from Firebase first
    const q = query(collection(db, 'uploadedPapers'));
    const querySnapshot = await getDocs(q);
    const papers: UploadedPaper[] = [];
    
    querySnapshot.forEach((doc) => {
      papers.push({ id: doc.id, ...doc.data() } as UploadedPaper);
    });
    
    return papers;
  } catch (error) {
    if (isFirebasePermissionError(error)) {
      console.warn('Firebase permissions not configured for reading uploaded papers. Using localStorage fallback.');
    } else {
      console.error('Error fetching from Firebase:', error);
    }
    
    // Fallback to localStorage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (localError) {
      console.error('Error reading from localStorage:', localError);
      return [];
    }
  }
};

export const saveUploadedPaper = async (paper: UploadedPaper): Promise<void> => {
  try {
    // Save to Firebase
    await addDoc(collection(db, 'uploadedPapers'), paper);
  } catch (error) {
    if (isFirebasePermissionError(error)) {
      console.warn('Firebase permissions not configured for writing uploaded papers. Using localStorage fallback.');
    } else {
      console.error('Error saving to Firebase:', error);
    }
    
    // Fallback to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      existing.push(paper);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch (localError) {
      console.error('Failed to save to localStorage:', localError);
      throw new Error('Failed to save paper data');
    }
  }
};

export const deleteUploadedPaper = async (paperId: string, uploaderEmail: string, currentUserEmail: string): Promise<void> => {
  // Admin emails that can delete any paper
  const adminEmails = [
    'garena1144q@gmail.com',
    'gannaramtrishulreddy@gmail.com',
    'trishulreddystar@gmail.com'
  ];

  // Check if user has permission to delete (either uploader or admin)
  const isAdmin = adminEmails.includes(currentUserEmail.toLowerCase());
  const isUploader = uploaderEmail === currentUserEmail;

  if (!isAdmin && !isUploader) {
    throw new Error('You can only delete papers you uploaded, or you must be an admin');
  }

  try {
    // Try to delete from Firebase first
    await deleteDoc(doc(db, 'uploadedPapers', paperId));
  } catch (error) {
    if (isFirebasePermissionError(error)) {
      console.warn('Firebase permissions not configured for deleting uploaded papers. Using localStorage fallback.');
    } else {
      console.error('Error deleting from Firebase:', error);
    }
    
    // Fallback to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const filtered = existing.filter((paper: UploadedPaper) => paper.id !== paperId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (localError) {
      console.error('Failed to delete from localStorage:', localError);
      throw new Error('Failed to delete paper data');
    }
  }
};

export const uploadImageToCloudinary = async (file: File): Promise<{ url: string; publicId: string }> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  formData.append('cloud_name', CLOUDINARY_CLOUD_NAME);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const result = await response.json();
    
    if (!response.ok) {
      console.error('Cloudinary upload failed:', result);
      
      // Provide specific error messages based on the response
      if (result.error) {
        if (result.error.message?.includes('Upload preset') || result.error.message?.includes('preset')) {
          throw new Error('Cloudinary upload preset "unsigned_upload" is not configured. Please create an unsigned upload preset named "unsigned_upload" in your Cloudinary dashboard under Settings > Upload.');
        } else if (result.error.message?.includes('Invalid cloud name')) {
          throw new Error('Invalid Cloudinary cloud name. Please check your Cloudinary configuration.');
        } else if (result.error.message?.includes('Invalid API key')) {
          throw new Error('Invalid Cloudinary API key. Please check your Cloudinary configuration.');
        } else {
          throw new Error(`Cloudinary error: ${result.error.message}`);
        }
      } else {
        throw new Error(`Upload failed with status ${response.status}: ${response.statusText}`);
      }
    }
    
    if (result.secure_url) {
      return {
        url: result.secure_url,
        publicId: result.public_id
      };
    } else {
      throw new Error('Upload completed but no secure URL returned from Cloudinary');
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    
    // Re-throw with more specific error message if it's already a custom error
    if (error instanceof Error && error.message.includes('Cloudinary')) {
      throw error;
    }
    
    // Network or other errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to Cloudinary. Please check your internet connection and try again.');
    }
    
    throw new Error('Failed to upload image to Cloudinary. Please ensure the upload preset "unsigned_upload" is configured in your Cloudinary dashboard.');
  }
};

export const deleteImageFromCloudinary = async (publicId: string): Promise<void> => {
  try {
    // Note: For security reasons, deletion from Cloudinary should be done from backend
    // This is a placeholder - in production, you'd call your backend API
    console.log(`Would delete image with public_id: ${publicId} from Cloudinary`);
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
  }
};

export const uploadPaper = async (
  files: File[], 
  data: UploadData
): Promise<UploadedPaper[]> => {
  const uploadedPapers: UploadedPaper[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    
    try {
      // Upload image to Cloudinary
      const { url: imageUrl, publicId } = await uploadImageToCloudinary(file);
      
      // Create paper object
      const paper: UploadedPaper = {
        id: `uploaded-${Date.now()}-${i}`,
        title: files.length > 1 ? `${data.title} - Part ${i + 1}` : data.title,
        subject: data.subject,
        year: data.year,
        examType: data.examType as 'Mid-1 Papers' | 'Mid-2 Papers' | 'Sem Papers',
        branch: data.branch,
        university: data.university,
        imageUrl: imageUrl,
        cloudinaryPublicId: publicId,
        viewCount: 0,
        uploadedBy: 'User',
        uploaderEmail: data.uploaderEmail || 'anonymous@example.com',
        uploadDate: new Date().toISOString(),
        description: data.description
      };

      // Save to Firebase/localStorage
      await saveUploadedPaper(paper);
      uploadedPapers.push(paper);
      
    } catch (error) {
      console.error(`Failed to upload file ${file.name}:`, error);
      throw error;
    }
  }

  return uploadedPapers;
};

// Function to get uploaded papers by filter
export const getUploadedPapersByFilter = async (
  branch: string, 
  year: string, 
  examType: string,
  college?: string
): Promise<UploadedPaper[]> => {
  try {
    // Try Firebase first
    let q = query(
      collection(db, 'uploadedPapers'),
      where('branch', '==', branch),
      where('year', '==', year),
      where('examType', '==', examType)
    );
    
    if (college) {
      q = query(q, where('university', '==', college));
    }
    
    const querySnapshot = await getDocs(q);
    const papers: UploadedPaper[] = [];
    
    querySnapshot.forEach((doc) => {
      papers.push({ id: doc.id, ...doc.data() } as UploadedPaper);
    });
    
    return papers;
  } catch (error) {
    if (isFirebasePermissionError(error)) {
      console.warn('Firebase permissions not configured for reading uploaded papers. Using localStorage fallback.');
    } else {
      console.error('Error fetching from Firebase:', error);
    }
    
    // Fallback to localStorage with filtering
    try {
      const uploadedPapers = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return uploadedPapers.filter((paper: UploadedPaper) => 
        paper.branch === branch && 
        paper.year === year && 
        paper.examType === examType &&
        (!college || paper.university === college)
      );
    } catch (localError) {
      console.error('Error reading from localStorage:', localError);
      return [];
    }
  }
};

// Function to search uploaded papers
export const searchUploadedPapers = async (searchTerm: string): Promise<UploadedPaper[]> => {
  try {
    const allPapers = await getUploadedPapers();
    return allPapers.filter(paper => 
      paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.branch.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.year.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.examType.toLowerCase().includes(searchTerm.toLowerCase())
    );
  } catch (error) {
    console.error('Error searching papers:', error);
    return [];
  }
};

// Function to get all unique colleges from uploaded papers
export const getUploadedColleges = async (): Promise<string[]> => {
  try {
    const papers = await getUploadedPapers();
    const colleges = new Set(papers.map(paper => paper.university));
    return Array.from(colleges).sort();
  } catch (error) {
    console.error('Error getting uploaded colleges:', error);
    return [];
  }
};

// Function to get user's uploaded papers
export const getUserUploadedPapers = async (userEmail: string): Promise<UploadedPaper[]> => {
  try {
    const allPapers = await getUploadedPapers();
    return allPapers.filter(paper => paper.uploaderEmail === userEmail);
  } catch (error) {
    console.error('Error getting user papers:', error);
    return [];
  }
};