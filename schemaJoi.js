const Joi = require("joi");

// SCHEMA FOR LISTINGS SERVER SIDE 
const listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string()
  .pattern(/[A-Za-z]/)
  .required()
  .messages({
    "string.pattern.base": "Description must contain at least one letter",
  }),
    location: Joi.string().required(),
    price: Joi.number().required().min(0),
    country: Joi.string().required(),
    category: Joi.string()
      .valid("Trending", "Rooms", "Iconic City", "Mountain", "Amazing pool", "Camping", "Farms", "Castles")
      .required(),
    image: Joi.object({
      filename: Joi.string().allow("", null),
      url: Joi.string().allow("", null),
    }),
  }).required(),
});



// SCHEMA FOR REVIEW SERVER SIDE
const reviewSchema = Joi.object({
  review : Joi.object({
    rating : Joi.number().min(0).max(5).required(),
    comment : Joi.string().required(),
  }).required()
});

module.exports = { reviewSchema , listingSchema }