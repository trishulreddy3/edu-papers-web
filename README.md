# EduPapers - Engineering Question Papers Platform

A comprehensive platform for accessing and sharing previous year question papers organized by engineering branches, academic years, and examination types.

## 📁 Project Structure

```
src/
├── data/
│   └── developerpics/
│       ├── CSE/
│       │   ├── 1st-year/
│       │   ├── 2nd-year/
│       │   ├── 3rd-year/
│       │   └── 4th-year/
│       ├── ECE/
│       ├── AI/
│       ├── AIML/
│       ├── AIDS/
│       ├── EEE/
│       ├── MECH/
│       └── CIVIL/
├── services/
│   └── uploadService.ts
├── components/
├── pages/
└── ...
```

## 🏗️ Directory Organization

### Developer Papers Structure
- **Branch Folders**: CSE, ECE, AI, AIML, AIDS, EEE, MECH, CIVIL
- **Year Subfolders**: 1st-year, 2nd-year, 3rd-year, 4th-year
- **Paper Categories**: Mid-1 Papers, Mid-2 Papers, Sem Papers
- **6 Papers per Category**: Each exam type contains 6 question papers

### Image Storage
- **Local Images**: `/public/images/papers/`
- **User Uploads**: Stored via ImgBB API
- **Fallback**: Pexels placeholder images for missing files

## 🔧 Features

### 1. Branch-wise Organization
- 8 Engineering branches supported
- Year-wise categorization (1st to 4th year)
- Exam type filtering (Mid-1, Mid-2, Semester)

### 2. Upload System
- **API Integration**: ImgBB API for user uploads
- **Form Validation**: Branch, year, exam type selection
- **File Management**: Multiple image upload support
- **Storage**: LocalStorage for demo + API for persistence

### 3. Security Features
- Content protection against screenshots
- Right-click disabled
- Keyboard shortcut blocking
- Watermarked viewing

### 4. Search & Filter
- Real-time search functionality
- Filter by branch, year, exam type
- Combined results (developer + user uploads)

## 📝 Adding New Papers

### For Developer Papers:
1. Add images to `/public/images/papers/`
2. Update the corresponding year file in `/src/data/developerpics/[BRANCH]/[YEAR]/index.ts`
3. Follow the naming convention: `branch-year-subject-examtype.jpg`

### For User Uploads:
- Users can upload through the web interface
- Images are stored via ImgBB API
- Metadata stored in localStorage (can be replaced with database)

## 🔑 API Configuration

The upload service uses ImgBB API:
```typescript
const API_KEY = '0869a9cdfb57dbdf390e89cf7473f08b';
```

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Add Paper Images**:
   - Place images in `/public/images/papers/`
   - Follow naming convention
   - Update corresponding data files

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📊 Data Structure

Each question paper follows this interface:
```typescript
interface QuestionPaper {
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
```

## 🔒 Security Features

- Screenshot prevention
- Right-click context menu disabled
- Keyboard shortcut blocking
- Content watermarking
- View-only access with protection notices

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Adaptive layouts

## 🎨 UI/UX Features

- Smooth animations with Framer Motion
- Gradient backgrounds and modern design
- Interactive hover states
- Loading states and error handling
- Success feedback for uploads