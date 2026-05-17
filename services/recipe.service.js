const Recipe = require("../models/recipe.model");

class RecipeService {
  async getAllRecipes(categoryFilter) {
    const query = categoryFilter
      ? { category: { $regex: new RegExp(categoryFilter, "i") } }
      : {};
    return await Recipe.find(query);
  }

  async createRecipe(recipeData) {
    // Additional service-level business rule validation example
    if (recipeData.cookingTime && recipeData.cookingTime <= 0) {
      throw new Error(
        "Business Logic Violation: Cooking time must be greater than zero.",
      );
    }
    const recipe = new Recipe(recipeData);
    return await recipe.save();
  }

  async updateRecipe(id, updateData) {
    // findByIdAndUpdate fires validation checks configured in the schema via runValidators
    const updatedRecipe = await Recipe.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    return updatedRecipe;
  }

  async deleteRecipe(id) {
    return await Recipe.findByIdAndDelete(id);
  }
}

module.exports = new RecipeService();
