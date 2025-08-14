// components/PromptForm.tsx
import React, { useState } from 'react';
import { ASPECT_RATIOS, AspectRatioValue } from '../constants';

interface PromptFormProps {
  onSubmit: (prompt: string, characterDescription: string, aspectRatio: AspectRatioValue) => void;
  isLoading: boolean;
  currentAspectRatio: AspectRatioValue;
  onAspectRatioChange: (newRatio: AspectRatioValue) => void;
}

const PromptForm: React.FC<PromptFormProps> = ({ onSubmit, isLoading, currentAspectRatio, onAspectRatioChange }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [characterDescription, setCharacterDescription] = useState<string>('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onSubmit(prompt.trim(), characterDescription.trim(), currentAspectRatio);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6 my-6">
      <div>
        <label htmlFor="prompt" className="block text-lg font-medium text-sky-300 mb-2">
          Unleash Your Imagination (Main Scene):
        </label>
        <textarea
          id="prompt"
          name="prompt"
          rows={4}
          className="block w-full p-4 bg-slate-800 border-2 border-slate-700 rounded-lg shadow-md placeholder-slate-500 text-slate-100 
                     focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 
                     transition-shadow duration-150 ease-in-out sm:text-base disabled:opacity-60 disabled:bg-slate-700"
          placeholder="e.g., An epic fantasy landscape with towering crystal mountains, a glowing river, and two moons in a starlit sky, hyper-realistic, cinematic lighting"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading}
          required
        />
        <p className="mt-2 text-xs text-slate-400">
          Tip: Describe the scene, action, or environment. Character details can be added below.
        </p>
      </div>

      <div>
        <label htmlFor="characterDescription" className="block text-lg font-medium text-sky-300 mb-2">
          Describe Consistent Character (Optional):
        </label>
        <textarea
          id="characterDescription"
          name="characterDescription"
          rows={3}
          className="block w-full p-4 bg-slate-800 border-2 border-slate-700 rounded-lg shadow-md placeholder-slate-500 text-slate-100 
                     focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 
                     transition-shadow duration-150 ease-in-out sm:text-base disabled:opacity-60 disabled:bg-slate-700"
          placeholder="e.g., 'Female elf warrior, long silver hair, emerald green eyes, wearing ornate leather armor'"
          value={characterDescription}
          onChange={(e) => setCharacterDescription(e.target.value)}
          disabled={isLoading}
        />
        <p className="mt-2 text-xs text-slate-400">
          Tip: Be specific with visual details (appearance, clothing) for better character consistency. This description will be combined with your main scene prompt.
        </p>
      </div>

      <div>
        <label htmlFor="aspectRatio" className="block text-lg font-medium text-sky-300 mb-2">
          Select Aspect Ratio:
        </label>
        <select
          id="aspectRatio"
          name="aspectRatio"
          value={currentAspectRatio}
          onChange={(e) => onAspectRatioChange(e.target.value as AspectRatioValue)}
          disabled={isLoading}
          className="block w-full p-3 bg-slate-800 border-2 border-slate-700 rounded-lg shadow-md text-slate-100
                     focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 
                     transition-shadow duration-150 ease-in-out sm:text-base disabled:opacity-60 disabled:bg-slate-700"
          aria-label="Select image aspect ratio"
        >
          {ASPECT_RATIOS.map(ratio => (
            <option key={ratio.value} value={ratio.value}>
              {ratio.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading || !prompt.trim()}
        className="w-full flex items-center justify-center py-3 px-6 border border-transparent rounded-md shadow-lg text-base font-semibold text-white 
                   bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700
                   focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:from-slate-600 disabled:to-slate-700
                   transition-all duration-150 ease-in-out transform hover:scale-105 active:scale-95"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Crafting Image...
          </>
        ) : (
          'Generate Hyper-Realistic Image'
        )}
      </button>
    </form>
  );
};

export default PromptForm;