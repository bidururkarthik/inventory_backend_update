const mongoose = require('mongoose')
const mongoURI = "mongodb+srv://exceprt015:Excerpt%402025@cluster0.rwj3xly.mongodb.net/IMS";

const connectToMongo = async () => {
  try {
    mongoose.set("strictQuery", false);
    mongoose.connect(mongoURI);
    console.log("Connected to Mongo Successfully!");
  } catch (error) {
    console.log(error);
  }
};
module.exports = connectToMongo;
