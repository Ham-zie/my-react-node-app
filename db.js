const mongoose = require('mongoose');

// MongoDB connection string
const dbURI = 'mongodb://localhost:27017/mydatabase'; // Replace 'mydatabase' with your database name

// Connection options
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};

// Function to connect to the database
const connectDB = async () => {
  try {
    await mongoose.connect(dbURI, options);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1); // Exit process with failure
  }
};

// Export the connection function
module.exports = connectDB;