const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGODB_URI;
    
    // Attempt standard local connection first with a short timeout
    try {
      // 2 second timeout check to fast fail
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
      console.log('\n--- SUCCESS ---');
      console.log('Connected to your native MongoDB Server.');
      console.log('---------------\n');
    } catch (err) {
      console.log('\n--- FALLBACK ACTIVE ---');
      console.log('Local MongoDB not found. Automatically starting an In-Memory Database to overcome the error...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      mongoUri = mongod.getUri();
      await mongoose.connect(mongoUri);
      console.log('Connected to In-Memory Temporary Database. Your auth will work temporarily while you run this session!');
      console.log('-----------------------\n');
    }
  } catch (error) {
    console.error('Final MongoDB connection error:', error);
  }
};

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
