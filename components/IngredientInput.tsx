
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface IngredientInputProps {
  ingredients: string;
  setIngredients: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, setIngredients, onSubmit, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      onSubmit();
    }
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-xl">
      <label htmlFor="ingredients" className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
        Your Ingredients
      </label>
      <textarea
        id="ingredients"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., chicken breast, broccoli, garlic, olive oil, lemon"
        className="w-full h-32 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-base text-gray-800 dark:text-gray-200 resize-none"
        disabled={isLoading}
      />
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        Separate ingredients with commas. Press Ctrl+Enter or Cmd+Enter to submit.
      </p>
      <button
        onClick={onSubmit}
        disabled={isLoading || !ingredients.trim()}
        className="mt-4 w-full flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50"
      >
        {isLoading ? (
          <>
            <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
            Generating...
          </>
        ) : (
          'Generate Recipe'
        )}
      </button>
    </div>
  );
};

export default IngredientInput;
