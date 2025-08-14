// components/ImageDisplay.tsx
import React from 'react';
import { APP_NAME } from '../constants'; // Import APP_NAME for filename

interface ImageDisplayProps {
  imageUrl: string | null;
  prompt: string; // Used for alt text
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, prompt }) => {

  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    
    const filename = `${APP_NAME}-Generated-Image.jpeg`;
    link.download = filename;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-6 mb-8 w-full max-w-2xl">
      <div className="p-1 bg-gradient-to-br from-sky-700 via-indigo-600 to-purple-700 rounded-lg shadow-2xl">
        <div className="bg-slate-800 rounded-md overflow-hidden">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={prompt ? `Generated image for: ${prompt}` : "Generated hyper-realistic image"} 
              className="w-full h-auto object-contain max-h-[75vh] min-h-[300px]"
            />
          ) : (
            <div className="aspect-video flex flex-col items-center justify-center text-slate-400 min-h-[300px] sm:min-h-[400px] md:min-h-[512px] p-6 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mb-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="text-xl font-semibold text-slate-300">Your Image Appears Here</h3>
              <p className="text-sm mt-2">Enter a descriptive prompt above and click "Generate Image" to witness AI's creative power.</p>
            </div>
          )}
        </div>
      </div>

      {imageUrl && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleDownload}
            className="flex items-center justify-center py-3 px-8 border border-transparent rounded-md shadow-lg text-base font-semibold text-white 
                       bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-700
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 
                       transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95"
            aria-label="Download generated image in 4K quality"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download 4K
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;
