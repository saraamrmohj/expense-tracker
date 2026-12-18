const mongoose = require('mongoose')

mongoose
  .connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/expense-tracker')
  .then(() => console.log('MongoDB connected'))
  .catch((e) => console.error('MongoDB connection error:', e.message))
