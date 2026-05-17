const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipe.controller");

router.get("/", recipeController.getRecipes);
router.post("/", recipeController.createRecipe);
router.patch("/:id", recipeController.patchRecipe);
router.delete("/:id", recipeController.deleteRecipe);

module.exports = router;
