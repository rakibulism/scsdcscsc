
import { GoogleGenAI, Type } from "@google/genai";
import { type Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: { type: Type.STRING, description: "The name of the recipe." },
    description: { type: Type.STRING, description: "A short, enticing description of the dish." },
    prepTime: { type: Type.STRING, description: "Preparation time, e.g., '15 minutes'." },
    cookTime: { type: Type.STRING, description: "Cooking time, e.g., '25 minutes'." },
    servings: { type: Type.STRING, description: "Number of servings, e.g., '4 servings'." },
    ingredients: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of all ingredients required for the recipe, including amounts."
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Step-by-step instructions to prepare the dish."
    },
  },
  required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
};

export async function generateRecipe(userIngredients: string): Promise<Recipe> {
  const prompt = `
    Based on the following list of available ingredients, create a delicious and creative recipe.
    Available ingredients: ${userIngredients}.
    
    Your task is to:
    1.  Analyze the ingredients.
    2.  Invent a suitable recipe name.
    3.  Write a brief, appealing description.
    4.  Estimate prep time, cook time, and servings.
    5.  List all necessary ingredients for the recipe, including quantities. You can add common pantry staples (like oil, salt, pepper, water) if necessary.
    6.  Provide clear, step-by-step instructions.
    
    If the provided ingredients are nonsensical or clearly insufficient for any real recipe (e.g., "pencils, rocks"), please respond with a friendly message in the 'description' field explaining that you couldn't create a recipe, and fill the other fields with placeholder text like "N/A".
    
    Return the result in the specified JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const responseText = response.text.trim();
    const recipeData = JSON.parse(responseText);

    // Basic validation to ensure the response structure matches our Recipe type
    if (
      !recipeData.recipeName ||
      !Array.isArray(recipeData.ingredients) ||
      !Array.isArray(recipeData.instructions)
    ) {
      throw new Error("Invalid recipe format received from API.");
    }
    
    return recipeData as Recipe;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate recipe from the API.");
  }
}
