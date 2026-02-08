const Joi = require('joi');

const registerSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const recipeSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  ingredients: Joi.array().items(
    Joi.object({
      name: Joi.string().required(),
      amount: Joi.string().required()
    })
  ).min(1).required(),
  instructions: Joi.array().items(
    Joi.object({
      step: Joi.number().required(),
      description: Joi.string().required()
    })
  ).min(1).required(),
  cookingTime: Joi.number().min(1).required(),
  servings: Joi.number().min(1).required(),
  category: Joi.string().valid('Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Beverage').required(),
  difficulty: Joi.string().valid('Easy', 'Medium', 'Hard'),
  imageUrl: Joi.string().allow('')
});

const updateProfileSchema = Joi.object({
  username: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  bio: Joi.string().allow(''),
  profileImage: Joi.string().allow('')
});

const validateRegister = (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { error } = loginSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateRecipe = (req, res, next) => {
  const { error } = recipeSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateUpdateProfile = (req, res, next) => {
  const { error } = updateProfileSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateRecipe,
  validateUpdateProfile
};
