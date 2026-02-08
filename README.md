# Recipe Sharing Platform
A RESTful API for a recipe sharing platform built with Node.js, Express, and MongoDB

## Project Overview
This backend app provides a complete API for a recipe sharing website where users can:
- Register and authenticate securely
- Create and manage their own recipes
- View, update, and delete their recipes
- Search for recipe inspiration from external APIs
- Update their user profiles

## Features
- User Authentication: Secure JWT-based authentication with bcrypt password hashing
- Recipe Management: Full CRUD operations for recipes
- External API Integration: Integration with Spoonacular API for recipe inspiration
- Data Validation: Input validation using Joi
- Error Handling: Centralized error handling middleware

## Technology Stack
- Runtime: Node.js
- Framework: Express.js
- Database: MongoDB with Mongoose ODM
- Authentication: JWT
- Password Hashing: bcryptjs
- Validation: Joi
- External API: Spoonacular Recipe API

## Authentication Routes (Public)
#### Register a New User
- Endpoint: `POST /api/auth/register`
- Access: Public
- Body:
  ```json 
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }

- Response (201):
  ```json
  {
    "_id": "6988773d8a048bf2fdb65621",
    "username": "testuser",
    "email": "test@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ODg3NzNkOGEwNDhiZjJmZGI2NTYyMSIsImlhdCI6MTc3MDU1MTEwMSwiZXhwIjoxNzczMTQzMTAxfQ.MouLrw4UtKYLHqn-AqOeGVn_zKcD4dfzA-19n0prA70"
  }

#### Login User
- Endpoint: `POST /api/auth/login`
- Access: Public
- Body:
  ```json
  {
    "email": "test@example.com",
    "password": "password123"
  }
- Response (200):
  ```json
  {
    "_id": "6988773d8a048bf2fdb65621",
    "username": "testuser",
    "email": "test@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ODg3NzNkOGEwNDhiZjJmZGI2NTYyMSIsImlhdCI6MTc3MDU1MTM3MCwiZXhwIjoxNzczMTQzMzcwfQ.tM3G81Wkj8a7VUspxTfz2LV_brX-MJ7kmP1AYPiLii0"
  }

### User Routes (Private)
#### Get User Profile
- Endpoint: `GET /api/users/profile`
- Access: Private
- Response (200):
  ```json
  {
    "_id": "69870de48a048bf2fdb651e1",
    "username": "Melsova Kamila",
    "email": "kamilammels@gmail.com",
    "bio": "",
    "profileImage": "",
    "createdAt": "2026-02-07T10:03:16.883Z",
    "__v": 0
  }

#### Update User Profile
- Endpoint: `PUT /api/users/profile`
- Body:
  ```json
  {
    "username": "MelsovaKamilaa",
    "bio": "I love cooking",
    "profileImage": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Adorable-animal-cat-20787.jpg/1280px-Adorable-animal-cat-20787.jpg?20180518085718"
  }
- Response (200):
  ```json
  {
    "_id": "69870de48a048bf2fdb651e1",
    "username": "MelsovaKamilaa",
    "email": "kamilammels@gmail.com",
    "bio": "I love cooking",
    "profileImage": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Adorable-animal-cat-20787.jpg/1280px-Adorable-animal-cat-20787.jpg?20180518085718"
  }


### Recipe Routes (Private)
#### Create a New Recipe
- Endpoint: `POST /api/recipes`
- Body:
  ```json
  {
    "title": "Spaghetti Carbonara",
    "description": "Classic Italian pasta dish with eggs, cheese, and pancetta",
    "ingredients": [
      {
        "name": "Spaghetti",
        "amount": "400g"
      },
      {
        "name": "Eggs",
        "amount": "4"
      },
      {
        "name": "Parmesan cheese",
        "amount": "100g"
      },
      {
        "name": "Pancetta",
        "amount": "150g"
      }
    ],
    "instructions": [
      {
        "step": 1,
        "description": "Bring a large pot of salted water to boil and cook spaghetti"
      },
      {
        "step": 2,
        "description": "Fry pancetta in a large pan until crispy"
      },
      {
        "step": 3,
        "description": "Beat eggs with Parmesan cheese and black pepper"
      },
      {
        "step": 4,
        "description": "Drain pasta and combine with pancetta and egg mixture"
      }
    ],
    "cookingTime": 45,
    "servings": 4,
    "category": "Dinner",
    "difficulty": "Medium",
    "imageUrl": "https://example.com/carbonara.jpg"
  }
- Response (201)

#### Get All User Recipes
- Endpoint: `GET /api/recipes`
- Response (200): Array of user's recipes

#### Get Specific Recipe
- Endpoint: `GET /api/recipes/:id`
- Response (200): Single recipe object

#### Update Recipe
- Endpoint: `PUT /api/recipes/:id`
- Response (200): Updated recipe object

#### Delete Recipe
- Endpoint: `DELETE /api/recipes/:id`
- Response (200):
  ```json
  {
    "message": "Recipe deleted successfully"
  }


### External API Routes (Private)
#### Search External Recipes
- Endpoint: `GET /api/external/search?query=pasta`
- Response (200):
  ```json
  {
    "query": "pasta",
    "totalResults": 285,
    "results": [
        {
            "id": 654959,
            "title": "Pasta With Tuna",
            "image": "https://img.spoonacular.com/recipes/654959-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 4,
            "sourceUrl": "https://www.foodista.com/recipe/K6QWSKQM/pasta-with-tuna"
        },
        {
            "id": 648279,
            "title": "Italian Tuna Pasta",
            "image": "https://img.spoonacular.com/recipes/648279-312x231.jpg",
            "readyInMinutes": 20,
            "servings": 3,
            "sourceUrl": "https://www.foodista.com/recipe/4QNQXMDZ/italian-tuna-pasta"
        },
        {
            "id": 655806,
            "title": "Pesto & Yogurt Pasta",
            "image": "https://img.spoonacular.com/recipes/655806-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 4,
            "sourceUrl": "https://www.foodista.com/recipe/Z4QRF6N7/pesto-yogurt-pasta"
        },
        {
            "id": 716429,
            "title": "Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs",
            "image": "https://img.spoonacular.com/recipes/716429-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 2,
            "sourceUrl": "https://fullbellysisters.blogspot.com/2012/06/pasta-with-garlic-scallions-cauliflower.html"
        },
        {
            "id": 654902,
            "title": "Pasta with Butternut Squash, Sausage and Sage Pesto",
            "image": "https://img.spoonacular.com/recipes/654902-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 8,
            "sourceUrl": "https://www.foodista.com/recipe/ZTJL374Y/pasta-with-butternut-squash-sausage-and-sage-pesto"
        },
        {
            "id": 654911,
            "title": "Pasta With Cream Sauce and Mushrooms",
            "image": "https://img.spoonacular.com/recipes/654911-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 4,
            "sourceUrl": "https://www.foodista.com/recipe/K8BDZPPD/pasta-with-cream-sauce-and-mushrooms"
        },
        {
            "id": 654897,
            "title": "Pasta With Butternut Parmesan Sauce @ Dw Magazine.Com",
            "image": "https://img.spoonacular.com/recipes/654897-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 4,
            "sourceUrl": "https://www.foodista.com/recipe/VB2S36MW/pasta-with-butternut-parmesan-sauce-dw-magazinecom"
        },
        {
            "id": 637325,
            "title": "Cavatappi pasta with salmon crab surimi",
            "image": "https://img.spoonacular.com/recipes/637325-312x231.jpg",
            "readyInMinutes": 45,
            "servings": 4,
            "sourceUrl": "https://www.foodista.com/recipe/GZH8CCKX/cavatappi-pasta-with-salmon-crab-surimi"
        },
        {
            "id": 1096282,
            "title": "Rustic Pasta with Chunky Vegetables",
            "image": "https://img.spoonacular.com/recipes/1096282-312x231.jpg",
            "readyInMinutes": 75,
            "servings": 4,
            "sourceUrl": "https://www.foodista.com/recipe/KZ73Y5YM/rustic-pasta-with-chunky-vegetables"
        },
        {
            "id": 639957,
            "title": "Colorful Tomato and Spinach Seafood Pasta",
            "image": "https://img.spoonacular.com/recipes/639957-312x231.jpg",
            "readyInMinutes": 20,
            "servings": 2,
            "sourceUrl": "https://www.foodista.com/recipe/CTD7FW43/colorful-tomato-and-spinach-seafood-pasta"
        }
    ]
  }


## Error Handling
The API uses standard HTTP status codes:
- 200 - Success
- 201 - Created
- 400 - Bad Request (validation error)
- 401 - Unauthorized (invalid/missing token)
- 403 - Forbidden (not authorized)
- 404 - Not Found
- 500 - Internal Server Error

## Security Features
- Password Hashing: bcryptjs with salt rounds
- JWT Authentication: Secure token-based auth (30-day expiration)
- Protected Routes: Middleware verification for private endpoints
- Input Validation: Joi schemas for all inputs
- CORS: Configured for cross-origin requests
- Environment Variables: Sensitive data in .env

## Future Enhancements
- Implement recipe rating system
- Add comments on recipes
- Social features (follow users, like recipes)
- Email verification
- Password reset functionality
