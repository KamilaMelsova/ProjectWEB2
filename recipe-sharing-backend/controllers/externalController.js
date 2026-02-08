const axios = require('axios');
const searchExternalRecipes = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }
    const apiKey = process.env.SPOONACULAR_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        message: 'External API key not configured'
      });
    }
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/complexSearch`,
      {
        params: {
          apiKey,
          query,
          number: 10,
          addRecipeInformation: true
        }
      }
    );
    res.json({
      query,
      totalResults: response.data.totalResults,
      results: response.data.results.map(recipe => ({
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        readyInMinutes: recipe.readyInMinutes,
        servings: recipe.servings,
        sourceUrl: recipe.sourceUrl
      }))
    });
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json({
        message: 'External API error',
        error: error.response.data.message || 'Failed to fetch recipes'
      });
    }
    next(error);
  }
};
const getRandomRecipe = async (req, res, next) => {
  try {
    const apiKey = process.env.SPOONACULAR_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        message: 'External API key not configured'
      });
    }
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/random`,
      {
        params: {
          apiKey,
          number: 1
        }
      }
    );
    const recipe = response.data.recipes[0];
    res.json({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      readyInMinutes: recipe.readyInMinutes,
      servings: recipe.servings,
      summary: recipe.summary,
      sourceUrl: recipe.sourceUrl,
      instructions: recipe.instructions
    });
  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json({
        message: 'External API error',
        error: error.response.data.message || 'Failed to fetch random recipe'
      });
    }
    next(error);
  }
};
module.exports = {
  searchExternalRecipes,
  getRandomRecipe
};