
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./recipe-sharing-backend/config/database');
const errorHandler = require('./recipe-sharing-backend/middleware/errorHandler');

dotenv.config();
const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./recipe-sharing-backend/routes/authRoutes'));
app.use('/api/users', require('./recipe-sharing-backend/routes/userRoutes'));
app.use('/api/recipes', require('./recipe-sharing-backend/routes/recipeRoutes'));
app.use('/api/external', require('./recipe-sharing-backend/routes/externalRoutes'));

app.use(express.static(path.join(__dirname, 'recipe-frontend'))); 
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'recipe-frontend', 'index.html'));
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
