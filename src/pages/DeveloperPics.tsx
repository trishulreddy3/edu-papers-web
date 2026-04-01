import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Shield, BookOpen, Calendar, GraduationCap, Building2, Trash2, Filter } from 'lucide-react';
import GoogleAdsPlaceholder from '../components/GoogleAdsPlaceholder';
import ImageModal from '../components/ImageModal';
import { getPapersByFilter, QuestionPaper, getAllColleges } from '../data/developerpics';
import { getUploadedPapersByFilter, UploadedPaper, getUploadedColleges, searchUploadedPapers, deleteUploadedPaper } from '../services/uploadService';
import { onAuthStateChange, AuthUser } from '../services/authService';

const DeveloperPics = () => {
  const [selectedCollege, setSelectedCollege] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('CSE');
  const [selectedYear, setSelectedYear] = useState('1st Year');
  const [selectedExamType, setSelectedExamType] = useState('Mid-1 Papers');
  const [selectedImage, setSelectedImage] = useState<QuestionPaper | UploadedPaper | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');
  const [allColleges, setAllColleges] = useState<string[]>([]);
  const [uploadedPapers, setUploadedPapers] = useState<UploadedPaper[]>([]);
  const [searchResults, setSearchResults] = useState<UploadedPaper[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  // Check for admin authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChange((authUser) => {
      setUser(authUser);
    });

    return () => unsubscribe();
  }, []);

  // Load colleges on component mount
  useEffect(() => {
    const loadColleges = async () => {
      try {
        const developerColleges = getAllColleges();
        const uploadedColleges = await getUploadedColleges();
        const combinedColleges = Array.from(new Set([...developerColleges, ...uploadedColleges])).sort();
        setAllColleges(combinedColleges);
        
        // Set default college if available
        if (combinedColleges.length > 0 && !selectedCollege) {
          setSelectedCollege(combinedColleges[0]);
        }
      } catch (error) {
        console.error('Error loading colleges:', error);
      }
    };
    
    loadColleges();
  }, []);

  // Load uploaded papers when filters change
  useEffect(() => {
    if (isSearchMode) return; // Don't load filtered papers in search mode
    
    const loadUploadedPapers = async () => {
      if (!selectedCollege) return;
      
      setLoading(true);
      try {
        const papers = await getUploadedPapersByFilter(
          selectedBranch, 
          selectedYear, 
          selectedExamType, 
          selectedCollege
        );
        setUploadedPapers(papers);
      } catch (error) {
        console.error('Error loading uploaded papers:', error);
        setUploadedPapers([]);
      } finally {
        setLoading(false);
      }
    };

    loadUploadedPapers();
  }, [selectedBranch, selectedYear, selectedExamType, selectedCollege, isSearchMode]);

  // Handle global search
  useEffect(() => {
    const performSearch = async () => {
      if (globalSearchTerm.trim().length < 2) {
        setSearchResults([]);
        setIsSearchMode(false);
        return;
      }

      setLoading(true);
      setIsSearchMode(true);
      try {
        const results = await searchUploadedPapers(globalSearchTerm);
        setSearchResults(results);
      } catch (error) {
        console.error('Error searching papers:', error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(performSearch, 300);
    return () => clearTimeout(debounceTimer);
  }, [globalSearchTerm]);

  // Disable right-click context menu and shortcuts
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === 'S' || e.key === 's')) ||
        (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4' || e.key === '5')) ||
        (e.key === 'PrintScreen') ||
        (e.ctrlKey && e.key === 'p') ||
        (e.metaKey && e.key === 'p') ||
        (e.key === 'F12') ||
        (e.ctrlKey && e.shiftKey && e.key === 'I') ||
        (e.ctrlKey && e.shiftKey && e.key === 'J') ||
        (e.ctrlKey && e.key === 'u') ||
        (e.metaKey && e.altKey && e.key === 'i')
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const branches = [
    { code: 'CSE', name: 'Computer Science Engineering', color: 'from-blue-500 to-blue-600' },
    { code: 'ECE', name: 'Electronics & Communication', color: 'from-purple-500 to-purple-600' },
    { code: 'AI', name: 'Artificial Intelligence', color: 'from-green-500 to-green-600' },
    { code: 'AIML', name: 'AI & Machine Learning', color: 'from-teal-500 to-teal-600' },
    { code: 'AIDS', name: 'AI & Data Science', color: 'from-indigo-500 to-indigo-600' },
    { code: 'EEE', name: 'Electrical & Electronics', color: 'from-yellow-500 to-yellow-600' },
    { code: 'MECH', name: 'Mechanical Engineering', color: 'from-red-500 to-red-600' },
    { code: 'CIVIL', name: 'Civil Engineering', color: 'from-gray-500 to-gray-600' }
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const examTypes = ['Mid-1 Papers', 'Mid-2 Papers', 'Sem Papers'];

  // Get papers from both sources
  const developerPapers = isSearchMode ? [] : getPapersByFilter(selectedBranch, selectedYear, selectedExamType, selectedCollege);
  const currentUploadedPapers = isSearchMode ? searchResults : uploadedPapers;
  const allPapers = [...developerPapers, ...currentUploadedPapers];

  const filteredPapers = allPapers.filter(paper =>
    paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paper.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeletePaper = async (paper: UploadedPaper) => {
    if (!user || !user.isAdmin) {
      alert('Only admins can delete papers');
      return;
    }

    if (confirm('Are you sure you want to delete this paper? This action cannot be undone.')) {
      try {
        // Admin can delete any paper, so we pass the admin email as both uploader and current user
        await deleteUploadedPaper(paper.id, paper.uploaderEmail || 'admin', user.email);
        
        // Refresh the papers list
        if (isSearchMode) {
          const results = await searchUploadedPapers(globalSearchTerm);
          setSearchResults(results);
        } else {
          const papers = await getUploadedPapersByFilter(
            selectedBranch, 
            selectedYear, 
            selectedExamType, 
            selectedCollege
          );
          setUploadedPapers(papers);
        }
        
        alert('Paper deleted successfully');
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Failed to delete paper');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 select-none">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">College-wise Question Papers</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Access previous year question papers organized by colleges, engineering branches, 
              years, and examination types.
            </p>
            <div className="flex items-center justify-center mt-4 text-sm opacity-75">
              <Shield className="h-4 w-4 mr-2" />
              <span>Content protected - View only access</span>
              {user && user.isAdmin && (
                <>
                  <span className="mx-2">•</span>
                  <span className="text-yellow-300">Admin Mode: Delete permissions enabled</span>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Global Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search all papers globally (title, subject, university, branch, year, exam type)..."
                value={globalSearchTerm}
                onChange={(e) => setGlobalSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
            >
              <Filter className="h-5 w-5 mr-2" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>
          
          {isSearchMode && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                🔍 Global search active - showing {searchResults.length} results for "{globalSearchTerm}"
                <button
                  onClick={() => {
                    setGlobalSearchTerm('');
                    setIsSearchMode(false);
                  }}
                  className="ml-2 text-blue-600 underline hover:text-blue-800"
                >
                  Clear search
                </button>
              </p>
            </div>
          )}
        </motion.div>

        {/* Filters Section */}
        {showFilters && !isSearchMode && (
          <>
            {/* College Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Building2 className="h-6 w-6 mr-2" />
                Select College/University
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allColleges.map((college) => (
                  <motion.button
                    key={college}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedCollege(college)}
                    className={`p-4 rounded-xl text-left transition-all duration-200 ${
                      selectedCollege === college
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:text-primary-600 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="font-semibold text-lg">{college}</div>
                    <div className="text-sm opacity-90">University/Institution</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Branch Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <GraduationCap className="h-6 w-6 mr-2" />
                Select Engineering Branch
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {branches.map((branch) => (
                  <motion.button
                    key={branch.code}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedBranch(branch.code)}
                    className={`p-4 rounded-xl text-left transition-all duration-200 ${
                      selectedBranch === branch.code
                        ? `bg-gradient-to-r ${branch.color} text-white shadow-lg`
                        : 'bg-white text-gray-700 hover:text-primary-600 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="font-semibold text-lg">{branch.code}</div>
                    <div className="text-sm opacity-90">{branch.name}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Year Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Select Academic Year
              </h3>
              <div className="flex flex-wrap gap-3">
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                      selectedYear === year
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Exam Type Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mb-8"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Select Examination Type
              </h3>
              <div className="flex flex-wrap gap-3">
                {examTypes.map((examType) => (
                  <button
                    key={examType}
                    onClick={() => setSelectedExamType(examType)}
                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                      selectedExamType === examType
                        ? 'bg-secondary-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {examType}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}

        {/* Local Search Bar */}
        {!isSearchMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          >
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search current results..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </motion.div>
        )}

        {/* Current Selection Display */}
        {!isSearchMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6 mb-8"
          >
            <div className="text-center">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Currently Viewing
              </h4>
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full font-medium">
                  {selectedCollege}
                </span>
                <span className="bg-white px-3 py-1 rounded-full font-medium">
                  {branches.find(b => b.code === selectedBranch)?.name}
                </span>
                <span className="bg-white px-3 py-1 rounded-full font-medium">
                  {selectedYear}
                </span>
                <span className="bg-white px-3 py-1 rounded-full font-medium">
                  {selectedExamType}
                </span>
              </div>
              <p className="mt-2 text-gray-600">
                {loading ? (
                  <span className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600 mr-2"></div>
                    Loading papers...
                  </span>
                ) : (
                  <>
                    Showing <span className="font-semibold text-primary-600">{filteredPapers.length}</span> question papers
                    {currentUploadedPapers.length > 0 && (
                      <span className="text-green-600 ml-2">
                        ({currentUploadedPapers.length} user uploaded)
                      </span>
                    )}
                  </>
                )}
              </p>
            </div>
          </motion.div>
        )}

        {/* Google Ads */}
        <GoogleAdsPlaceholder />

        {/* Question Papers Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPapers.map((paper, index) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={paper.imageUrl}
                  alt={paper.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                  draggable="false"
                  onContextMenu={(e) => e.preventDefault()}
                  onError={(e) => {
                    // Fallback to placeholder image if local image fails
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                    {paper.branch}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-1">{paper.subject}</h3>
                  <p className="text-white/80 text-sm">{paper.examType}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                    {paper.year}
                  </span>
                  <span className="text-gray-500 text-sm">{paper.university}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {paper.viewCount} views
                  </span>
                  <span className="flex items-center text-green-600">
                    <Shield className="h-4 w-4 mr-1" />
                    Protected
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedImage(paper)}
                    className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Paper
                  </button>
                  
                  {/* Delete button for admins on user uploaded papers */}
                  {('uploadedBy' in paper) && user && user.isAdmin && (
                    <button
                      onClick={() => handleDeletePaper(paper as UploadedPaper)}
                      className="bg-red-600 text-white py-2 px-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center"
                      title="Delete this paper (Admin)"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Upload date for user uploaded papers (removed email) */}
                {('uploadedBy' in paper) && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-400">
                      Uploaded: {new Date(paper.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {!loading && filteredPapers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {isSearchMode ? 'No search results found' : 'No question papers found'}
            </h3>
            <p className="text-gray-500">
              {isSearchMode 
                ? `Try different search terms or clear the search to browse by filters.`
                : 'Try adjusting your search criteria or selection.'
              }
            </p>
          </motion.div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
};

export default DeveloperPics;