import React from 'react';
import { ExternalLink } from 'lucide-react';

const GoogleAdsPlaceholder = () => {
  return (
    <div className="my-8">
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <ExternalLink className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-600 mb-2">Google Ads Space</h3>
        <p className="text-gray-500 text-sm">
          Advertisement content will be displayed here
        </p>
        <div className="mt-4 text-xs text-gray-400">
          728 x 90 Banner Ad
        </div>
      </div>
    </div>
  );
};

export default GoogleAdsPlaceholder;