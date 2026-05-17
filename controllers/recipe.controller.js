const recipeService = require("../services/recipe.service");

exports.getRecipes = async (req, res, next) => {
  try {
    const { category } = req.query;
    const recipes = await recipeService.getAllRecipes(category);
    return res
      .status(200)
      .json({ success: true, count: recipes.length, data: recipes });
  } catch (error) {
    next(error);
  }
};

exports.createRecipe = async (req, res, next) => {
  try {
    const newRecipe = await recipeService.createRecipe(req.body);
    return res.status(201).json({ success: true, data: newRecipe });
  } catch (error) {
    next(error);
  }
};

exports.patchRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedRecipe = await recipeService.updateRecipe(id, req.body);

    if (!updatedRecipe) {
      return res
        .status(404)
        .json({ success: false, message: `Recipe with ID ${id} not found` });
    }

    return res.status(200).json({ success: true, data: updatedRecipe });
  } catch (error) {
    next(error);
  }
};

exports.deleteRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedRecipe = await recipeService.deleteRecipe(id);

    if (!deletedRecipe) {
      return res
        .status(404)
        .json({ success: false, message: `Recipe with ID ${id} not found` });
    }

    return res
      .status(200)
      .json({ success: true, message: "Recipe successfully deleted" });
  } catch (error) {
    next(error);
  }
};
