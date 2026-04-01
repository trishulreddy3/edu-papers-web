import React, { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Check, AlertCircle, Image as ImageIcon, Users, Building2, Mail } from 'lucide-react';
import GoogleAdsPlaceholder from '../components/GoogleAdsPlaceholder';
import { uploadPaper, UploadData, getUploadedColleges } from '../services/uploadService';
import { getAllColleges } from '../data/developerpics';

const UserUploadingPics = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadError, setUploadError] = useState<string>('');
  const [allColleges, setAllColleges] = useState<string[]>([]);
  const [customUniversity, setCustomUniversity] = useState('');
  const [formData, setFormData] = useState<UploadData>({
    title: '',
    subject: '',
    year: '1st Year',
    examType: 'Mid-1 Papers',
    branch: 'CSE',
    university: '',
    description: '',
    uploaderEmail: ''
  });

  // Predefined universities
  const predefinedUniversities = ['VJIT', 'JBIT', 'JBREC', 'JNTU', 'MGIT', 'VNRVJIT', 'Vardhaman'];

  // Load colleges on component mount
  useEffect(() => {
    const loadColleges = async () => {
      try {
        const developerColleges = getAllColleges();
        const uploadedColleges = await getUploadedColleges();
        const combinedColleges = Array.from(new Set([...predefinedUniversities, ...developerColleges, ...uploadedColleges])).sort();
        setAllColleges(combinedColleges);
        
        // Set default college if available
        if (combinedColleges.length > 0 && !formData.university) {
          setFormData(prev => ({ ...prev, university: combinedColleges[0] }));
        }
      } catch (error) {
        console.error('Error loading colleges:', error);
        setAllColleges(predefinedUniversities);
        setFormData(prev => ({ ...prev, university: predefinedUniversities[0] }));
      }
    };
    
    loadColleges();
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    const imageFiles = droppedFiles.filter(file => file.type.startsWith('image/'));
    setFiles(prev => [...prev, ...imageFiles]);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const imageFiles = selectedFiles.filter(file => file.type.startsWith('image/'));
      setFiles(prev => [...prev, ...imageFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) return;

    // Use custom university if provided, otherwise use selected one
    const finalUniversity = customUniversity.trim() || formData.university;
    if (!finalUniversity) {
      setUploadError('Please select or enter a university name');
      return;
    }

    if (!formData.uploaderEmail.trim()) {
      setUploadError('Please enter your email address');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.uploaderEmail)) {
      setUploadError('Please enter a valid email address');
      return;
    }

    setUploadStatus('uploading');
    setUploadError('');
    
    try {
      await uploadPaper(files, { ...formData, university: finalUniversity });
      setUploadStatus('success');
      setFiles([]);
      setCustomUniversity('');
      setFormData({
        title: '',
        subject: '',
        year: '1st Year',
        examType: 'Mid-1 Papers',
        branch: 'CSE',
        university: allColleges[0] || predefinedUniversities[0],
        description: '',
        uploaderEmail: ''
      });
      
      setTimeout(() => {
        setUploadStatus('idle');
      }, 3000);
    } catch (error) {
      setUploadStatus('error');
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
      setTimeout(() => {
        setUploadStatus('idle');
        setUploadError('');
      }, 5000);
    }
  };

  const branches = [
    { code: 'CSE', name: 'Computer Science Engineering' },
    { code: 'ECE', name: 'Electronics & Communication' },
    { code: 'AI', name: 'Artificial Intelligence' },
    { code: 'AIML', name: 'AI & Machine Learning' },
    { code: 'AIDS', name: 'AI & Data Science' },
    { code: 'EEE', name: 'Electrical & Electronics' },
    { code: 'MECH', name: 'Mechanical Engineering' },
    { code: 'CIVIL', name: 'Civil Engineering' }
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const examTypes = ['Mid-1 Papers', 'Mid-2 Papers', 'Sem Papers'];

  const inputClasses = "w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-accent-600 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Upload Question Papers</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Help your fellow students by sharing question papers. 
              Every contribution makes a difference in someone's academic journey.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {predefinedUniversities.map((uni, index) => (
                <span key={index} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  {uni}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Upload Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                Your Email Address *
              </label>
              <input
                type="email"
                value={formData.uploaderEmail}
                onChange={(e) => setFormData({...formData, uploaderEmail: e.target.value})}
                placeholder="Enter your email address"
                className={inputClasses}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Required for managing your uploaded papers (edit/delete permissions)
              </p>
            </div>

            {/* College Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Building2 className="h-4 w-4 mr-2" />
                College/University *
              </label>
              <div className="space-y-3">
                <select
                  value={formData.university}
                  onChange={(e) => {
                    setFormData({...formData, university: e.target.value});
                    setCustomUniversity('');
                  }}
                  className={inputClasses}
                >
                  <option value="">Select College/University</option>
                  {allColleges.map(college => (
                    <option key={college} value={college}>{college}</option>
                  ))}
                </select>
                <div className="text-center text-gray-500 text-sm">OR</div>
                <input
                  type="text"
                  placeholder="Enter new college/university name"
                  value={customUniversity}
                  onChange={(e) => {
                    setCustomUniversity(e.target.value);
                    if (e.target.value.trim()) {
                      setFormData({...formData, university: ''});
                    }
                  }}
                  className={inputClasses}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Select from existing colleges or enter a new one
              </p>
            </div>

            {/* Branch, Year, and Exam Type Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Engineering Branch *
                </label>
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData({...formData, branch: e.target.value})}
                  className={inputClasses}
                  required
                >
                  {branches.map(branch => (
                    <option key={branch.code} value={branch.code}>
                      {branch.code} - {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Academic Year *
                </label>
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({...formData, year: e.target.value})}
                  className={inputClasses}
                  required
                >
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Examination Type *
                </label>
                <select
                  value={formData.examType}
                  onChange={(e) => setFormData({...formData, examType: e.target.value})}
                  className={inputClasses}
                  required
                >
                  {examTypes.map(examType => (
                    <option key={examType} value={examType}>{examType}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* File Upload Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question Paper Images *
              </label>
              <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  dragActive 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <Upload className="h-8 w-8 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      Drag and drop your images here
                    </p>
                    <p className="text-gray-500">or click to browse</p>
                  </div>
                  <p className="text-sm text-gray-400">
                    Supports: JPG, PNG, GIF (Max 10MB each) - Stored securely on Cloudinary
                  </p>
                </div>
              </div>
            </div>

            {/* File Preview */}
            {files.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-gray-700">Selected Files ({files.length})</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {files.map((file, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <ImageIcon className="h-8 w-8 text-gray-400 mr-3" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="ml-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Paper Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g., Data Structures - Mid-1 Exam"
                  className={inputClasses}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  placeholder="e.g., Data Structures"
                  className={inputClasses}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Additional details about the question paper..."
                rows={4}
                className={inputClasses}
              />
            </div>

            {/* Error Message */}
            {uploadError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-400 mr-3" />
                  <p className="text-sm text-red-700">{uploadError}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={files.length === 0 || uploadStatus === 'uploading' || !formData.title || !formData.subject || (!formData.university && !customUniversity.trim()) || !formData.uploaderEmail}
                className={`px-8 py-3 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                  files.length === 0 || uploadStatus === 'uploading' || !formData.title || !formData.subject || (!formData.university && !customUniversity.trim()) || !formData.uploaderEmail
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white hover:from-primary-700 hover:to-secondary-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                }`}
              >
                {uploadStatus === 'uploading' ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Uploading to Cloudinary...</span>
                  </>
                ) : uploadStatus === 'success' ? (
                  <>
                    <Check className="h-5 w-5" />
                    <span>Uploaded Successfully!</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    <span>Upload Papers</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Google Ads */}
        <GoogleAdsPlaceholder />

        {/* Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-blue-50 rounded-2xl p-8"
        >
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-blue-600 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Upload Guidelines</h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Ensure images are clear and readable
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Only upload question papers you have permission to share
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Provide a valid email address to manage your uploads
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Select the correct college, branch, year, and exam type for better organization
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Images are securely stored on Cloudinary cloud storage
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  You can delete only papers you uploaded using your email
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <Users className="h-12 w-12 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Join Our University Network</h3>
            <p className="text-gray-600 mb-6">
              Be part of a growing community of students from top engineering colleges helping each other succeed.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-1">7+</div>
                <div className="text-sm text-gray-600">Universities</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-1">500+</div>
                <div className="text-sm text-gray-600">Contributors</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-1">2,500+</div>
                <div className="text-sm text-gray-600">Papers Uploaded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-1">50K+</div>
                <div className="text-sm text-gray-600">Students Helped</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserUploadingPics;