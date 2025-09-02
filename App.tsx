
import React, { useState, useCallback } from 'react';
import { type Recipe } from './types';
import { generateRecipe } from './services/geminiService';
import IngredientInput from './components/IngredientInput';
import RecipeDisplay from './components/RecipeDisplay';
import { ChefHatIcon } from './components/icons/ChefHatIcon';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async () => {
    if (!ingredients.trim()) {
      setError('Please enter some ingredients.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const result = await generateRecipe(ingredients);
      setRecipe(result);
    } catch (e) {
      console.error(e);
      setError('Sorry, something went wrong while generating the recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 antialiased bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8 md:mb-12">
          <div className="flex justify-center items-center gap-4">
            <ChefHatIcon className="w-12 h-12 text-orange-500" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white tracking-tight">
              AI Recipe Generator
            </h1>
          </div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            What's in your fridge? Turn your available ingredients into a delicious meal.
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <IngredientInput
            ingredients={ingredients}
            setIngredients={setIngredients}
            onSubmit={handleGenerateRecipe}
            isLoading={isLoading}
          />
          <div className="mt-8">
            <RecipeDisplay
              recipe={recipe}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
       <footer className="text-center p-4 mt-8 text-gray-500 dark:text-gray-400">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
