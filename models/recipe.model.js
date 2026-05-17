const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Recipe title is required"],
      trim: true,
    },
    ingredients: {
      type: [String],
      validate: {
        validator: function (v) {
          return v && v.length > 0;
        },
        message: "A recipe must have at least one ingredient.",
      },
    },
    instructions: {
      type: String,
      required: [true, "Cooking instructions are required"],
      trim: true,
    },
    cookingTime: {
      type: Number,
      required: [true, "Cooking time is required"],
      min: [1, "Cooking time must be a positive number (at least 1 minute)"],
    },
    difficulty: {
      type: String,
      required: [true, "Difficulty level is required"],
      enum: {
        values: ["Easy", "Medium", "Hard"],
        message: "{VALUE} is not a valid difficulty level",
      },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      index: true, // Optimized for high-frequency filtering lookup rates
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt BSON Date types
  },
);

module.exports = mongoose.model("Recipe", recipeSchema);
