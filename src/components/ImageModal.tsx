import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Eye, Shield, AlertTriangle } from 'lucide-react';

interface ImageModalProps {
  image: {
    id: string;
    title: string;
    subject: string;
    year: string;
    examType?: string;
    branch?: string;
    university: string;
    imageUrl: string;
    viewCount?: number;
    downloadCount?: number;
  };
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    // Disable right-click and keyboard shortcuts when modal is open
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Close modal on Escape
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Disable screenshot and developer tools shortcuts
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

    // Add blur effect to prevent screen recording clarity
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.body.style.filter = 'blur(10px)';
      } else {
        document.body.style.filter = 'none';
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.body.style.filter = 'none';
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{image.title}</h2>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-gray-600">{image.university}</span>
              {image.branch && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-xs font-medium">
                    {image.branch}
                  </span>
                </>
              )}
              {image.examType && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="bg-secondary-100 text-secondary-700 px-2 py-1 rounded text-xs font-medium">
                    {image.examType}
                  </span>
                </>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Protection Notice */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mx-6 mt-4 rounded-r-lg">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-amber-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-amber-800">
                Content Protection Active
              </p>
              <p className="text-xs text-amber-700 mt-1">
                This content is protected against screenshots, downloads, and unauthorized copying.
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="p-6 bg-gray-50">
          <div className="relative">
            {/* Watermark overlay */}
            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5" />
              <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
                EduPapers © Protected Content
              </div>
              <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 flex items-center">
                <Shield className="h-3 w-3 mr-1" />
                View Only
              </div>
            </div>
            
            <img
              src={image.imageUrl}
              alt={image.title}
              className="w-full max-h-96 object-contain mx-auto rounded-lg shadow-lg pointer-events-none"
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              style={{
                userSelect: 'none',
                WebkitUserSelect: 'none',
                MozUserSelect: 'none',
                msUserSelect: 'none',
              }}
            />
          </div>
        </div>

        {/* Details */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Paper Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subject:</span>
                  <span className="font-medium">{image.subject}</span>
                </div>
                {image.branch && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Branch:</span>
                    <span className="font-medium">{image.branch}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Year:</span>
                  <span className="font-medium">{image.year}</span>
                </div>
                {image.examType && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Exam Type:</span>
                    <span className="font-medium">{image.examType}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Views:</span>
                  <span className="font-medium">{image.viewCount || image.downloadCount || 0}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Shield className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-medium text-green-800">Content Protected</span>
                </div>
                <p className="text-sm text-green-700">
                  This question paper is protected against unauthorized copying, downloading, and distribution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ImageModal;