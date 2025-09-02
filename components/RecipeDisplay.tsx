
import React from 'react';
import { type Recipe } from '../types';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { AlertIcon } from './icons/AlertIcon';
import { ChefHatIcon } from './icons/ChefHatIcon';

interface RecipeDisplayProps {
  recipe: Recipe | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingState: React.FC = () => (
  <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
    <div className="flex justify-center items-center">
      <SpinnerIcon className="w-12 h-12 text-orange-500 animate-spin" />
    </div>
    <h3 className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-300">Finding the perfect recipe...</h3>
    <p className="text-gray-500 dark:text-gray-400 mt-2">Our AI chef is checking the pantry and preheating the oven!</p>
  </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
  <div className="p-6 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-lg flex items-start space-x-4">
    <AlertIcon className="w-6 h-6 text-red-500 flex-shrink-0" />
    <div>
      <h4 className="font-bold text-red-800 dark:text-red-300">Oops!</h4>
      <p className="text-red-700 dark:text-red-400">{message}</p>
    </div>
  </div>
);

const InitialState: React.FC = () => (
  <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
     <div className="flex justify-center items-center">
      <ChefHatIcon className="w-16 h-16 text-gray-400 dark:text-gray-500" />
    </div>
    <h3 className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-300">Ready to Cook?</h3>
    <p className="text-gray-500 dark:text-gray-400 mt-2">Enter your ingredients above and we'll whip up a recipe for you.</p>
  </div>
);

const RecipeCard: React.FC<{ recipe: Recipe }> = ({ recipe }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden animate-fade-in">
    <div className="p-6 md:p-8">
      <h2 className="text-3xl font-bold text-orange-600 dark:text-orange-400">{recipe.recipeName}</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">{recipe.description}</p>
      
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-center border-t border-b border-gray-200 dark:border-gray-700 py-4">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Prep Time</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{recipe.prepTime}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Cook Time</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{recipe.cookTime}</p>
        </div>
        <div className="col-span-2 md:col-span-1">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Servings</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{recipe.servings}</p>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">Ingredients</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300 list-disc list-inside">
            {recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">Instructions</h3>
          <ol className="space-y-4 text-gray-600 dark:text-gray-300">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-3 flex-shrink-0 bg-orange-500 text-white rounded-full w-6 h-6 text-sm font-bold flex items-center justify-center">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </div>
);

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, isLoading, error }) => {
  if (isLoading) {
    return <LoadingState />;
  }
  if (error) {
    return <ErrorState message={error} />;
  }
  if (recipe) {
    return <RecipeCard recipe={recipe} />;
  }
  return <InitialState />;
};

export default RecipeDisplay;
