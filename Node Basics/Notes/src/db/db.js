const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(
      "mongodb://arvindcloudanaloy:xfv0dlVqjz0aVdyT@ac-5v9qvbo-shard-00-00.ka1mdrf.mongodb.net:27017,ac-5v9qvbo-shard-00-01.ka1mdrf.mongodb.net:27017,ac-5v9qvbo-shard-00-02.ka1mdrf.mongodb.net:27017/notesDB?ssl=true&replicaSet=atlas-148rge-shard-0&authSource=admin&appName=Learningmongo"
     
    );

    console.log("MongoDB connected ✅");
  } catch (error) {
    console.log("MongoDB connection error ❌");
    console.error(error);
    process.exit(1);
  }
}

module.exports = connectDB;