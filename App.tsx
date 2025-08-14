// App.tsx
import React, { useState, useCallback } from 'react';
import PromptForm from './components/PromptForm';
import ImageDisplay from './components/ImageDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import { generateImageFromPrompt } from './components/geminiService'; // Corrected import path
import { APP_NAME, DEFAULT_ASPECT_RATIO, AspectRatioValue } from './constants';

const App: React.FC = () => {
  const [currentDisplayPrompt, setCurrentDisplayPrompt] = useState<string>(''); // For UI and alt text
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatioValue>(DEFAULT_ASPECT_RATIO);

  const handleImageGeneration = useCallback(
    async (mainPrompt: string, characterDescription: string, selectedAspectRatio: AspectRatioValue) => {
      setIsLoading(true);
      setError(null);

      let combinedPrompt = mainPrompt;
      if (characterDescription && characterDescription.trim() !== '') {
        // Ensure character description is clearly part of the subject for the main prompt
        combinedPrompt = `${characterDescription.trim()}. ${mainPrompt.trim()}`;
      } else {
        combinedPrompt = mainPrompt.trim();
      }
      
      setCurrentDisplayPrompt(combinedPrompt); // Store the full prompt used for generation

      try {
        const generatedUrl = await generateImageFromPrompt(combinedPrompt, selectedAspectRatio); 
        setImageUrl(generatedUrl);
      } catch (err: any) {
        setError(err.message || 'An unexpected error occurred during image generation.');
        setImageUrl(null); // Clear image on error
        console.error("Image generation failed:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [] // No dependencies that change directly within this callback itself before execution
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans antialiased">
      <header className="my-6 md:my-10 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold 
                       bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-400 to-indigo-500 pb-2">
          {APP_NAME}
        </h1>
        <p className="mt-2 text-base sm:text-lg text-slate-300">Transform Your Text into Hyper-Realistic Images</p>
      </header>

      <main className="w-full flex flex-col items-center flex-grow">
        <PromptForm 
          onSubmit={handleImageGeneration} 
          isLoading={isLoading}
          currentAspectRatio={aspectRatio}
          onAspectRatioChange={setAspectRatio}
        />
        
        {isLoading && <LoadingSpinner />}
        <ErrorAlert message={error || ''} /> 
        
        {/* Render ImageDisplay if not loading OR if an image URL already exists (to keep showing previous image while new one loads) */}
        { (!isLoading || imageUrl) && <ImageDisplay imageUrl={imageUrl} prompt={currentDisplayPrompt} /> }
        
      </main>
      
      <footer className="w-full max-w-5xl mx-auto mt-auto pt-8 pb-6 text-center text-slate-500 text-xs sm:text-sm">
        <p>Powered by Google Gemini API. Generated images are for demonstration purposes.</p>
        <p>&copy; {new Date().getFullYear()} {APP_NAME}. All pixels reserved (almost).</p>
      </footer>
    </div>
  );
};

export default App;